<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Notify } from 'quasar'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const leftDrawerOpen = ref(true)
const tenantIdInput = ref(authStore.tenantId)

const drawerItems = computed(() => {
  const menu = authStore.menu.flatMap((group) =>
    group.submenus.map((submenu) => ({
      id: submenu.id,
      label: submenu.name,
      icon: group.icon || 'chevron_right',
      to: submenu.path,
      group: group.name,
    }))
  )

  return [{ id: 0, label: 'Dashboard', icon: 'dashboard', to: '/', group: 'General' }, ...menu]
})

async function performLogout() {
  await authStore.logout()
  Notify.create({ type: 'positive', message: 'Sesión cerrada' })
  await router.push({ name: 'login' })
}

function updateTenant() {
  authStore.updateTenantId(Number(tenantIdInput.value))
  Notify.create({ type: 'positive', message: 'Tenant actualizado' })
}

onMounted(async () => {
  if (!authStore.menu.length) {
    await authStore.loadMenu()
  }
})
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn dense flat round icon="menu" @click="leftDrawerOpen = !leftDrawerOpen" />
        <q-toolbar-title>Inventory QA Frontend</q-toolbar-title>
        <q-input
          v-model.number="tenantIdInput"
          dark
          dense
          standout
          type="number"
          label="Tenant"
          style="width: 120px"
          @update:model-value="updateTenant"
        />
        <div class="q-ml-md text-caption">{{ authStore.user?.email }}</div>
        <q-btn flat round dense icon="logout" class="q-ml-sm" @click="performLogout" />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" bordered show-if-above>
      <q-list padding>
        <q-item v-for="item in drawerItems" :key="item.id" clickable :to="item.to" exact>
          <q-item-section avatar>
            <q-icon :name="item.icon" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ item.label }}</q-item-label>
            <q-item-label caption>{{ item.group }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>
