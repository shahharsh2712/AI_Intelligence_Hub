import { Link, useNavigate, useParams } from 'react-router-dom'
import { useBookmarks } from '../context/useBookmarks'
import { useUpdates } from '../context/useUpdates'

function UpdateDetailPage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { updates, isCustomUpdate, deleteCustomUpdate } = useUpdates()
  const update = updates.find((entry) => entry.id === id)
  const { isBookmarked, toggleBookmark } = useBookmarks()

  if (!update) {
    return (
      <main className="app-shell">
        <section className="detail-page">
          <h1>Update not found</h1>
          <p>The update you requested does not exist.</p>
          <Link to="/" className="back-link">
            Back to feed
          </Link>
        </section>
      </main>
    )
  }

  function handleDelete() {
    if (!update || !isCustomUpdate(update.id)) {
      return
    }

    const shouldDelete = window.confirm(
      'Delete this custom update? This action cannot be undone.',
    )

    if (shouldDelete) {
      deleteCustomUpdate(update.id)
      navigate('/?deleted=1')
    }
  }

  return (
    <main className="app-shell">
      <article className="detail-page">
        <Link to="/" className="back-link">
          Back to feed
        </Link>

        <div className="card-top-row">
          <span className="domain-pill">{update.domain}</span>
          <span className={`impact-pill impact-${update.impact.toLowerCase()}`}>
            {update.impact} impact
          </span>
        </div>

        <h1 className="detail-title">{update.title}</h1>
        <p className="summary">{update.summary}</p>
        <button
          type="button"
          className={isBookmarked(update.id) ? 'bookmark-button active' : 'bookmark-button'}
          onClick={() => toggleBookmark(update.id)}
        >
          {isBookmarked(update.id) ? 'Remove bookmark' : 'Bookmark this update'}
        </button>
        {isCustomUpdate(update.id) ? (
          <div className="detail-actions">
            <Link to={`/edit/${update.id}`} className="details-link">
              Edit this update
            </Link>
            <button type="button" className="delete-button" onClick={handleDelete}>
              Delete this update
            </button>
          </div>
        ) : (
          <p className="readonly-note">
            Seed update (read-only). You can edit or delete only custom entries.
          </p>
        )}

        <section className="detail-section">
          <h2>Why it matters</h2>
          <p>{update.whyItMatters}</p>
        </section>

        <section className="detail-section">
          <h2>Tags</h2>
          <ul className="tag-list">
            {update.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </section>

        <div className="detail-meta">
          <time dateTime={update.date}>
            Published: {new Date(update.date).toLocaleDateString()}
          </time>
          <a href={update.sourceUrl} target="_blank" rel="noopener noreferrer">
            Open source article
          </a>
        </div>
      </article>
    </main>
  )
}

export default UpdateDetailPage
