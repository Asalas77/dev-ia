import { fetchEventSource } from '@microsoft/fetch-event-source'
import type { MenuItem, SelectOption } from '@/types/api'
import { api } from './api'
import { getSession } from './storage'

export async function loginRequest(payload: { email: string; password: string }, tenantId: number) {
  const { data } = await api.post('/auth/login', payload, {
    headers: { 'x-tenant-id': String(tenantId) },
  })
  return data
}

export async function logoutRequest(refreshToken?: string) {
  const payload = refreshToken ? { refreshToken } : {}
  const { data } = await api.post('/auth/logout', payload)
  return data
}

export async function getMenu() {
  const { data } = await api.get<{ data: MenuItem[] }>('/ui/menu')
  return data.data
}

export async function listResource<T = Record<string, any>>(endpoint: string, params?: Record<string, any>) {
  const { data } = await api.get<T[]>(endpoint, { params })
  return data
}

export async function getResource<T = Record<string, any>>(endpoint: string, id: number) {
  const { data } = await api.get<T>(`${endpoint}/${id}`)
  return data
}

export async function createResource<T = Record<string, any>>(endpoint: string, payload: Record<string, any>) {
  const { data } = await api.post<T>(endpoint, payload)
  return data
}

export async function updateResource<T = Record<string, any>>(endpoint: string, id: number, payload: Record<string, any>) {
  const { data } = await api.put<T>(`${endpoint}/${id}`, payload)
  return data
}

export async function deleteResource(endpoint: string, id: number) {
  const { data } = await api.delete(`${endpoint}/${id}`)
  return data
}

export async function uploadImport(type: string, file: File) {
  const formData = new FormData()
  formData.append('type', type)
  formData.append('file', file)

  const { data } = await api.post('/imports', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  })

  return data
}

export async function fetchLookupOptions(endpoint: string, labelKey: string, valueKey = 'id'): Promise<SelectOption[]> {
  const rows = await listResource<Record<string, any>>(endpoint)
  return rows.map((row) => ({
    label: String(row[labelKey] ?? row.name ?? row.code ?? row.id),
    value: row[valueKey],
  }))
}

export async function streamCountProgress(
  countId: number,
  handlers: {
    onOpen?: () => void
    onMessage: (payload: Record<string, any>) => void
    onError?: (error: unknown) => void
  }
) {
  const session = getSession()
  const ctrl = new AbortController()

  fetchEventSource(`${api.defaults.baseURL}/counts/${countId}/stream`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${session?.accessToken ?? ''}`,
      'x-tenant-id': String(session?.tenantId ?? import.meta.env.VITE_TENANT_ID ?? 1),
    },
    signal: ctrl.signal,
    onopen: async () => {
      handlers.onOpen?.()
    },
    onmessage: (event) => {
      if (event.event === 'progress' || event.event === 'connected') {
        handlers.onMessage(JSON.parse(event.data))
      }
    },
    onerror: (error) => {
      handlers.onError?.(error)
      throw error
    },
  }).catch((error) => {
    handlers.onError?.(error)
  })

  return () => ctrl.abort()
}
