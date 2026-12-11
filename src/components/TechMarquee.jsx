const MARQUEE_ITEMS = [
  'JavaScript (ES6+)',
  'TypeScript',
  'React 19',
  'Next.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'PostgreSQL',
  'MySQL',
  'Python',
  'Java',
  'C / C++',
  'Tailwind CSS',
  'Docker',
  'REST APIs',
  'Git & GitHub',
]

export default function TechMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]

  return (
    <div
      aria-label="Core full-stack technologies"
      className="group relative overflow-hidden border-b border-zinc-800/80 bg-zinc-950/90 py-3.5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-zinc-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-zinc-950 to-transparent" />

      <div className="animate-marquee items-center gap-6 px-4">
        {repeated.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="inline-flex shrink-0 items-center gap-2.5 font-mono text-xs text-zinc-400 transition-colors hover:text-emerald-300"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/70" />
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
