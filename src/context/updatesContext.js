import { createContext } from 'react'

export const UPDATES_STORAGE_KEY = 'ai-hub-custom-updates'

export const UpdatesContext = createContext(null)

export function loadCustomUpdates() {
  try {
    const rawValue = localStorage.getItem(UPDATES_STORAGE_KEY)
    if (!rawValue) {
      return []
    }

    const parsed = JSON.parse(rawValue)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}
