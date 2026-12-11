import { EXPERIENCE } from '../data/portfolio'
import Reveal from './Reveal'
import SpotlightCard from './SpotlightCard'

export default function Experience() {
  return (
    <section id="experience" className="border-b border-zinc-800/80 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
            Career
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
            Experience
          </h2>
        </Reveal>

        <div className="mt-12 space-y-8">
          {EXPERIENCE.map((item, idx) => (
            <Reveal key={`${item.company}-${item.period}`} delay={idx * 80}>
              <SpotlightCard className="group rounded-xl border border-zinc-800/80 bg-zinc-900/25 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-500/35 hover:bg-zinc-900/45">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-8">
                  <div className="md:col-span-4">
                    <div className="flex items-center gap-2">
                      <span className="animate-pulse-ring h-2 w-2 rounded-full bg-emerald-400" />
                      <p className="font-mono text-xs text-emerald-400/90">{item.period}</p>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-zinc-200">{item.company}</p>
                    <p className="text-xs text-zinc-500">{item.location}</p>
                  </div>

                  <div className="md:col-span-8 md:border-l md:border-zinc-800/80 md:pl-8">
                    <h3 className="text-lg font-semibold tracking-tight text-zinc-100">
                      {item.role}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2 text-sm text-zinc-300">
                      {item.achievements.map((achievement) => (
                        <li key={achievement} className="flex gap-2.5 leading-relaxed">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-600" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-zinc-800/90 bg-zinc-900/60 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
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
