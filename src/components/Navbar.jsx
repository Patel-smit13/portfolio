import { useEffect, useState } from 'react'
import { Command, Menu, X } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Stack', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ onOpenPalette }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight
      if (docHeight <= 0) {
        setScrollProgress(0)
        return
      }
      setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)))
    }

    updateScroll()
    window.addEventListener('scroll', updateScroll, { passive: true })
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md">
      <div
        aria-hidden="true"
        className="h-[2px] bg-gradient-to-r from-emerald-400 via-sky-400 to-emerald-400 transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
      />
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 text-sm font-medium tracking-tight text-zinc-100"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-800 bg-zinc-900 font-mono text-xs text-zinc-200 transition-all duration-300 group-hover:scale-105 group-hover:border-emerald-500/50 group-hover:text-emerald-300">
            {PROFILE.initials}
          </span>
          <span className="transition-colors group-hover:text-white">{PROFILE.name}</span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm text-zinc-400 transition-colors hover:text-zinc-100"
            >
              {link.label}
              <span className="absolute right-0 bottom-0 left-0 h-px scale-x-0 bg-gradient-to-r from-emerald-400 to-sky-400 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}

          <div className="flex items-center gap-2 pl-1">
            <button
              type="button"
              onClick={onOpenPalette}
              title="Open Quick Command Palette (Ctrl+K)"
              className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900/80 px-2.5 py-1.5 font-mono text-xs text-zinc-300 transition-all hover:border-emerald-500/40 hover:bg-zinc-800"
            >
              <Command className="h-3 w-3 text-emerald-400" />
              <span>K</span>
            </button>

            <a
              href="#contact"
              className="rounded-md bg-zinc-100 px-3.5 py-1.5 text-xs font-medium text-zinc-950 transition-all hover:-translate-y-0.5 hover:bg-emerald-300"
            >
              Hire Me
            </a>
          </div>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick command palette"
            className="inline-flex h-9 items-center gap-1 rounded-md border border-zinc-800 bg-zinc-900/80 px-2.5 font-mono text-xs text-zinc-300"
          >
            <Command className="h-3.5 w-3.5 text-emerald-400" />
            K
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-100"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="border-t border-zinc-800/80 bg-zinc-950 px-6 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-1 text-sm text-zinc-300 transition-colors hover:text-zinc-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
