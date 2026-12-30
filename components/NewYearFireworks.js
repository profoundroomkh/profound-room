'use client'

import { useEffect, useRef } from 'react'
import styles from './NewYearFireworks.module.css'

// 跨年限定（12/31 上線、1/2 還原時整段移除本元件與 page.js 的引用即可）
// 深藍夜空 + 古金煙火，維持深寓深棕古金質感；canvas 動畫、不擋點擊。
const COLORS = ['#e8c98a', '#d4af6e', '#f2e1d0', '#c9a86a', '#e6b8a2', '#9fb8c8']

export default function NewYearFireworks() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let particles = []
    let rockets = []
    let lastLaunch = 0
    let running = true

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(rect.width * dpr)
      canvas.height = Math.round(rect.height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const burst = (x, y) => {
      const color = COLORS[Math.floor(Math.random() * COLORS.length)]
      const count = 46 + Math.floor(Math.random() * 30)
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.12
        const speed = 1.1 + Math.random() * 2.6
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.008 + Math.random() * 0.01,
          color: Math.random() < 0.75 ? color : COLORS[Math.floor(Math.random() * COLORS.length)],
          size: 1 + Math.random() * 1.8,
        })
      }
    }

    const launch = (w, h) => {
      rockets.push({
        x: w * (0.12 + Math.random() * 0.76),
        y: h,
        vy: -(h * 0.011 + Math.random() * 2),
        targetY: h * (0.16 + Math.random() * 0.42),
      })
    }

    const drawStatic = () => {
      const rect = canvas.getBoundingClientRect()
      ctx.clearRect(0, 0, rect.width, rect.height)
      burst(rect.width * 0.28, rect.height * 0.34)
      burst(rect.width * 0.74, rect.height * 0.26)
      particles.forEach((p) => {
        ctx.globalAlpha = 0.85
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x + p.vx * 22, p.y + p.vy * 22 + 12, p.size, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.globalAlpha = 1
      particles = []
    }

    if (reduced) {
      drawStatic()
      return () => window.removeEventListener('resize', resize)
    }

    const tick = (t) => {
      if (!running) return
      const rect = canvas.getBoundingClientRect()
      const { width: w, height: h } = rect
      ctx.clearRect(0, 0, w, h)
      if (t - lastLaunch > 620 + Math.random() * 500 && rockets.length < 3) {
        launch(w, h)
        lastLaunch = t
      }
      rockets = rockets.filter((r) => {
        r.y += r.vy
        ctx.globalAlpha = 0.9
        ctx.fillStyle = '#e8c98a'
        ctx.beginPath()
        ctx.arc(r.x, r.y, 1.8, 0, Math.PI * 2)
        ctx.fill()
        if (r.y <= r.targetY) { burst(r.x, r.y); return false }
        return true
      })
      particles = particles.filter((p) => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.028; p.vx *= 0.985; p.life -= p.decay
        if (p.life <= 0) return false
        ctx.globalAlpha = Math.max(p.life, 0)
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fill()
        return true
      })
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const observer = new IntersectionObserver(([entry]) => {
      const was = running
      running = entry.isIntersecting
      if (running && !was) raf = requestAnimationFrame(tick)
    })
    observer.observe(canvas)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section className={styles.banner} aria-label="2027 新年快樂">
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <div className={styles.copy}>
        <p className={styles.eyebrow}>HAPPY NEW YEAR · 2027</p>
        <h2 className={styles.title}>新年快樂</h2>
        <p className={styles.sub}>跨年夜，陪你好好放鬆迎新年</p>
      </div>
    </section>
  )
}
