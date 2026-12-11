import { useState } from 'react'
import { Search, X } from 'lucide-react'
import { SKILL_GROUPS } from '../data/portfolio'
import Reveal from './Reveal'
import SpotlightCard from './SpotlightCard'

export default function Skills() {
  const [query, setQuery] = useState('')
  const normalizedQuery = query.trim().toLowerCase()

  return (
    <section id="skills" className="border-b border-zinc-800/80 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                Capabilities
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                Technical Stack
              </h2>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter skills (e.g. React, SQL)"
                aria-label="Filter technical skills"
                className="w-full rounded-md border border-zinc-800 bg-zinc-900/70 py-2 pr-8 pl-8 font-mono text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-zinc-600 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear skill filter"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 text-zinc-500 hover:text-zinc-200"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal key={group.title} delay={idx * 70}>
              <SpotlightCard className="group h-full rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/35 hover:bg-zinc-900/50">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-zinc-100 transition-colors group-hover:text-emerald-300">
                    {group.title}
                  </h3>
                  <span className="rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                    {group.items.length} skills
                  </span>
                </div>
                <p className="mt-1 text-sm text-zinc-400">{group.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((skill) => {
                    const matches =
                      !normalizedQuery ||
                      skill.toLowerCase().includes(normalizedQuery)
                    return (
                      <span
                        key={skill}
                        className={`rounded-md border px-2.5 py-1 font-mono text-xs transition-all duration-200 ${
                          normalizedQuery && matches
                            ? 'scale-105 border-emerald-500/60 bg-emerald-500/15 text-emerald-300'
                            : matches
                              ? 'border-zinc-800 bg-zinc-950 text-zinc-300 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-200'
                              : 'border-zinc-900 bg-zinc-950/40 text-zinc-600 opacity-45'
                        }`}
                      >
                        {skill}
                      </span>
                    )
                  })}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
