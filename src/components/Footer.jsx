import { ArrowUp } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

const CURRENT_YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/80 py-8">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 px-6 text-xs text-zinc-500 sm:flex-row">
        <p>
          © {CURRENT_YEAR} {PROFILE.name}. Built with React, Vite & Tailwind CSS.
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-zinc-100"
        >
          Back to top
          <ArrowUp className="h-3.5 w-3.5" />
        </a>
      </div>
    </footer>
  )
}
