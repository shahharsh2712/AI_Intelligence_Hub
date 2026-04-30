import { useContext } from 'react'
import { BookmarksContext } from './bookmarksContext'

export function useBookmarks() {
  const contextValue = useContext(BookmarksContext)

  if (!contextValue) {
    throw new Error('useBookmarks must be used inside BookmarksProvider')
  }

  return contextValue
}
