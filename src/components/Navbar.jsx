const links = [
  { href: '/', label: 'Home' },
  { href: '/features', label: 'Features' },
  { href: '/how-to-buy', label: 'How to buy' },
  { href: '/faq', label: 'FAQ' },
]

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="/" aria-label="OFFCORS home">
          <img src="/assets/logo-mark.png" alt="" width="40" height="40" />
          <span>OFFCORS</span>
        </a>
        <nav className="site-nav" aria-label="Primary">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-small" href="/how-to-buy#buy">Get it</a>
      </div>
    </header>
  )
}
