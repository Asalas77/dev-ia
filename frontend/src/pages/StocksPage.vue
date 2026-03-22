<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { listResource, fetchLookupOptions } from '@/services/backend'
import type { SelectOption } from '@/types/api'

const loading = ref(false)
const rows = ref<Record<string, any>[]>([])
const warehouseOptions = ref<SelectOption[]>([])
const productOptions = ref<SelectOption[]>([])
const positionOptions = ref<SelectOption[]>([])
const filters = ref({ warehouseId: null as number | null, productId: null as number | null, positionId: null as number | null })

const columns = [
  { name: 'id', label: 'ID', field: 'id', align: 'left' as const },
  { name: 'warehouse_id', label: 'Bodega', field: 'warehouse_id', align: 'left' as const },
  { name: 'position_id', label: 'Posición', field: 'position_id', align: 'left' as const },
  { name: 'product_id', label: 'Producto', field: 'product_id', align: 'left' as const },
  { name: 'lot', label: 'Lote', field: 'lot', align: 'left' as const },
  { name: 'quantity', label: 'Cantidad', field: 'quantity', align: 'right' as const },
]

function clearFilters() {
  filters.value = { warehouseId: null, productId: null, positionId: null }
  void loadRows()
}

async function loadLookups() {
  const [warehouses, products, positions] = await Promise.all([
    fetchLookupOptions('/warehouses', 'name'),
    fetchLookupOptions('/products', 'name'),
    fetchLookupOptions('/positions', 'code'),
  ])

  warehouseOptions.value = warehouses
  productOptions.value = products
  positionOptions.value = positions
}

async function loadRows() {
  loading.value = true
  try {
    rows.value = await listResource('/stocks', {
      ...(filters.value.warehouseId ? { warehouseId: filters.value.warehouseId } : {}),
      ...(filters.value.productId ? { productId: filters.value.productId } : {}),
      ...(filters.value.positionId ? { positionId: filters.value.positionId } : {}),
    })
  } finally {
    loading.value = false
  }
}

onMounted(async () => {
  await loadLookups()
  await loadRows()
})
</script>

<template>
  <q-page padding>
    <div class="text-h5 q-mb-md">Stock</div>

    <q-card flat bordered class="q-mb-md">
      <q-card-section class="row q-col-gutter-md">
        <div class="col-12 col-md-3">
          <q-select v-model="filters.warehouseId" label="Bodega" :options="warehouseOptions" option-label="label" option-value="value" emit-value map-options outlined dense clearable />
        </div>
        <div class="col-12 col-md-3">
          <q-select v-model="filters.productId" label="Producto" :options="productOptions" option-label="label" option-value="value" emit-value map-options outlined dense clearable />
        </div>
        <div class="col-12 col-md-3">
          <q-select v-model="filters.positionId" label="Posición" :options="positionOptions" option-label="label" option-value="value" emit-value map-options outlined dense clearable />
        </div>
        <div class="col-12 col-md-3 flex items-center q-gutter-sm">
          <q-btn color="primary" label="Buscar" @click="loadRows" />
          <q-btn flat label="Limpiar" @click="clearFilters" />
        </div>
      </q-card-section>
    </q-card>

    <q-card flat bordered>
      <q-table :rows="rows" :columns="columns" row-key="id" :loading="loading" />
    </q-card>
  </q-page>
</template>
