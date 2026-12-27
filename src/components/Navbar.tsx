import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, Phone, X } from 'lucide-react'
import { PHARMACY_INFO as info } from '../data/pharmacyData'
import { Wordmark } from './PharmacyArtwork'
export const navLinks = [
  ['Home', '/'],
  ['Services', '/#services'],
  ['About us', '/about'],
  ['Reviews', '/#reviews'],
  ['Contact', '/contact'],
]
export function Navbar() {
  const [menu, setMenu] = useState(false)
  const [night, setNight] = useState(document.documentElement.classList.contains('dark'))
  const changeTimer = useRef<number>()
  const header = useRef<HTMLElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const { pathname, hash, key } = useLocation()
  const [current, setCurrent] = useState(pathname + hash)
  useEffect(() => {
    setMenu(false)
  }, [key])
  useEffect(() => {
    if (pathname !== '/') {
      setCurrent(pathname.replace(/\/$/, ''))
      return
    }
    const update = () => {
      const section = ['services', 'reviews']
        .filter(
          (id) =>
            (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <
            window.innerHeight * 0.4,
        )
        .pop()
      setCurrent(section ? '/#' + section : '/')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname, hash])
  useEffect(() => {
    if (!menu) return
    const hide = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setMenu(false)
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenu(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('pointerdown', hide)
    document.addEventListener('focusin', hide)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', hide)
      document.removeEventListener('focusin', hide)
      document.removeEventListener('keydown', escape)
    }
  }, [menu])
  useEffect(() => {
    const preference = matchMedia('(prefers-color-scheme: dark)')
    function syncTheme() {
      let saved
      try {
        saved = localStorage.getItem('parkaid-theme')
      } catch {
        return
      }
      applyTheme(saved === 'dark' || (!saved && preference.matches))
    }
    function syncStorage(event: StorageEvent) {
      if (!event.key || event.key === 'parkaid-theme') syncTheme()
    }
    preference.addEventListener('change', syncTheme)
    window.addEventListener('storage', syncStorage)
    return () => {
      preference.removeEventListener('change', syncTheme)
      window.removeEventListener('storage', syncStorage)
      clearTimeout(changeTimer.current)
      document.documentElement.classList.remove('theme-changing')
    }
  }, [])
  function applyTheme(next: boolean) {
    const root = document.documentElement
    if (root.classList.contains('dark') === next) return
    clearTimeout(changeTimer.current)
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.add('theme-changing')
      changeTimer.current = window.setTimeout(() => root.classList.remove('theme-changing'), 780)
    }
    root.classList.toggle('dark', next)
    document
      .querySelector('meta[name="color-scheme"]')
      ?.setAttribute('content', next ? 'only dark' : 'only light')
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', next ? '#0e2623' : '#fcf9f0')
    setNight(next)
  }
  function change() {
    applyTheme(!night)
    try {
      localStorage.setItem('parkaid-theme', night ? 'light' : 'dark')
    } catch {}
  }
  const switchLabel = night ? 'Switch to light theme' : 'Switch to dark theme'
  return (
    <header className="site-head" ref={header}>
      <div className="wrap top">
        <Wordmark />
        <div className="head-actions">
          <button
            type="button"
            onClick={change}
            className="theme"
            aria-label={switchLabel}
            title={switchLabel}
          >
            <svg className="phase" width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">
              <defs>
                <mask id="phase-mask">
                  <rect width="28" height="28" fill="white" />
                  <circle className="shadow" cx="19" cy="8" r="8.7" fill="black" />
                </mask>
              </defs>
              <circle
                className="orb"
                cx="14"
                cy="14"
                r="10.3"
                fill="currentColor"
                mask="url(#phase-mask)"
              />
              <path
                className="rays"
                d="M14 1v3M14 24v3M1 14h3m20 0h3M4.8 4.8 7 7m14 14 2.2 2.2M4.8 23.2 7 21M21 7l2.2-2.2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path
                className="sparkle"
                d="M20 2Q20.8 6.3 24.5 7 20.8 7.7 20 12 19.2 7.7 15.5 7 19.2 6.3 20 2ZM25 10l.8 2.2L28 13l-2.2.8L25 16l-.8-2.2L22 13l2.2-.8Z"
                fill="currentColor"
              />
            </svg>
          </button>
          <a
            className="btn btn-solid call"
            href={info.phoneHref}
            aria-label={'Call Parkaid Pharmacy at ' + info.phoneDisplay}
          >
            <Phone size={18} aria-hidden="true" />
            <span>{info.phoneDisplay}</span>
            <b>Call</b>
          </a>
          <button
            className="menu"
            type="button"
            aria-label={menu ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menu}
            aria-controls="main-nav"
            ref={trigger}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="main-nav" className={menu ? 'links shown' : 'links'} aria-label="Main navigation">
          {navLinks.map(([label, to]) => (
            <Link
              to={to}
              key={to}
              aria-current={current === to ? 'location' : undefined}
              onClick={() => setMenu(false)}
            >
              {label}
            </Link>
          ))}
          <a className="mobile-phone" href={info.phoneHref}>
            <Phone size={18} />
            {info.phoneDisplay}
          </a>
        </nav>
      </div>
    </header>
  )
}
