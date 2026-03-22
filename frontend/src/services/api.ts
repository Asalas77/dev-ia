import axios from 'axios'
import { Notify } from 'quasar'
import { clearSession, getSession, setSession } from './storage'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3333/api/v1'

export const api = axios.create({
  baseURL: apiBaseUrl,
})

api.interceptors.request.use((config) => {
  const session = getSession()

  if (session?.accessToken) {
    config.headers.Authorization = `Bearer ${session.accessToken}`
  }

  if (session?.tenantId) {
    config.headers['x-tenant-id'] = String(session.tenantId)
  } else if (import.meta.env.VITE_TENANT_ID) {
    config.headers['x-tenant-id'] = String(import.meta.env.VITE_TENANT_ID)
  }

  return config
})

let refreshPromise: Promise<string | null> | null = null

async function refreshAccessToken() {
  const session = getSession()
  if (!session?.refreshToken) return null

  const { data } = await axios.post(`${apiBaseUrl}/auth/refresh`, {
    refreshToken: session.refreshToken,
  }, {
    headers: {
      'x-tenant-id': String(session.tenantId),
    },
  })

  const updatedSession = {
    ...session,
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
  }

  setSession(updatedSession)
  return data.accessToken as string
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    const status = error.response?.status
    const path = originalRequest?.url ?? ''

    if (status === 401 && !originalRequest?._retry && !String(path).includes('/auth/')) {
      originalRequest._retry = true

      refreshPromise ??= refreshAccessToken().finally(() => {
        refreshPromise = null
      })

      const newAccessToken = await refreshPromise.catch(() => null)

      if (newAccessToken) {
        originalRequest.headers = originalRequest.headers ?? {}
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`
        return api(originalRequest)
      }

      clearSession()
    }

    const message = error.response?.data?.message
    if (message) {
      Notify.create({ type: 'negative', message })
    } else if (error.code === 'ERR_NETWORK') {
      Notify.create({
        type: 'negative',
        message: 'No se pudo conectar con el backend. Verifica que la API esté activa en http://localhost:3333.',
      })
    }

    return Promise.reject(error)
  }
)
