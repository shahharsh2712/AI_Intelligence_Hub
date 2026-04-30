export const ALL_DOMAINS_OPTION = 'All Domains'

export const SORT_OPTIONS = {
  newest: 'Newest',
  impact: 'Highest Impact',
}

const IMPACT_RANK = {
  High: 3,
  Medium: 2,
  Low: 1,
}

export function getDomainOptions(items) {
  const domains = [...new Set(items.map((item) => item.domain))]
  return [ALL_DOMAINS_OPTION, ...domains]
}

export function filterUpdates(items, selectedDomain, searchTerm) {
  const normalizedSearch = searchTerm.trim().toLowerCase()

  return items.filter((item) => {
    const matchesDomain =
      selectedDomain === ALL_DOMAINS_OPTION || item.domain === selectedDomain

    if (!normalizedSearch) {
      return matchesDomain
    }

    const searchableText = [
      item.title,
      item.summary,
      item.whyItMatters,
      item.domain,
      ...item.tags,
    ]
      .join(' ')
      .toLowerCase()

    return matchesDomain && searchableText.includes(normalizedSearch)
  })
}

export function sortUpdates(items, sortBy) {
  const sorted = [...items]

  if (sortBy === 'impact') {
    return sorted.sort((a, b) => {
      const impactDifference = IMPACT_RANK[b.impact] - IMPACT_RANK[a.impact]

      if (impactDifference !== 0) {
        return impactDifference
      }

      return new Date(b.date) - new Date(a.date)
    })
  }

  return sorted.sort((a, b) => new Date(b.date) - new Date(a.date))
}
