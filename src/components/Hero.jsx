import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Check,
  Command,
  Copy,
  MapPin,
  RotateCcw,
  Terminal,
  Timer,
} from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import MotionBackground from './MotionBackground'

const TYPED_ROLES = [
  'Full-Stack Web Developer',
  'React & Node.js Builder',
  'Computer Engineering ’27',
  'AI & Security Explorer',
]

const TERMINAL_TABS = [
  { id: 'profile', label: 'profile.ts' },
  { id: 'focus', label: 'focus.log' },
  { id: 'sprint', label: 'sprint.timer' },
]

const SPRINT_SECONDS = 25 * 60

export default function Hero({ onOpenPalette }) {
  const [copied, setCopied] = useState(false)
  const [activeTab, setActiveTab] = useState('profile')

  // Live typing role switcher
  const [roleIndex, setRoleIndex] = useState(0)
  const [charCount, setCharCount] = useState(TYPED_ROLES[0].length)
  const [isDeleting, setIsDeleting] = useState(false)

  // Interactive 25-min Focus Sprint timer in workspace widget
  const [secondsLeft, setSecondsLeft] = useState(SPRINT_SECONDS)
  const [timerRunning, setTimerRunning] = useState(false)

  useEffect(() => {
    const currentRole = TYPED_ROLES[roleIndex]
    let timeoutId = 0

    if (!isDeleting && charCount < currentRole.length) {
      timeoutId = window.setTimeout(() => setCharCount((c) => c + 1), 55)
    } else if (!isDeleting && charCount === currentRole.length) {
      timeoutId = window.setTimeout(() => setIsDeleting(true), 1700)
    } else if (isDeleting && charCount > 0) {
      timeoutId = window.setTimeout(() => setCharCount((c) => c - 1), 32)
    } else {
      timeoutId = window.setTimeout(() => {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % TYPED_ROLES.length)
      }, 220)
    }

    return () => window.clearTimeout(timeoutId)
  }, [charCount, isDeleting, roleIndex])

  useEffect(() => {
    if (!timerRunning) return
    const intervalId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(intervalId)
  }, [timerRunning])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0')
  const seconds = String(secondsLeft % 60).padStart(2, '0')
  const sprintProgress = ((SPRINT_SECONDS - secondsLeft) / SPRINT_SECONDS) * 100

  return (
    <section id="top" className="relative overflow-hidden border-b border-zinc-800/80">
      <MotionBackground />
      <div className="bg-grid-subtle pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_35%,transparent_82%)]" />
      <div className="animate-aurora pointer-events-none absolute -top-28 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-500/20 via-sky-500/15 to-emerald-500/20 blur-3xl" />
      <div className="animate-float-slow pointer-events-none absolute bottom-10 -left-24 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="animate-float-reverse pointer-events-none absolute top-24 -right-24 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-zinc-900/90 px-3 py-1 text-xs text-zinc-200 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {PROFILE.availability}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-zinc-500" />
                {PROFILE.location}
              </span>
            </div>

            <div className="mt-6 inline-flex items-center gap-2 rounded-md border border-zinc-800/80 bg-zinc-900/60 px-3 py-1.5 font-mono text-xs text-emerald-300 backdrop-blur-sm">
              <span className="text-zinc-500">&gt;</span>
              <span>{TYPED_ROLES[roleIndex].slice(0, charCount)}</span>
              <span className="animate-caret inline-block h-3.5 w-1.5 bg-emerald-400" />
            </div>

            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl lg:leading-[1.08]">
              Building clean, responsive, and{' '}
              <span className="animate-text-shimmer bg-gradient-to-r from-zinc-50 via-emerald-300 to-sky-300 bg-clip-text text-transparent">
                reliable full-stack
              </span>{' '}
              web apps.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {PROFILE.bio}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-md bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-all hover:-translate-y-0.5 hover:bg-emerald-300"
              >
                <span>View Selected Work</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-zinc-800 bg-zinc-900/80 px-4 py-2.5 text-sm font-medium text-zinc-200 backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-zinc-600 hover:bg-zinc-900"
              >
                Get in Touch
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-md border border-zinc-800/80 bg-zinc-950/70 px-3.5 py-2.5 font-mono text-xs text-zinc-400 backdrop-blur-sm transition-colors hover:border-emerald-500/40 hover:text-zinc-200"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    Copied {PROFILE.email}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {PROFILE.email}
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="animate-float-slow overflow-hidden rounded-xl border border-zinc-800/90 bg-zinc-950/90 shadow-2xl shadow-emerald-950/30 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-zinc-800/80 bg-zinc-900/70 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-[11px] text-zinc-400">
                  smit@workspace ~ %
                </span>
                <Terminal className="h-3.5 w-3.5 text-emerald-400/80" />
              </div>

              <div className="flex border-b border-zinc-800/80 bg-zinc-900/30 px-2 pt-2">
                {TERMINAL_TABS.map((tab) => {
                  const isActive = tab.id === activeTab
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-t-md px-3 py-1.5 font-mono text-[11px] transition-colors ${
                        isActive
                          ? 'border-t border-x border-zinc-800 bg-zinc-950 text-emerald-300'
                          : 'text-zinc-500 hover:text-zinc-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              <div className="min-h-[250px] p-4 font-mono text-xs leading-relaxed">
                {activeTab === 'profile' && (
                  <pre className="overflow-x-auto text-zinc-300">
                    <code>
                      <span className="text-sky-400">const</span>{' '}
                      <span className="text-zinc-100">developer</span> = {'{\n'}
                      {'  '}name: <span className="text-emerald-300">&apos;Smit Patel&apos;</span>,{'\n'}
                      {'  '}role: <span className="text-emerald-300">&apos;Full-Stack Developer&apos;</span>,{'\n'}
                      {'  '}college: <span className="text-emerald-300">&apos;LDRP-ITR, Kadi Univ&apos;</span>,{'\n'}
                      {'  '}semester: <span className="text-amber-300">&apos;7th Sem (2023-2027)&apos;</span>,{'\n'}
                      {'  '}cpi: <span className="text-sky-300">7.70</span>,{'\n'}
                      {'  '}internship: <span className="text-emerald-300">&apos;Oasis (Remote)&apos;</span>,{'\n'}
                      {'  '}shipping: <span className="text-emerald-400">true</span>,{'\n'}
                      {'}'}
                      <span className="animate-caret ml-1 inline-block h-3.5 w-1.5 bg-emerald-400 align-middle" />
                    </code>
                  </pre>
                )}

                {activeTab === 'focus' && (
                  <div className="space-y-3 text-zinc-300">
                    <div className="flex items-center justify-between text-[11px] text-zinc-500">
                      <span>ACTIVE ENGINEERING LOG</span>
                      <span className="text-emerald-400">● LIVE</span>
                    </div>
                    <div className="space-y-2.5">
                      <div className="flex items-start gap-2 rounded-md border border-zinc-800/80 bg-zinc-900/40 p-2.5 transition-colors hover:border-emerald-500/30">
                        <span className="text-emerald-400">[✓]</span>
                        <span>Remote Web Dev Internship @ Oasis</span>
                      </div>
                      <div className="flex items-start gap-2 rounded-md border border-zinc-800/80 bg-zinc-900/40 p-2.5 transition-colors hover:border-emerald-500/30">
                        <span className="text-emerald-400">[✓]</span>
                        <span>Built AI Mock Interview &amp; Password Vault</span>
                      </div>
                      <div className="flex items-start gap-2 rounded-md border border-zinc-800/80 bg-zinc-900/40 p-2.5 transition-colors hover:border-sky-500/30">
                        <span className="text-sky-400">[→]</span>
                        <span>Refining Splite Mate &amp; System Design</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'sprint' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-[11px] text-zinc-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Timer className="h-3.5 w-3.5 text-emerald-400" />
                        DEEP WORK SPRINT
                      </span>
                      <span className={timerRunning ? 'text-emerald-400' : 'text-zinc-500'}>
                        {timerRunning ? 'RUNNING' : 'READY'}
                      </span>
                    </div>

                    <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-4 text-center">
                      <div className="text-3xl font-semibold tracking-wider text-zinc-50">
                        {minutes}:{seconds}
                      </div>
                      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-all duration-500"
                          style={{ width: `${sprintProgress}%` }}
                        />
                      </div>
                      <div className="mt-4 flex items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={() => setTimerRunning((r) => !r)}
                          className="rounded-md bg-zinc-100 px-3 py-1.5 text-[11px] font-medium text-zinc-950 transition-colors hover:bg-emerald-300"
                        >
                          {timerRunning ? 'Pause Sprint' : 'Start Focus'}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setTimerRunning(false)
                            setSecondsLeft(SPRINT_SECONDS)
                          }}
                          aria-label="Reset sprint timer"
                          className="inline-flex items-center gap-1 rounded-md border border-zinc-800 px-2.5 py-1.5 text-[11px] text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                        >
                          <RotateCcw className="h-3 w-3" />
                          Reset
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={onOpenPalette}
                      className="flex w-full items-center justify-between rounded-md border border-zinc-800 bg-zinc-900/60 px-3 py-2 text-left text-zinc-200 transition-colors hover:border-emerald-500/40 hover:bg-zinc-900"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Command className="h-3.5 w-3.5 text-emerald-400" />
                        Quick Command Launcher
                      </span>
                      <span className="text-[10px] text-zinc-500">Ctrl + K</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 border-t border-zinc-800/80 pt-8 sm:grid-cols-3">
          {PROFILE.highlights.map((item) => (
            <div
              key={item.label}
              className="group flex items-baseline justify-between rounded-lg border border-zinc-800/60 bg-zinc-900/25 px-4 py-3 transition-all hover:-translate-y-0.5 hover:border-emerald-500/30 sm:block"
            >
              <div className="font-mono text-2xl font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-emerald-300">
                {item.value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-zinc-500">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-zinc-500">
          <div className="inline-flex items-center gap-2">
            <Terminal className="h-3.5 w-3.5 text-emerald-500/70" />
            <span>{PROFILE.role} · React · Node.js · JavaScript · SQL</span>
          </div>
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-1.5 text-zinc-400 transition-colors hover:text-emerald-300"
          >
            <span>Press</span>
            <kbd className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 text-[10px] text-zinc-300">
              Ctrl + K
            </kbd>
            <span>for quick jump</span>
          </button>
        </div>
      </div>
    </section>
  )
}
