import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  Search,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react'
import { PROFILE, PROJECTS } from '../data/portfolio'

export default function CommandPalette({ open, onClose, onOpenProject }) {
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState(false)
  const inputRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20)
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  const actions = useMemo(() => {
    const sections = [
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Jump to Projects',
        hint: '#projects',
        icon: Layers,
        run: () => {
          document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
          onClose()
        },
      },
      {
        id: 'nav-experience',
        group: 'Navigation',
        label: 'Jump to Experience',
        hint: '#experience',
        icon: Terminal,
        run: () => {
          document.querySelector('#experience')?.scrollIntoView({ behavior: 'smooth' })
          onClose()
        },
      },
      {
        id: 'nav-education',
        group: 'Navigation',
        label: 'Jump to Education',
        hint: '#education',
        icon: GraduationCap,
        run: () => {
          document.querySelector('#education')?.scrollIntoView({ behavior: 'smooth' })
          onClose()
        },
      },
      {
        id: 'nav-skills',
        group: 'Navigation',
        label: 'Jump to Technical Stack',
        hint: '#skills',
        icon: Sparkles,
        run: () => {
          document.querySelector('#skills')?.scrollIntoView({ behavior: 'smooth' })
          onClose()
        },
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Jump to Contact',
        hint: '#contact',
        icon: Mail,
        run: () => {
          document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
          onClose()
        },
      },
    ]

    const projectItems = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: 'Projects',
      label: `Open Case Study: ${project.title}`,
      hint: project.category,
      icon: FolderGit2,
      run: () => {
        onOpenProject?.(project)
        onClose()
      },
    }))

    const quickActions = [
      {
        id: 'act-copy-email',
        group: 'Productivity Actions',
        label: copied ? `Copied ${PROFILE.email}` : `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        icon: copied ? Check : Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1800)
          } catch {
            onClose()
          }
        },
      },
      {
        id: 'act-gmail-compose',
        group: 'Productivity Actions',
        label: `Compose Email to ${PROFILE.name}`,
        hint: 'Gmail',
        icon: Mail,
        run: () => {
          window.open(
            `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`,
            '_blank',
            'noopener,noreferrer'
          )
          onClose()
        },
      },
      ...PROFILE.socials.map((social) => ({
        id: `social-${social.label}`,
        group: 'Links',
        label: `Open ${social.label}`,
        hint: social.handle,
        icon: ExternalLink,
        run: () => {
          window.open(social.href, '_blank', 'noopener,noreferrer')
          onClose()
        },
      })),
    ]

    return [...quickActions, ...projectItems, ...sections]
  }, [copied, onClose, onOpenProject])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    )
  }, [actions, query])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick Command Palette"
      onClick={onClose}
    >
      <div
        className="animate-modal-in w-full max-w-lg overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl shadow-emerald-950/20"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-zinc-800 px-4 py-3">
          <Search className="h-4 w-4 text-emerald-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, project, or section..."
            className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-zinc-800 p-1 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
            aria-label="Close command palette"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-xs text-zinc-500">
              No matching commands found.
            </p>
          ) : (
            <ul className="space-y-1">
              {filtered.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={item.run}
                      className="group flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-zinc-300 transition-colors hover:bg-zinc-900 hover:text-zinc-50"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-emerald-400" />
                        <span>{item.label}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500">
                        {item.hint}
                        <ArrowRight className="h-3 w-3 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-800/80 bg-zinc-900/40 px-4 py-2 font-mono text-[11px] text-zinc-500">
          <span>Quick Productivity Palette</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  )
}
