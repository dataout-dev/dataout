import { useEffect, useRef, useState } from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { supabase } from '../supabaseClient'
import { availablePlaygrounds } from '../data/playgrounds'
import { availableExerciseSubjects } from '../data/exerciseSubjects'
import { heroStyle } from '../data/pathColors'
import { Menu, X } from './icons'

const learnItems = [
  { label: 'SQL', to: '/learn/sql' },
  { label: 'Python', to: '/learn/python' },
]

// Routes that carry the bold-blue hero redesign -- the nav overlays transparently
// on top of the hero here instead of sitting in its own cream bar.
const HERO_ROUTES = new Set([
  '/',
  '/learn',
  '/playground',
  '/exercise',
  '/subscribe',
  '/learn/sql',
  '/learn/python',
  '/learn/git',
  '/learn/stats',
  '/learn/eda',
  '/learn/ml',
  '/learn/llm',
  '/about',
  '/contact',
  '/profile',
  '/settings',
])
const playgroundItems = availablePlaygrounds.map((p) => ({ label: p.name, to: p.path }))
const exerciseItems = availableExerciseSubjects.map((s) => ({ label: s.name, to: s.path }))

function MobileMenu({ session, onNavigate }) {
  const row = 'block rounded-lg px-3 py-2.5 text-sm text-body-text hover:bg-heading/5 hover:text-heading transition-colors'
  const subRow = 'block rounded-lg py-2 pl-8 pr-3 text-sm text-caption hover:bg-heading/5 hover:text-heading transition-colors'

  return (
    <div id="mobile-menu" className="md:hidden absolute inset-x-0 top-full z-40 border-b border-heading/10 bg-cream shadow-sm">
      <div className="flex flex-col gap-0.5 px-4 py-3">
        <Link to="/" className={row} onClick={onNavigate}>Home</Link>
        <Link to="/learn" className={row} onClick={onNavigate}>Learn</Link>
        {learnItems.map((item) => (
          <Link key={item.to} to={item.to} className={subRow} onClick={onNavigate}>{item.label}</Link>
        ))}
        <Link to="/playground" className={row} onClick={onNavigate}>Playground</Link>
        {playgroundItems.map((item) => (
          <Link key={item.to} to={item.to} className={subRow} onClick={onNavigate}>{item.label}</Link>
        ))}
        <Link to="/exercise" className={row} onClick={onNavigate}>Exercise</Link>
        {exerciseItems.map((item) => (
          <Link key={item.to} to={item.to} className={subRow} onClick={onNavigate}>{item.label}</Link>
        ))}
        <Link to="/settings" className={row} onClick={onNavigate}>Settings</Link>

        <div className="my-2 h-px bg-heading/10" />

        {session ? (
          <>
            <Link to="/subscribe" className={row} onClick={onNavigate}>Subscribe</Link>
            <Link to="/profile" className={row} onClick={onNavigate}>Profile</Link>
            <button
              onClick={() => {
                onNavigate()
                supabase.auth.signOut()
              }}
              className="mt-1 rounded-lg border border-heading/15 px-3 py-2.5 text-left text-sm font-medium text-heading hover:bg-heading/5 transition-colors"
            >
              Sign out
            </button>
          </>
        ) : (
          <div className="grid grid-cols-2 gap-3 pt-1">
            <Link
              to="/login"
              onClick={onNavigate}
              className="rounded-lg border border-heading/15 px-4 py-2.5 text-center text-sm font-medium text-heading hover:bg-heading/5 transition-colors"
            >
              Log in
            </Link>
            <Link
              to="/signup"
              onClick={onNavigate}
              className="rounded-lg bg-heading px-4 py-2.5 text-center text-sm font-semibold text-cream hover:bg-heading/90 transition-colors"
            >
              Sign up
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

function Layout() {
  const { session } = useAuth()
  const { pathname } = useLocation()
  const [openOn, setOpenOn] = useState(null)
  const [scrolled, setScrolled] = useState(false)
  const [navHeight, setNavHeight] = useState(0)
  const navRef = useRef(null)
  const menuOpen = openOn === pathname
  const onHero = HERO_ROUTES.has(pathname)
  const pathSubjectId = pathname.startsWith('/learn/') ? pathname.slice('/learn/'.length) : null
  const navHeroStyle = onHero ? heroStyle(pathSubjectId) : undefined
  const solidHero = onHero && scrolled
  const navLinkClass = onHero
    ? 'text-white/75 text-sm hover:text-white transition-colors'
    : 'text-body-text text-sm hover:text-heading transition-colors'

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenOn(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const el = navRef.current
    if (!el) return
    const update = () => setNavHeight(el.offsetHeight)
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-cream">
      <nav
        ref={navRef}
        style={navHeroStyle}
        className={`fixed inset-x-0 top-0 z-30 flex items-center justify-between px-4 py-4 sm:px-8 border-b transition-colors ${
          onHero ? `border-white/10 ${solidHero ? 'bg-hero' : ''}` : 'bg-cream border-heading/10'
        }`}
      >
        <Link to="/" className="flex items-center gap-2.5">
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold font-display ${
              onHero ? 'bg-white text-hero' : 'bg-heading text-cream'
            }`}
          >
            do
          </span>
          <span className={`font-display font-semibold text-lg ${onHero ? 'text-white' : 'text-heading'}`}>DataOut</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className={navLinkClass}>Home</Link>
          <Link to="/learn" className={navLinkClass}>Learn</Link>
          <Link to="/playground" className={navLinkClass}>Playground</Link>
          <Link to="/exercise" className={navLinkClass}>Exercise</Link>
        </div>

        <button
          type="button"
          onClick={() => setOpenOn(menuOpen ? null : pathname)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className={`md:hidden flex h-9 w-9 items-center justify-center rounded-lg transition-colors ${
            onHero ? 'text-white hover:bg-white/10' : 'text-heading hover:bg-heading/5'
          }`}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <div className="hidden md:flex items-center gap-4">
          <Link to="/settings" className={navLinkClass}>Settings</Link>
          {session ? (
            <>
              <Link to="/subscribe" className={navLinkClass}>Subscribe</Link>
              <Link to="/profile" className={navLinkClass}>Profile</Link>
              <button
                onClick={() => supabase.auth.signOut()}
                className={`text-sm font-medium px-4 py-2 border rounded-lg transition-colors ${
                  onHero
                    ? 'text-white border-white/25 hover:bg-white/10'
                    : 'text-heading border-heading/15 hover:bg-heading/5'
                }`}
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={navLinkClass}>Log in</Link>
              <Link
                to="/signup"
                className={`text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors ${
                  onHero ? 'bg-white text-hero hover:bg-white/90' : 'bg-heading text-cream hover:bg-heading/90'
                }`}
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        {menuOpen && <MobileMenu session={session} onNavigate={() => setOpenOn(null)} />}
      </nav>
      {!onHero && <div style={{ height: navHeight }} aria-hidden="true" />}
      <Outlet />

      <footer className="border-t border-heading/10">
        <div className="max-w-6xl mx-auto px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-heading text-cream text-[10px] font-semibold font-display">do</span>
            <span className="font-display font-semibold text-heading">DataOut</span>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/about" className="text-sm text-body-text hover:text-heading transition-colors">About</Link>
            <Link to="/contact" className="text-sm text-body-text hover:text-heading transition-colors">Contact</Link>
            <p className="text-xs text-caption">© 2026 DataOut. Built for the curious.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
