import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { clearSession, getSession, setSession } from '@/services/storage'
import { getMenu, loginRequest, logoutRequest } from '@/services/backend'
import type { MenuItem, SessionData } from '@/types/api'

export const useAuthStore = defineStore('auth', () => {
  const session = ref<SessionData | null>(getSession())
  const menu = ref<MenuItem[]>([])

  const isAuthenticated = computed(() => Boolean(session.value?.accessToken))
  const tenantId = computed(() => session.value?.tenantId ?? Number(import.meta.env.VITE_TENANT_ID ?? 1))
  const user = computed(() => session.value?.user ?? null)

  async function login(payload: { email: string; password: string; tenantId: number }) {
    const data = await loginRequest({ email: payload.email, password: payload.password }, payload.tenantId)

    session.value = {
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
      tenantId: payload.tenantId,
      user: data.user,
    }

    setSession(session.value)
    await loadMenu()
  }

  async function loadMenu() {
    if (!session.value?.accessToken) {
      menu.value = []
      return
    }

    menu.value = await getMenu()
  }

  function updateTenantId(tenantId: number) {
    if (!session.value) return
    session.value = { ...session.value, tenantId }
    setSession(session.value)
  }

  async function logout() {
    const refreshToken = session.value?.refreshToken
    try {
      if (refreshToken) {
        await logoutRequest(refreshToken)
      }
    } finally {
      session.value = null
      menu.value = []
      clearSession()
    }
  }

  async function restore() {
    session.value = getSession()
    if (session.value?.accessToken) {
      try {
        await loadMenu()
      } catch {
        clearSession()
        session.value = null
        menu.value = []
      }
    }
  }

  return {
    session,
    menu,
    isAuthenticated,
    tenantId,
    user,
    login,
    loadMenu,
    updateTenantId,
    logout,
    restore,
  }
})
