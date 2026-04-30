import { useEffect, useMemo, useState } from 'react'
import {
  BOOKMARKS_STORAGE_KEY,
  BookmarksContext,
  loadBookmarks,
} from './bookmarksContext'

export function BookmarksProvider({ children }) {
  const [bookmarkedIds, setBookmarkedIds] = useState(() => loadBookmarks())

  useEffect(() => {
    localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(bookmarkedIds))
  }, [bookmarkedIds])

  const value = useMemo(() => {
    const bookmarkedSet = new Set(bookmarkedIds)

    return {
      bookmarkedIds,
      isBookmarked: (id) => bookmarkedSet.has(id),
      toggleBookmark: (id) => {
        setBookmarkedIds((previousIds) => {
          if (previousIds.includes(id)) {
            return previousIds.filter((itemId) => itemId !== id)
          }

          return [...previousIds, id]
        })
      },
    }
  }, [bookmarkedIds])

  return (
    <BookmarksContext.Provider value={value}>
      {children}
    </BookmarksContext.Provider>
  )
}
