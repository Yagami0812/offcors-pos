import { useState } from 'react'

const links = [
  { href: '/', label: 'Home' },
  { href: '/features', label: 'Features' },
  { href: '/how-to-buy', label: 'How to buy' },
  { href: '/faq', label: 'FAQ' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <a className="brand" href="/" aria-label="OFFCORS home">
          <img src="/assets/logo-mark.png" alt="" width="40" height="40" loading="eager" decoding="async" />
          <span>OFFCORS</span>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
            {open ? (
              <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
            ) : (
              <>
                <path d="M4 7h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
                <path d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
                <path d="M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
              </>
            )}
          </svg>
        </button>

        <nav id="site-nav" className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Primary">
          <ul>
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="btn btn-small" href="/how-to-buy#buy">Get it</a>
      </div>
    </header>
  )
}