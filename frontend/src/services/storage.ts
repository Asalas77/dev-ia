import type { SessionData } from '@/types/api'

const STORAGE_KEY = 'inventory_frontend_session'

export function getSession(): SessionData | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null

  try {
    return JSON.parse(raw) as SessionData
  } catch {
    localStorage.removeItem(STORAGE_KEY)
    return null
  }
}

export function setSession(session: SessionData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
}

export function clearSession() {
  localStorage.removeItem(STORAGE_KEY)
}
