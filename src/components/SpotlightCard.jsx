import { useRef, useState } from 'react'

export default function SpotlightCard({ children, className = '', as = 'div' }) {
  const Component = as
  const cardRef = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0, opacity: 0 })

  const handleMouseMove = (event) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    setPos({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      opacity: 1,
    })
  }

  const handleMouseLeave = () => {
    setPos((prev) => ({ ...prev, opacity: 0 }))
  }

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-xl transition-opacity duration-300"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, rgba(16, 185, 129, 0.12), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  )
}
