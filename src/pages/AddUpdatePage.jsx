import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useUpdates } from '../context/useUpdates'
import { getDomainOptions, ALL_DOMAINS_OPTION } from '../utils/updates'
import { updates as seedUpdates } from '../data/updates'

const DOMAIN_OPTIONS = getDomainOptions(seedUpdates).filter(
  (domain) => domain !== ALL_DOMAINS_OPTION,
)

const INITIAL_FORM = {
  title: '',
  summary: '',
  whyItMatters: '',
  domain: DOMAIN_OPTIONS[0] || '',
  tags: '',
  sourceUrl: '',
  date: new Date().toISOString().slice(0, 10),
  impact: 'Medium',
}

function AddUpdatePage() {
  const navigate = useNavigate()
  const { addUpdate } = useUpdates()
  const [form, setForm] = useState(INITIAL_FORM)
  const [error, setError] = useState('')

  const canSubmit = useMemo(() => {
    return (
      form.title.trim() &&
      form.summary.trim() &&
      form.whyItMatters.trim() &&
      form.domain &&
      form.sourceUrl.trim() &&
      form.date
    )
  }, [form])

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

    try {
      const tags = form.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean)

      addUpdate({
        title: form.title.trim(),
        summary: form.summary.trim(),
        whyItMatters: form.whyItMatters.trim(),
        domain: form.domain,
        tags,
        sourceUrl: form.sourceUrl.trim(),
        date: form.date,
        impact: form.impact,
      })

      navigate('/')
    } catch {
      setError('Unable to save update. Please try again.')
    }
  }

  return (
    <main className="app-shell">
      <section className="detail-page">
        <Link to="/" className="back-link">
          Back to feed
        </Link>
        <h1 className="detail-title">Add AI update</h1>
        <p className="subtitle">
          Add a curated development and it will appear in your main feed.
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
                placeholder="https://..."
              />
            </label>
          </div>

          <label>
            Tags (comma separated)
            <input
              name="tags"
              value={form.tags}
              onChange={handleChange}
              placeholder="agents, enterprise, benchmarks"
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="primary-button">
            Save update
          </button>
        </form>
      </section>
    </main>
  )
}

export default AddUpdatePage
