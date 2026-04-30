import UpdateCard from './UpdateCard'

function UpdateList({
  updates,
  isBookmarked,
  onToggleBookmark,
  isCustomUpdate,
  onDeleteUpdate,
}) {
  if (updates.length === 0) {
    return (
      <div className="empty-state">
        <p>No updates match your current filters.</p>
        <p>Try another domain or a broader search term.</p>
      </div>
    )
  }

  return (
    <section className="update-grid" aria-label="AI updates">
      {updates.map((update) => (
        <UpdateCard
          key={update.id}
          update={update}
          isBookmarked={isBookmarked(update.id)}
          onToggleBookmark={onToggleBookmark}
          isCustomUpdate={isCustomUpdate(update.id)}
          onDeleteUpdate={onDeleteUpdate}
        />
      ))}
    </section>
  )
}

export default UpdateList
