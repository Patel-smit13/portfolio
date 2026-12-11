import { GraduationCap } from 'lucide-react'
import { EDUCATION } from '../data/portfolio'
import Reveal from './Reveal'
import SpotlightCard from './SpotlightCard'

export default function Education() {
  return (
    <section id="education" className="border-b border-zinc-800/80 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            Academic Background
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Education
          </h2>
        </Reveal>

        <div className="mt-12 space-y-8">
          {EDUCATION.map((edu, idx) => (
            <Reveal key={`${edu.institution}-${edu.period}`} delay={idx * 80}>
              <SpotlightCard className="group rounded-xl border border-zinc-800/80 bg-zinc-900/25 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-500/35 hover:bg-zinc-900/45">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-4">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-sky-400/80" />
                      <p className="font-mono text-xs text-zinc-400">{edu.period}</p>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-zinc-200">{edu.institution}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="rounded border border-zinc-800 bg-zinc-900/70 px-2.5 py-1 font-mono text-xs text-zinc-300">
                        {edu.status}
                      </span>
                      <span className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-400">
                        {edu.score}
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-8 md:border-l md:border-zinc-800/80 md:pl-8">
                    <div className="flex items-start gap-2.5">
                      <GraduationCap className="mt-1 h-5 w-5 shrink-0 text-emerald-400/80" />
                      <h3 className="text-lg font-semibold tracking-tight text-zinc-100">
                        {edu.degree}
                      </h3>
                    </div>

                    <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                      {edu.highlights.map((item) => (
                        <li key={item} className="flex gap-2.5 leading-relaxed">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
