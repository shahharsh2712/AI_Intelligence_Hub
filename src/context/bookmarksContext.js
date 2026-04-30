import { createContext } from 'react'

export const BOOKMARKS_STORAGE_KEY = 'ai-hub-bookmarks'

export const BookmarksContext = createContext(null)

export function loadBookmarks() {
  try {
    const rawValue = localStorage.getItem(BOOKMARKS_STORAGE_KEY)
    if (!rawValue) {
      return []
    }

    const parsed = JSON.parse(rawValue)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}
