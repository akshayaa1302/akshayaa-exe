import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Monitor, Menu, X } from 'lucide-react'
import { navigation } from '../data/navigation'

export default function PageLayout() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-cream text-forest">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[60] focus:bg-cream focus:p-3">
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b border-sage/50 bg-cream/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-5">
          <Link to="/" className="font-pixel text-xl" onClick={() => setMenuOpen(false)}>
            akshayaa.exe
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">
            {navigation.map((item) => (
              <NavLink key={item.path} to={item.path}
                className={({ isActive }) => `text-sm transition-colors ${isActive ? 'font-bold underline underline-offset-4' : 'hover:underline'}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <button type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen} aria-controls="mobile-navigation"
            className="rounded-md border border-sage p-2 lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
        <nav id="mobile-navigation" aria-label="Mobile navigation"
          className={`${menuOpen ? 'flex' : 'hidden'} flex-col gap-4 border-t border-sage/40 px-6 py-5 lg:hidden`}>
          {navigation.map((item) => (
            <NavLink key={item.path} to={item.path} onClick={() => setMenuOpen(false)}
              className={({ isActive }) => isActive ? 'font-bold underline' : ''}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main id="main-content" tabIndex={-1} className="mx-auto min-h-[75vh] max-w-7xl px-6 py-12">
        <Link to="/" className="mb-10 inline-flex items-center gap-2 font-pixel text-sm hover:underline">
          <Monitor size={17} aria-hidden="true" /> Return to Desktop
        </Link>
        {/* React Router inserts the current page here. */}
        <Outlet />
      </main>
      <footer className="border-t border-sage/50 px-6 py-8 text-center">
        <p className="font-handwritten text-2xl">Made with love, curiosity & a little nostalgia.</p>
        <p className="mt-3 text-xs">© {new Date().getFullYear()} Akshayaa</p>
      </footer>
    </div>
  )
}
