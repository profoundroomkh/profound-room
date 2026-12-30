'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './NewYearFireworks.module.css'

// 跨年限定（1/1 換新年版、1/7 還原時移除本元件與 page.js 的引用即可）
// 深藍夜空 + 多朵古金煙火綻放環繞文字，照預覽圖排版；canvas 動畫、不擋點擊。
const BURSTS = [
  { x: 0.2, y: 0.27, r: 0.17, color: '#e8c98a' },
  { x: 0.5, y: 0.24, r: 0.12, color: '#e6b8a2' },
  { x: 0.8, y: 0.23, r: 0.18, color: '#d4af6e' },
  { x: 0.09, y: 0.5, r: 0.11, color: '#9fb8c8' },
  { x: 0.92, y: 0.48, r: 0.12, color: '#f2e1d0' },
]
const COLORS = ['#e8c98a', '#d4af6e', '#f2e1d0', '#c9a86a', '#e6b8a2', '#9fb8c8']

const TARGET = Date.parse('2027-01-01T00:00:00+08:00') // Asia/Taipei 跨年時刻

function remaining() {
  const diff = TARGET - Date.now()
  if (diff <= 0) return null
  const s = Math.floor(diff / 1000)
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  }
}

export default function NewYearFireworks() {
  const canvasRef = useRef(null)
  const [countdown, setCountdown] = useState(null)

  useEffect(() => {
    setCountdown(remaining())
    const timer = setInterval(() => setCountdown(remaining()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let particles = []
    let flashes = []
    let stars = []
    let lastBurst = 0
    let running = true
    let started = false

    const size = () => {
      const rect = canvas.getBoundingClientRect()
      return { w: rect.width, h: rect.height }
    }

    const makeStars = () => {
      const { w, h } = size()
      stars = Array.from({ length: 90 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * 1.3,
        a: 0.25 + Math.random() * 0.65,
      }))
    }

    const resize = () => {
      const { w, h } = size()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      makeStars()
    }
    resize()
    window.addEventListener('resize', resize)

    // 一朵煙火：放射線條 + 圓點頭，半徑照預覽圖（約寬度的 1/6）
    const burst = (cx, cy, radius, color, age = 0) => {
      const count = 64
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.08
        const dist = radius * (0.55 + Math.random() * 0.45)
        particles.push({
          cx, cy, angle, dist,
          age,
          life: 150 + Math.random() * 50,
          color: Math.random() < 0.82 ? color : COLORS[Math.floor(Math.random() * COLORS.length)],
          size: 1.1 + Math.random() * 1.5,
        })
      }
      flashes.push({ x: cx, y: cy, age, color })
    }

    const seed = () => {
      const { w, h } = size()
      BURSTS.forEach((b, i) => burst(w * b.x, h * b.y, w * b.r, b.color, 26 + i * 7))
    }

    const draw = () => {
      const { w, h } = size()
      ctx.clearRect(0, 0, w, h)
      stars.forEach((s) => {
        ctx.globalAlpha = s.a
        ctx.fillStyle = '#e8dcc8'
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()
      })
      flashes = flashes.filter((f) => {
        f.age += 1
        if (f.age > 70) return false
        ctx.globalAlpha = Math.max(0, 0.95 - f.age / 70)
        ctx.fillStyle = '#fff6e0'
        ctx.beginPath()
        ctx.arc(f.x, f.y, 3.2, 0, Math.PI * 2)
        ctx.fill()
        return true
      })
      particles = particles.filter((p) => {
        p.age += 1
        if (p.age > p.life) return false
        const t = p.age / p.life
        const ease = 1 - (1 - Math.min(p.age / 46, 1)) ** 3
        const d = p.dist * ease
        const drop = t * t * 26
        const x = p.cx + Math.cos(p.angle) * d
        const y = p.cy + Math.sin(p.angle) * d + drop
        const tail = Math.max(0, d - 15 * (1 - t * 0.55))
        const tx = p.cx + Math.cos(p.angle) * tail
        const ty = p.cy + Math.sin(p.angle) * tail + drop * 0.92
        const alpha = p.age < 8 ? p.age / 8 : Math.max(0, 1 - (t - 0.35) / 0.65)
        ctx.globalAlpha = alpha * 0.9
        ctx.strokeStyle = p.color
        ctx.lineWidth = 1.15
        ctx.beginPath()
        ctx.moveTo(tx, ty)
        ctx.lineTo(x, y)
        ctx.stroke()
        ctx.globalAlpha = alpha
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(x, y, p.size, 0, Math.PI * 2)
        ctx.fill()
        return true
      })
      ctx.globalAlpha = 1
    }

    if (reduced) {
      seed()
      for (let i = 0; i < 34; i += 1) draw()
      return () => window.removeEventListener('resize', resize)
    }

    const tick = (t) => {
      if (!running) return
      if (!started) { seed(); started = true; lastBurst = t }
      // 持續在上半與兩側補新煙火，畫面隨時多朵綻放
      if (t - lastBurst > 780) {
        const { w, h } = size()
        const zone = BURSTS[Math.floor(Math.random() * BURSTS.length)]
        burst(
          w * Math.min(0.95, Math.max(0.05, zone.x + (Math.random() - 0.5) * 0.16)),
          h * Math.min(0.56, Math.max(0.14, zone.y + (Math.random() - 0.5) * 0.14)),
          w * (0.1 + Math.random() * 0.08),
          COLORS[Math.floor(Math.random() * COLORS.length)],
        )
        lastBurst = t
      }
      draw()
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
        {countdown && (
          <div className={styles.countdown} role="timer" aria-label="距離 2027 跨年倒數">
            <p className={styles.countdownLabel}>距離 2027 還有</p>
            <div className={styles.countdownUnits}>
              {[
                [countdown.days, '天'],
                [countdown.hours, '時'],
                [countdown.minutes, '分'],
                [countdown.seconds, '秒'],
              ].map(([value, unit]) => (
                <span key={unit} className={styles.countdownUnit}>
                  <strong>{String(value).padStart(2, '0')}</strong>
                  <small>{unit}</small>
                </span>
              ))}
            </div>
          </div>
        )}
        <div className={styles.divider} aria-hidden="true"><span /></div>
      </div>
    </section>
  )
}
