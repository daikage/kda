import Button from '../../UI/Button.jsx'

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="/" className="brand" aria-label="KDA home">
          <span className="mark">KDA</span>
          <span className="tag">Confectionery, Redefined.</span>
        </a>
        <nav className="nav-actions" aria-label="Primary">
          <a href="#collection" style={{ color: 'var(--text)', textDecoration: 'none' }}>Collection</a>
          <a href="#story" style={{ color: 'var(--text)', textDecoration: 'none' }}>Our Story</a>
          <Button onClick={() => {}} ariaLabel="Explore the collection">
            Explore
          </Button>
        </nav>
      </div>
    </header>
  )
}
