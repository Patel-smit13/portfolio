import { useEffect, useRef } from 'react'

/**
 * 60fps ambient HTML5 canvas motion backdrop:
 * - Layered glowing aurora waves
 * - Interactive particle constellation with traveling data pulses
 */
export default function MotionBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let animationId = 0
    let width = 0
    let height = 0
    const mouse = { x: -9999, y: -9999 }

    const particles = Array.from({ length: 68 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00048,
      vy: (Math.random() - 0.5) * 0.00048,
      radius: Math.random() * 1.8 + 0.9,
      phase: Math.random() * Math.PI * 2,
      hue: Math.random() > 0.38 ? '16, 185, 129' : '56, 189, 248',
    }))

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = parent.clientWidth
      height = parent.clientHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const handleMouseMove = (event) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = event.clientX - rect.left
      mouse.y = event.clientY - rect.top
    }

    const handleMouseLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)

    let t = 0
    const render = () => {
      t += 0.012
      ctx.clearRect(0, 0, width, height)

      // Subtle mouse spotlight wash on the canvas
      if (mouse.x > 0 && mouse.y > 0) {
        const grad = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          240
        )
        grad.addColorStop(0, 'rgba(16, 185, 129, 0.11)')
        grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.04)')
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)')
        ctx.fillStyle = grad
        ctx.fillRect(0, 0, width, height)
      }

      // Layered flowing wave ribbons
      const waves = [
        { yBase: 0.34, amp: 38, freq: 0.0042, speed: 1.0, color: 'rgba(16, 185, 129, 0.14)' },
        { yBase: 0.52, amp: 44, freq: 0.0036, speed: 1.35, color: 'rgba(56, 189, 248, 0.11)' },
        { yBase: 0.68, amp: 28, freq: 0.0052, speed: 0.85, color: 'rgba(161, 161, 170, 0.07)' },
      ]

      for (let w = 0; w < waves.length; w += 1) {
        const wave = waves[w]
        ctx.beginPath()
        ctx.strokeStyle = wave.color
        ctx.lineWidth = 1.4
        for (let x = 0; x <= width; x += 20) {
          const yOffset =
            height * wave.yBase +
            Math.sin(x * wave.freq + t * wave.speed + w * 1.8) * wave.amp +
            Math.cos(x * 0.0022 - t * 0.75) * 18
          if (x === 0) ctx.moveTo(x, yOffset)
          else ctx.lineTo(x, yOffset)
        }
        ctx.stroke()
      }

      // Constellation nodes & animated data pulses
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > 1) p.vx *= -1
        if (p.y < 0 || p.y > 1) p.vy *= -1

        const px = p.x * width
        const py = p.y * height

        const dxMouse = px - mouse.x
        const dyMouse = py - mouse.y
        const distMouse = Math.hypot(dxMouse, dyMouse)
        if (distMouse < 160 && distMouse > 1) {
          p.x += (dxMouse / distMouse) * 0.0007
          p.y += (dyMouse / distMouse) * 0.0007
        }

        const pulseRadius = p.radius + Math.sin(t * 2 + p.phase) * 0.45
        ctx.beginPath()
        ctx.arc(px, py, Math.max(0.6, pulseRadius), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.hue}, 0.72)`
        ctx.fill()

        for (let j = i + 1; j < particles.length; j += 1) {
          const p2 = particles[j]
          const qx = p2.x * width
          const qy = p2.y * height
          const dist = Math.hypot(px - qx, py - qy)
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.22
            ctx.beginPath()
            ctx.moveTo(px, py)
            ctx.lineTo(qx, qy)
            ctx.strokeStyle = `rgba(161, 161, 170, ${alpha})`
            ctx.lineWidth = 0.85
            ctx.stroke()

            // Traveling signal packet along select close links
            if ((i + j) % 9 === 0 && dist < 115) {
              const progress = (t * 0.45 + (i * 0.13)) % 1
              const sx = px + (qx - px) * progress
              const sy = py + (qy - py) * progress
              ctx.beginPath()
              ctx.arc(sx, sy, 1.5, 0, Math.PI * 2)
              ctx.fillStyle = `rgba(${p.hue}, 0.9)`
              ctx.fill()
            }
          }
        }
      }

      animationId = window.requestAnimationFrame(render)
    }

    animationId = window.requestAnimationFrame(render)

    return () => {
      window.cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
