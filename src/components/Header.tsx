import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { SITE_IMAGES } from '../assets/images'
import { CONTACT_EMAIL, PHONE_KE } from '../lib/contact'
import './Header.css'

type NavItem = { label: string; id: string }

/** Sections of the home page, in page order. */
const NAV_ITEMS: NavItem[] = [
  { label: 'Home', id: 'top' },
  { label: 'The problem', id: 'problem' },
  { label: 'Our solution', id: 'solution' },
  { label: 'The clinic', id: 'lighthouse' },
  { label: 'The hospital', id: 'hospital' },
  { label: 'Why Konza', id: 'konza' },
  { label: 'Progress', id: 'progress' },
  { label: 'Leadership', id: 'people' },
]

/** Highlights whichever nav section is currently under the header. */
function useScrollSpy(enabled: boolean) {
  const [active, setActive] = useState<string>('top')

  useEffect(() => {
    if (!enabled) return
    const sections = NAV_ITEMS
      .map(item => document.getElementById(item.id))
      .filter((el): el is HTMLElement => !!el)

    const observer = new IntersectionObserver(
      entries => {
        const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      // A thin band just below the header decides what is "current".
      { rootMargin: '-90px 0px -70% 0px' },
    )
    sections.forEach(s => observer.observe(s))
    return () => observer.disconnect()
  }, [enabled])

  return active
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const onHome = location.pathname === '/'
  const active = useScrollSpy(onHome)

  // Route change without a hash: start at the top of the new page.
  useEffect(() => {
    setMenuOpen(false)
    if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [location.pathname, location.hash])

  // "/#section" links (HashRouter keeps the route in the hash, the section after it).
  // location.key changes on every click, so re-clicking the same link still scrolls.
  useEffect(() => {
    if (!onHome || !location.hash) return
    const id = location.hash.slice(1)
    const target = document.getElementById(id)
    if (id === 'top' || !target) window.scrollTo({ top: 0, behavior: 'smooth' })
    else target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [onHome, location.hash, location.key])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [])

  const isActive = (id: string) => onHome && active === id

  return (
    <>
      <a className="skip-link" href="#main-content" onClick={e => { e.preventDefault(); document.getElementById('main-content')?.focus() }}>
        Skip to content
      </a>

      <div className="utility-bar">
        <div className="utility-bar__inner">
          <a href={PHONE_KE.href}>{PHONE_KE.display}</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
      </div>

      <header className="site-header">
        <div className="header-shell">
          <Link to="/#top" className="site-logo" aria-label="JP Muia Health System home">
            <img src={SITE_IMAGES.logo} alt="J.P. Muia Medicine, JP Muia Health System" width={252} height={78} />
          </Link>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map(item => (
              <Link key={item.id} to={`/#${item.id}`} className={`header-link${isActive(item.id) ? ' is-active' : ''}`} aria-current={isActive(item.id) ? 'location' : undefined}>
                {item.label}
              </Link>
            ))}
            <Link to="/#contact" className="header-cta">Partner with us</Link>
          </nav>

          <button
            type="button"
            className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(open => !open)}
          >
            <span /><span /><span />
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
            <div className="mobile-nav-inner">
              {NAV_ITEMS.map(item => (
                <Link key={item.id} to={`/#${item.id}`} className={`mobile-nav-link${isActive(item.id) ? ' is-active' : ''}`} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </Link>
              ))}
              <Link to="/#contact" className="mobile-header-cta" onClick={() => setMenuOpen(false)}>Partner with us</Link>
              <div className="mobile-nav-contact">
                <a href={PHONE_KE.href}>{PHONE_KE.display}</a>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  )
}
