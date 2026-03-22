<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { Notify } from 'quasar'
import { createResource, fetchLookupOptions, listResource } from '@/services/backend'
import type { SelectOption } from '@/types/api'

const loading = ref(false)
const saving = ref(false)
const rows = ref<Record<string, any>[]>([])
const productOptions = ref<SelectOption[]>([])
const warehouseOptions = ref<SelectOption[]>([])
const positionOptions = ref<SelectOption[]>([])

const form = reactive({
  movementType: 'IN',
  inventoryStage: 'CONTEO',
  productId: null as number | null,
  warehouseId: null as number | null,
  positionId: null as number | null,
  quantity: 1,
  reference: '',
  notes: '',
})

const movementTypeOptions = ['IN', 'OUT', 'TRANSFER', 'ADJUST']
const inventoryStageOptions = ['CONTEO', 'RECONTEO_1', 'RECONTEO_2']

const columns = [
  { name: 'id', label: 'ID', field: 'id', align: 'left' as const },
  { name: 'movement_type', label: 'Tipo', field: 'movement_type', align: 'left' as const },
  { name: 'inventory_stage', label: 'Etapa', field: 'inventory_stage', align: 'left' as const },
  { name: 'product_id', label: 'Producto', field: 'product_id', align: 'left' as const },
  { name: 'warehouse_id', label: 'Bodega', field: 'warehouse_id', align: 'left' as const },
  { name: 'position_id', label: 'Posición', field: 'position_id', align: 'left' as const },
  { name: 'quantity', label: 'Cantidad', field: 'quantity', align: 'right' as const },
  { name: 'reference', label: 'Referencia', field: 'reference', align: 'left' as const },
]

async function loadLookups() {
  const [products, warehouses, positions] = await Promise.all([
    fetchLookupOptions('/products', 'name'),
    fetchLookupOptions('/warehouses', 'name'),
    fetchLookupOptions('/positions', 'code'),
  ])

  productOptions.value = products
  warehouseOptions.value = warehouses
  positionOptions.value = positions
}

async function loadRows() {
  loading.value = true
  try {
    rows.value = await listResource('/movements')
  } finally {
    loading.value = false
  }
}

async function submit() {
  saving.value = true
  try {
    await createResource('/movements', {
      ...form,
      positionId: form.positionId || undefined,
      reference: form.reference || undefined,
      notes: form.notes || undefined,
    })
    Notify.create({ type: 'positive', message: 'Movimiento registrado' })
    form.reference = ''
    form.notes = ''
    form.quantity = 1
    await loadRows()
  } finally {
    saving.value = false
  }
}

onMounted(async () => {
  await loadLookups()
  await loadRows()
})
</script>

<template>
  <q-page padding>
    <div class="text-h5 q-mb-md">Movimientos</div>

    <q-card flat bordered class="q-mb-md">
      <q-card-section class="row q-col-gutter-md">
        <div class="col-12 col-md-2">
          <q-select v-model="form.movementType" :options="movementTypeOptions" label="Tipo" outlined dense />
        </div>
        <div class="col-12 col-md-2">
          <q-select v-model="form.inventoryStage" :options="inventoryStageOptions" label="Etapa" outlined dense />
        </div>
        <div class="col-12 col-md-2">
          <q-select v-model="form.productId" :options="productOptions" option-label="label" option-value="value" emit-value map-options label="Producto" outlined dense />
        </div>
        <div class="col-12 col-md-2">
          <q-select v-model="form.warehouseId" :options="warehouseOptions" option-label="label" option-value="value" emit-value map-options label="Bodega" outlined dense />
        </div>
        <div class="col-12 col-md-2">
          <q-select v-model="form.positionId" :options="positionOptions" option-label="label" option-value="value" emit-value map-options clearable label="Posición" outlined dense />
        </div>
        <div class="col-12 col-md-2">
          <q-input v-model.number="form.quantity" type="number" label="Cantidad" outlined dense />
        </div>
        <div class="col-12 col-md-4">
          <q-input v-model="form.reference" label="Referencia" outlined dense />
        </div>
        <div class="col-12 col-md-6">
          <q-input v-model="form.notes" label="Notas" type="textarea" autogrow outlined dense />
        </div>
        <div class="col-12 col-md-2 flex items-end">
          <q-btn color="primary" label="Registrar" :loading="saving" class="full-width" @click="submit" />
        </div>
      </q-card-section>
    </q-card>

    <q-card flat bordered>
      <q-table :rows="rows" :columns="columns" row-key="id" :loading="loading" />
    </q-card>
  </q-page>
</template>
