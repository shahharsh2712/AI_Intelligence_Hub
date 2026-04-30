import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Header from '../components/Header'
import FilterBar from '../components/FilterBar'
import UpdateList from '../components/UpdateList'
import { useBookmarks } from '../context/useBookmarks'
import { useUpdates } from '../context/useUpdates'
import {
  ALL_DOMAINS_OPTION,
  filterUpdates,
  getDomainOptions,
  sortUpdates,
} from '../utils/updates'

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedDomain, setSelectedDomain] = useState(ALL_DOMAINS_OPTION)
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('newest')
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false)
  const [showDeleteToast, setShowDeleteToast] = useState(
    searchParams.get('deleted') === '1',
  )
  const { isBookmarked, toggleBookmark } = useBookmarks()
  const { updates, isCustomUpdate, deleteCustomUpdate } = useUpdates()

  const domainOptions = useMemo(() => getDomainOptions(updates), [updates])

  const visibleUpdates = useMemo(() => {
    const filtered = filterUpdates(updates, selectedDomain, searchTerm)
    const bookmarkFiltered = showBookmarkedOnly
      ? filtered.filter((update) => isBookmarked(update.id))
      : filtered

    return sortUpdates(bookmarkFiltered, sortBy)
  }, [selectedDomain, searchTerm, sortBy, showBookmarkedOnly, isBookmarked, updates])

  useEffect(() => {
    if (!showDeleteToast) {
      return
    }

    const timer = window.setTimeout(() => {
      setShowDeleteToast(false)
      const nextParams = new URLSearchParams(searchParams)
      nextParams.delete('deleted')
      setSearchParams(nextParams, { replace: true })
    }, 2800)

    return () => window.clearTimeout(timer)
  }, [showDeleteToast, searchParams, setSearchParams])

  return (
    <main className="app-shell">
      {showDeleteToast && (
        <div className="toast success-toast" role="status">
          Update deleted successfully.
        </div>
      )}
      <Header />
      <FilterBar
        domainOptions={domainOptions}
        selectedDomain={selectedDomain}
        onDomainChange={setSelectedDomain}
        searchTerm={searchTerm}
        onSearchTermChange={setSearchTerm}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        showBookmarkedOnly={showBookmarkedOnly}
        onToggleBookmarkedOnly={() =>
          setShowBookmarkedOnly((previousValue) => !previousValue)
        }
      />
      <p className="results-count">{visibleUpdates.length} updates shown</p>
      <UpdateList
        updates={visibleUpdates}
        isBookmarked={isBookmarked}
        onToggleBookmark={toggleBookmark}
        isCustomUpdate={isCustomUpdate}
        onDeleteUpdate={deleteCustomUpdate}
      />
    </main>
  )
}

export default HomePage
