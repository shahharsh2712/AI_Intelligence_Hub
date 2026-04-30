import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useUpdates } from '../context/useUpdates'
import { getDomainOptions, ALL_DOMAINS_OPTION } from '../utils/updates'
import { updates as seedUpdates } from '../data/updates'

const DOMAIN_OPTIONS = getDomainOptions(seedUpdates).filter(
  (domain) => domain !== ALL_DOMAINS_OPTION,
)

function EditUpdatePage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { getUpdateById, isCustomUpdate, updateCustomUpdate } = useUpdates()
  const update = getUpdateById(id)
  const [error, setError] = useState('')

  const [form, setForm] = useState(() => {
    if (!update) {
      return null
    }

    return {
      title: update.title,
      summary: update.summary,
      whyItMatters: update.whyItMatters,
      domain: update.domain,
      tags: update.tags.join(', '),
      sourceUrl: update.sourceUrl,
      date: update.date,
      impact: update.impact,
    }
  })

  const canSubmit = useMemo(() => {
    if (!form) {
      return false
    }

    return (
      form.title.trim() &&
      form.summary.trim() &&
      form.whyItMatters.trim() &&
      form.domain &&
      form.sourceUrl.trim() &&
      form.date
    )
  }, [form])

  if (!update) {
    return (
      <main className="app-shell">
        <section className="detail-page">
          <h1>Update not found</h1>
          <Link to="/" className="back-link">
            Back to feed
          </Link>
        </section>
      </main>
    )
  }

  if (!isCustomUpdate(update.id)) {
    return (
      <main className="app-shell">
        <section className="detail-page">
          <h1>This update is read-only</h1>
          <p>Only custom updates can be edited.</p>
          <Link to={`/update/${update.id}`} className="back-link">
            Back to detail page
          </Link>
        </section>
      </main>
    )
  }

  function handleChange(event) {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (!canSubmit) {
      setError('Please fill in all required fields.')
      return
    }

    const tags = form.tags
      .split(',')
      .map((tag) => tag.trim())
      .filter(Boolean)

    updateCustomUpdate(update.id, {
      title: form.title.trim(),
      summary: form.summary.trim(),
      whyItMatters: form.whyItMatters.trim(),
      domain: form.domain,
      tags,
      sourceUrl: form.sourceUrl.trim(),
      date: form.date,
      impact: form.impact,
    })

    navigate(`/update/${update.id}`)
  }

  return (
    <main className="app-shell">
      <section className="detail-page">
        <Link to={`/update/${update.id}`} className="back-link">
          Back to detail page
        </Link>
        <h1 className="detail-title">Edit custom update</h1>
        <p className="subtitle">
          Update your entry and save changes to keep your feed current.
        </p>

        <form className="add-update-form" onSubmit={handleSubmit}>
          <label>
            Title *
            <input name="title" value={form.title} onChange={handleChange} />
          </label>
          <label>
            Summary *
            <textarea
              name="summary"
              value={form.summary}
              onChange={handleChange}
              rows={3}
            />
          </label>
          <label>
            Why it matters *
            <textarea
              name="whyItMatters"
              value={form.whyItMatters}
              onChange={handleChange}
              rows={3}
            />
          </label>

          <div className="form-grid">
            <label>
              Domain *
              <select name="domain" value={form.domain} onChange={handleChange}>
                {DOMAIN_OPTIONS.map((domain) => (
                  <option key={domain} value={domain}>
                    {domain}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Impact
              <select name="impact" value={form.impact} onChange={handleChange}>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </label>
          </div>

          <div className="form-grid">
            <label>
              Date *
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
              />
            </label>
            <label>
              Source URL *
              <input
                type="url"
                name="sourceUrl"
                value={form.sourceUrl}
                onChange={handleChange}
              />
            </label>
          </div>

          <label>
            Tags (comma separated)
            <input name="tags" value={form.tags} onChange={handleChange} />
          </label>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="primary-button">
            Save changes
          </button>
        </form>
      </section>
    </main>
  )
}

export default EditUpdatePage
