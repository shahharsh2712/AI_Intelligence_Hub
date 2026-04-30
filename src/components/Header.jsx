import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className="app-header">
      <div className="header-top-row">
        <p className="badge">AI Intelligence Hub</p>
        <Link to="/add" className="add-update-link">
          Add update
        </Link>
      </div>
      <h1>Track the most important AI developments, by domain</h1>
      <p className="subtitle">
        A focused feed for major model releases, tools, policy changes, and
        real-world AI adoption signals.
      </p>
    </header>
  )
}

export default Header
