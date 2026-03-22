<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { api } from '@/services/api'
import { listResource } from '@/services/backend'

const loading = ref(false)
const health = ref<Record<string, any> | null>(null)
const cards = ref<Array<{ title: string; value: number }>>([])

async function loadDashboard() {
  loading.value = true
  try {
    const [{ data: root }, tenants, users, roles, permissions, products] = await Promise.all([
      api.get('/', { baseURL: (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3333/api/v1').replace('/api/v1', '') }),
      listResource('/tenants'),
      listResource('/users'),
      listResource('/roles'),
      listResource('/permissions'),
      listResource('/products'),
    ])

    health.value = root
    cards.value = [
      { title: 'Tenants', value: tenants.length },
      { title: 'Usuarios', value: users.length },
      { title: 'Roles', value: roles.length },
      { title: 'Permisos', value: permissions.length },
      { title: 'Productos', value: products.length },
    ]
  } finally {
    loading.value = false
  }
}

onMounted(loadDashboard)
</script>

<template>
  <q-page padding>
    <div class="text-h5 q-mb-md">Dashboard</div>

    <q-banner v-if="health" class="bg-primary text-white q-mb-lg rounded-borders">
      API: {{ health.service }} · estado: {{ health.status }}
    </q-banner>

    <div class="row q-col-gutter-md">
      <div v-for="card in cards" :key="card.title" class="col-12 col-sm-6 col-md-4 col-lg-3">
        <q-card bordered flat>
          <q-card-section>
            <div class="text-subtitle2 text-grey-7">{{ card.title }}</div>
            <div class="text-h4">{{ card.value }}</div>
          </q-card-section>
        </q-card>
      </div>
    </div>

    <div class="q-mt-lg">
      <q-btn color="primary" label="Recargar" :loading="loading" @click="loadDashboard" />
    </div>
  </q-page>
</template>
