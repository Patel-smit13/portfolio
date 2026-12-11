import { useEffect, useState } from 'react'
import { ArrowUpRight, FolderGit2, Layers, X } from 'lucide-react'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolio'
import Reveal from './Reveal'
import SpotlightCard from './SpotlightCard'

export default function Projects({ selectedProject, onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory)

  useEffect(() => {
    if (!selectedProject) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onSelectProject?.(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedProject, onSelectProject])

  return (
    <section id="projects" className="border-b border-zinc-800/80 py-24">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                Selected Work
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-50 sm:text-3xl">
                Projects &amp; Architecture
              </h2>
            </div>

            <div
              className="inline-flex flex-wrap gap-1 rounded-lg border border-zinc-800 bg-zinc-900/60 p-1"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = category === activeCategory
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                      isActive
                        ? 'bg-zinc-100 text-zinc-950 shadow-sm'
                        : 'text-zinc-400 hover:text-zinc-100'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 80}>
              <SpotlightCard
                as="article"
                className="group h-full rounded-xl border border-zinc-800/80 bg-zinc-900/30 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-zinc-900/60 hover:shadow-xl hover:shadow-emerald-950/20"
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs text-zinc-500">
                      <span>
                        {project.index} / {project.category}
                      </span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-4 text-xl font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-emerald-300">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-medium text-zinc-300">
                      {project.tagline}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {project.description}
                    </p>

                    <div className="mt-4 rounded-md border border-zinc-800/80 bg-zinc-950/60 px-3 py-2 font-mono text-xs text-emerald-400/90">
                      {project.impact}
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-zinc-800 bg-zinc-950 px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-zinc-800/80 pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectProject?.(project)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-300 transition-colors hover:text-emerald-300"
                      >
                        <Layers className="h-3.5 w-3.5 text-zinc-500" />
                        Case study
                      </button>

                      <div className="flex items-center gap-4">
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-zinc-400 transition-colors hover:text-zinc-100"
                        >
                          <FolderGit2 className="h-3.5 w-3.5" />
                          GitHub
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-zinc-200 transition-colors hover:text-white"
                          >
                            Live
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => onSelectProject?.(null)}
        >
          <div
            className="animate-modal-in w-full max-w-xl rounded-xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl shadow-emerald-950/20 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-zinc-500">
                  {selectedProject.index} · {selectedProject.category} · {selectedProject.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 text-2xl font-semibold tracking-tight text-zinc-50"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onSelectProject?.(null)}
                className="rounded-md border border-zinc-800 p-1.5 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {selectedProject.description}
            </p>

            <div className="mt-5 rounded-md border border-zinc-800 bg-zinc-900/50 px-3.5 py-2.5 font-mono text-xs text-emerald-400">
              Outcome: {selectedProject.impact}
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Engineering Highlights
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-zinc-300">
                {selectedProject.highlights.map((item) => (
                  <li key={item} className="flex gap-2.5 leading-relaxed">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {selectedProject.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-xs text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex items-center justify-end gap-3 border-t border-zinc-800 pt-5">
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 px-3.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:bg-zinc-900"
              >
                <FolderGit2 className="h-3.5 w-3.5" />
                Source Code
              </a>
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-zinc-100 px-3.5 py-2 text-xs font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
                >
                  Live Preview
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
