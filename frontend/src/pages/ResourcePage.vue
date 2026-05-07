<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { Dialog, Notify } from 'quasar'
import { createResource, deleteResource, listResource, updateResource } from '@/services/backend'
import { resourceConfigs } from '@/services/resource-config'
import type { ResourceField, SelectOption } from '@/types/api'

const route = useRoute()

const loading = ref(false)
const saving = ref(false)
const rows = ref<Record<string, any>[]>([])
const dialogOpen = ref(false)
const editingId = ref<number | null>(null)
const form = ref<Record<string, any>>({})
const lookupMap = ref<Record<string, SelectOption[]>>({})

const config = computed(() => resourceConfigs[String(route.meta.resourceKey)])
const title = computed(() => config.value.title)
const fields = computed(() => config.value.fields)

const columns = computed(() => [
  ...fields.value
    .filter((field) => !field.hideInTable)
    .map((field) => ({
      name: field.name,
      label: field.label,
      field: (row: Record<string, any>) => resolveRowValue(row, field),
      align: 'left' as const,
      sortable: true,
    })),
  { name: 'actions', label: 'Acciones', field: 'actions', align: 'right' as const },
])

function resolveRowValue(row: Record<string, any>, field: ResourceField) {
  const snakeKey = field.name.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`)
  const value = row[field.name] ?? row[snakeKey]

  if (field.type === 'toggle') {
    return value ? 'Sí' : 'No'
  }

  if (field.lookupKey) {
    const options = lookupMap.value[field.lookupKey] ?? []
    const matched = options.find((option) => option.value === value)
    return matched?.label ?? value ?? ''
  }

  return value ?? ''
}

function resetForm() {
  form.value = config.value.emptyRecord()
}

async function loadLookups() {
  const lookups = config.value.lookups ?? {}
  const entries = await Promise.all(
    Object.entries(lookups).map(async ([key, loader]) => [key, await loader()] as const)
  )

  lookupMap.value = Object.fromEntries(entries)
}

async function loadRows() {
  loading.value = true
  try {
    rows.value = await listResource(config.value.endpoint)
  } finally {
    loading.value = false
  }
}

async function openCreate() {
  editingId.value = null
  resetForm()
  dialogOpen.value = true
}

async function openEdit(row: Record<string, any>) {
  editingId.value = Number(row.id)
  form.value = config.value.mapRowToForm ? config.value.mapRowToForm(row) : { ...row }

  if (config.value.loadEditRecord) {
    form.value = await config.value.loadEditRecord(editingId.value)
  }

  dialogOpen.value = true
}

async function saveRecord() {
  saving.value = true
  try {
    const payload = config.value.mapFormToPayload ? config.value.mapFormToPayload(form.value) : form.value

    if (editingId.value) {
      await updateResource(config.value.endpoint, editingId.value, payload)
      Notify.create({ type: 'positive', message: `${title.value} actualizado` })
    } else {
      delete payload.updatedAt
      delete payload.updated_at
      await createResource(config.value.endpoint, payload)
      Notify.create({ type: 'positive', message: `${title.value} creado` })
    }

    dialogOpen.value = false
    await loadRows()
  } finally {
    saving.value = false
  }
}

function removeRecord(row: Record<string, any>) {
  Dialog.create({
    title: 'Confirmar',
    message: `¿Eliminar registro #${row.id}?`,
    cancel: true,
    persistent: true,
  }).onOk(async () => {
    await deleteResource(config.value.endpoint, Number(row.id))
    Notify.create({ type: 'positive', message: 'Registro eliminado' })
    await loadRows()
  })
}

function fieldOptions(field: ResourceField) {
  if (field.options) return field.options
  if (field.lookupKey) return lookupMap.value[field.lookupKey] ?? []
  return []
}

function inputType(field: ResourceField) {
  if (field.type === 'number') return 'number'
  if (field.type === 'email') return 'email'
  if (field.type === 'password') return 'password'
  return 'text'
}

function isVisibleField(field: ResourceField) {
  if (editingId.value && field.createOnly) return false
  if (!editingId.value && field.editOnly) return false
  return true
}

watch(
  () => route.meta.resourceKey,
  async () => {
    resetForm()
    await loadLookups()
    await loadRows()
  },
  { immediate: true }
)

onMounted(async () => {
  await loadLookups()
})
</script>

<template>
  <q-page padding>
    <div class="row items-center q-col-gutter-md q-mb-md">
      <div class="col">
        <div class="text-h5">{{ title }}</div>
        <div class="text-subtitle2 text-grey-7">Pruebas CRUD del backend</div>
      </div>
      <div class="col-auto">
        <q-btn color="primary" icon="add" label="Nuevo" @click="openCreate" />
      </div>
    </div>

    <q-card flat bordered>
      <q-table :rows="rows" :columns="columns" row-key="id" :loading="loading">
        <template #body-cell-actions="props">
          <q-td :props="props">
            <q-btn flat round dense icon="edit" color="primary" @click="openEdit(props.row)" />
            <q-btn flat round dense icon="delete" color="negative" @click="removeRecord(props.row)" />
          </q-td>
        </template>
      </q-table>
    </q-card>

    <q-dialog v-model="dialogOpen" persistent>
      <q-card style="min-width: 720px; max-width: 90vw">
        <q-card-section class="row items-center q-pb-none">
          <div class="text-h6">{{ editingId ? 'Editar' : 'Crear' }} {{ title }}</div>
          <q-space />
          <q-btn v-close-popup icon="close" flat round dense />
        </q-card-section>

        <q-card-section>
          <div class="row q-col-gutter-md">
            <div v-for="field in fields.filter(isVisibleField)" :key="field.name" class="col-12 col-md-6">
              <q-input
                v-if="!field.type || ['text', 'email', 'password', 'number'].includes(field.type)"
                v-model="form[field.name]"
                :type="inputType(field)"
                :label="field.label"
                :rules="field.required ? [(value) => !!value || 'Campo requerido'] : []"
                outlined
                dense
              />

              <q-input
                v-else-if="field.type === 'textarea'"
                v-model="form[field.name]"
                :label="field.label"
                type="textarea"
                autogrow
                outlined
                dense
              />

              <q-toggle
                v-else-if="field.type === 'toggle'"
                v-model="form[field.name]"
                :label="field.label"
                color="primary"
              />

              <q-select
                v-else-if="field.type === 'select'"
                v-model="form[field.name]"
                :label="field.label"
                :options="fieldOptions(field)"
                option-label="label"
                option-value="value"
                emit-value
                map-options
                outlined
                dense
              />

              <q-select
                v-else-if="field.type === 'multiselect'"
                v-model="form[field.name]"
                :label="field.label"
                :options="fieldOptions(field)"
                option-label="label"
                option-value="value"
                emit-value
                map-options
                multiple
                use-chips
                outlined
                dense
              />
            </div>
          </div>
        </q-card-section>

        <q-card-actions align="right">
          <q-btn flat label="Cancelar" color="grey-8" v-close-popup />
          <q-btn :loading="saving" color="primary" label="Guardar" @click="saveRecord" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>
