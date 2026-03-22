<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { Notify } from 'quasar'
import { listResource, uploadImport } from '@/services/backend'

const loading = ref(false)
const saving = ref(false)
const rows = ref<Record<string, any>[]>([])
const importType = ref('PRODUCTS')
const file = ref<File | null>(null)

const columns = [
  { name: 'id', label: 'ID', field: 'id', align: 'left' as const },
  { name: 'type', label: 'Tipo', field: 'type', align: 'left' as const },
  { name: 'file_name', label: 'Archivo', field: 'file_name', align: 'left' as const },
  { name: 'status', label: 'Estado', field: 'status', align: 'left' as const },
  { name: 'processed_rows', label: 'Procesadas', field: 'processed_rows', align: 'right' as const },
  { name: 'failed_rows', label: 'Fallidas', field: 'failed_rows', align: 'right' as const },
]

async function loadRows() {
  loading.value = true
  try {
    rows.value = await listResource('/imports')
  } finally {
    loading.value = false
  }
}

async function submit() {
  if (!file.value) {
    Notify.create({ type: 'warning', message: 'Selecciona un archivo Excel' })
    return
  }

  saving.value = true
  try {
    await uploadImport(importType.value, file.value)
    Notify.create({ type: 'positive', message: 'Importación enviada' })
    file.value = null
    await loadRows()
  } finally {
    saving.value = false
  }
}

onMounted(loadRows)
</script>

<template>
  <q-page padding>
    <div class="text-h5 q-mb-md">Importaciones</div>

    <q-card flat bordered class="q-mb-md">
      <q-card-section class="row q-col-gutter-md items-end">
        <div class="col-12 col-md-3">
          <q-select v-model="importType" :options="['PRODUCTS', 'LOTS', 'POSITIONS', 'INITIAL_STOCK']" label="Tipo" outlined dense />
        </div>
        <div class="col-12 col-md-6">
          <q-file v-model="file" label="Archivo Excel" outlined dense accept=".xlsx,.xls" />
        </div>
        <div class="col-12 col-md-3">
          <q-btn color="primary" label="Subir archivo" class="full-width" :loading="saving" @click="submit" />
        </div>
      </q-card-section>
    </q-card>

    <q-card flat bordered>
      <q-table :rows="rows" :columns="columns" row-key="id" :loading="loading" />
    </q-card>
  </q-page>
</template>
