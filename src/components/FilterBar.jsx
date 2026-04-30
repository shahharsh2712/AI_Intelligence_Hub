import { SORT_OPTIONS } from '../utils/updates'

function FilterBar({
  domainOptions,
  selectedDomain,
  onDomainChange,
  searchTerm,
  onSearchTermChange,
  sortBy,
  onSortByChange,
  showBookmarkedOnly,
  onToggleBookmarkedOnly,
}) {
  return (
    <section className="filter-section" aria-label="Update filters">
      <div className="search-row">
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => onSearchTermChange(event.target.value)}
          placeholder="Search by title, summary, tag, or domain"
          className="search-input"
          aria-label="Search updates"
        />

        <select
          value={sortBy}
          onChange={(event) => onSortByChange(event.target.value)}
          className="sort-select"
          aria-label="Sort updates"
        >
          {Object.entries(SORT_OPTIONS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <button
        type="button"
        className={showBookmarkedOnly ? 'bookmark-filter active' : 'bookmark-filter'}
        onClick={onToggleBookmarkedOnly}
        aria-pressed={showBookmarkedOnly}
      >
        {showBookmarkedOnly ? 'Showing: Bookmarked only' : 'Show bookmarked only'}
      </button>

      <div className="domain-chips">
        {domainOptions.map((domain) => (
          <button
            key={domain}
            type="button"
            className={domain === selectedDomain ? 'chip active' : 'chip'}
            onClick={() => onDomainChange(domain)}
          >
            {domain}
          </button>
        ))}
      </div>
    </section>
  )
}

export default FilterBar
