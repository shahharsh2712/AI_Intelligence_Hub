import { Link } from 'react-router-dom'

function UpdateCard({
  update,
  isBookmarked,
  onToggleBookmark,
  isCustomUpdate,
  onDeleteUpdate,
}) {
  function handleDelete() {
    if (!isCustomUpdate) {
      return
    }

    const shouldDelete = window.confirm(
      'Delete this custom update? This action cannot be undone.',
    )

    if (shouldDelete) {
      onDeleteUpdate(update.id)
    }
  }

  return (
    <article className="update-card">
      <div className="card-top-row">
        <span className="domain-pill">{update.domain}</span>
        <span className={`impact-pill impact-${update.impact.toLowerCase()}`}>
          {update.impact} impact
        </span>
      </div>

      <h2>{update.title}</h2>
      <p className="summary">{update.summary}</p>
      <p className="why-matters">{update.whyItMatters}</p>

      <ul className="tag-list">
        {update.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <div className="card-footer">
        <time dateTime={update.date}>
          {new Date(update.date).toLocaleDateString()}
        </time>
        <div className="card-actions">
          <button
            type="button"
            className={isBookmarked ? 'bookmark-button active' : 'bookmark-button'}
            onClick={() => onToggleBookmark(update.id)}
          >
            {isBookmarked ? 'Bookmarked' : 'Bookmark'}
          </button>
          {isCustomUpdate && (
            <>
              <Link to={`/edit/${update.id}`} className="details-link">
                Edit
              </Link>
              <button
                type="button"
                className="delete-button"
                onClick={handleDelete}
              >
                Delete
              </button>
            </>
          )}
          <Link to={`/update/${update.id}`} className="details-link">
            View details
          </Link>
          <a href={update.sourceUrl} target="_blank" rel="noopener noreferrer">
            Source
          </a>
        </div>
      </div>
    </article>
  )
}

export default UpdateCard
