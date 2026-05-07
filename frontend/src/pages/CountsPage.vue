<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { Notify } from 'quasar'
import { createResource, fetchLookupOptions, listResource, streamCountProgress } from '@/services/backend'
import { api } from '@/services/api'
import type { SelectOption } from '@/types/api'

const loading = ref(false)
const saving = ref(false)
const progressSaving = ref(false)
const rows = ref<Record<string, any>[]>([])
const warehouseOptions = ref<SelectOption[]>([])
const selectedCountId = ref<number | null>(null)
const streamState = ref<Record<string, any> | null>(null)
let stopStream: (() => void) | null = null

const createForm = reactive({
  warehouseId: null as number | null,
  type: 'CIEGO',
  stage: 'CONTEO',
  totalItems: 0,
})

const progressForm = reactive({
  id: null as number | null,
  countedItems: 0,
  totalItems: 0,
  status: 'PENDING',
  updatedAt: null as string | null,
})

const columns = [
  { name: 'id', label: 'ID', field: 'id', align: 'left' as const },
  { name: 'warehouse_id', label: 'Bodega', field: 'warehouse_id', align: 'left' as const },
  { name: 'type', label: 'Tipo', field: 'type', align: 'left' as const },
  { name: 'stage', label: 'Etapa', field: 'stage', align: 'left' as const },
  { name: 'status', label: 'Estado', field: 'status', align: 'left' as const },
  { name: 'counted_items', label: 'Contados', field: 'counted_items', align: 'right' as const },
  { name: 'total_items', label: 'Total', field: 'total_items', align: 'right' as const },
  { name: 'actions', label: 'Acciones', field: 'actions', align: 'right' as const },
]

async function loadLookups() {
  warehouseOptions.value = await fetchLookupOptions('/warehouses', 'name')
}

async function loadRows() {
  loading.value = true
  try {
    rows.value = await listResource('/counts')
  } finally {
    loading.value = false
  }
}

async function createCount() {
  saving.value = true
  try {
    await createResource('/counts', createForm)
    Notify.create({ type: 'positive', message: 'Conteo creado' })
    await loadRows()
  } finally {
    saving.value = false
  }
}

async function selectCount(row: Record<string, any>) {
  progressForm.id = row.id
  progressForm.countedItems = Number(row.counted_items)
  progressForm.totalItems = Number(row.total_items)
  progressForm.status = row.status
  progressForm.updatedAt = row.updated_at ?? row.created_at ?? null
  selectedCountId.value = row.id
  const { data } = await api.get(`/counts/${row.id}/progress`)
  streamState.value = data
  await startStream(row.id)
}

async function startStream(countId: number) {
  stopStream?.()
  stopStream = await streamCountProgress(countId, {
    onOpen: () => {
      streamState.value = { countId }
    },
    onMessage: (payload) => {
      streamState.value = payload
    },
    onError: () => {
      Notify.create({ type: 'warning', message: 'No fue posible abrir el stream SSE' })
    },
  })
}

async function updateProgress() {
  if (!progressForm.id) return
  progressSaving.value = true
  try {
    const { data } = await api.patch(`/counts/${progressForm.id}/progress`, {
      countedItems: progressForm.countedItems,
      totalItems: progressForm.totalItems,
      status: progressForm.status,
      updatedAt: progressForm.updatedAt,
    })
    progressForm.updatedAt = data.updated_at ?? data.created_at ?? progressForm.updatedAt
    Notify.create({ type: 'positive', message: 'Progreso actualizado' })
    await loadRows()
  } finally {
    progressSaving.value = false
  }
}

onMounted(async () => {
  await loadLookups()
  await loadRows()
})

onBeforeUnmount(() => {
  stopStream?.()
})
</script>

<template>
  <q-page padding>
    <div class="text-h5 q-mb-md">Conteos</div>

    <div class="row q-col-gutter-md">
      <div class="col-12 col-lg-5">
        <q-card flat bordered class="q-mb-md">
          <q-card-section>
            <div class="text-subtitle1 q-mb-md">Crear conteo</div>
            <div class="row q-col-gutter-md">
              <div class="col-12 col-md-6">
                <q-select v-model="createForm.warehouseId" :options="warehouseOptions" option-label="label" option-value="value" emit-value map-options label="Bodega" outlined dense />
              </div>
              <div class="col-12 col-md-3">
                <q-select v-model="createForm.type" :options="['CIEGO', 'GUIADO']" label="Tipo" outlined dense />
              </div>
              <div class="col-12 col-md-3">
                <q-select v-model="createForm.stage" :options="['CONTEO', 'RECONTEO_1', 'RECONTEO_2']" label="Etapa" outlined dense />
              </div>
              <div class="col-12 col-md-6">
                <q-input v-model.number="createForm.totalItems" type="number" label="Total items" outlined dense />
              </div>
            </div>
          </q-card-section>
          <q-card-actions align="right">
            <q-btn color="primary" label="Crear" :loading="saving" @click="createCount" />
          </q-card-actions>
        </q-card>

        <q-card flat bordered>
          <q-table :rows="rows" :columns="columns" row-key="id" :loading="loading">
            <template #body-cell-actions="props">
              <q-td :props="props">
                <q-btn flat dense color="primary" label="Monitorear" @click="selectCount(props.row)" />
              </q-td>
            </template>
          </q-table>
        </q-card>
      </div>

      <div class="col-12 col-lg-7">
        <q-card flat bordered>
          <q-card-section>
            <div class="text-subtitle1">Seguimiento</div>
            <div v-if="selectedCountId" class="text-caption text-grey-7">Count ID: {{ selectedCountId }}</div>
          </q-card-section>
          <q-separator />
          <q-card-section v-if="selectedCountId">
            <div class="row q-col-gutter-md">
              <div class="col-12 col-md-4">
                <q-input v-model.number="progressForm.countedItems" type="number" label="Contados" outlined dense />
              </div>
              <div class="col-12 col-md-4">
                <q-input v-model.number="progressForm.totalItems" type="number" label="Total" outlined dense />
              </div>
              <div class="col-12 col-md-4">
                <q-select v-model="progressForm.status" :options="['PENDING', 'IN_PROGRESS', 'COMPLETED']" label="Estado" outlined dense />
              </div>
            </div>
            <div class="q-mt-md">
              <q-btn color="primary" label="Actualizar progreso" :loading="progressSaving" @click="updateProgress" />
            </div>
            <q-banner v-if="streamState" class="bg-grey-2 q-mt-md rounded-borders">
              Último evento: {{ JSON.stringify(streamState) }}
            </q-banner>
          </q-card-section>
          <q-card-section v-else>
            <q-banner class="bg-grey-2 rounded-borders">Selecciona un conteo para monitorear y actualizar su progreso.</q-banner>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>
