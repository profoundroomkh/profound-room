'use client'

import Image from 'next/image'
import styles from './HomePromotion.module.css'

const LINE_URL = 'https://line.me/R/ti/p/@637fbbyh'

function openProfile(therapistId) {
  const trigger = document.getElementById(`${therapistId}-profile-trigger`)
  if (!trigger) return

  trigger.scrollIntoView({ behavior: 'smooth', block: 'center' })
  window.setTimeout(() => trigger.click(), 250)
}

const novemberTopTherapists = [
  {
    rank: '01',
    id: 'jeph',
    name: 'Jeph／哲夫',
    image: '/images/therapist-Jeph-cutout.webp',
    alt: '11 月接待數排名第一 Jeph／哲夫照片',
    kicker: '接待數排名',
    summary: '11 月接待數排名第一。點擊查看師傅資料與照片。',
  },
  {
    rank: '02',
    id: 'dylan',
    name: 'Dylan／迪倫',
    image: '/images/therapist-Dylan-1.JPG',
    alt: '11 月接待數排名第二 Dylan／迪倫照片',
    kicker: '接待數排名',
    summary: '11 月接待數排名第二。點擊查看師傅資料與照片。',
  },
  {
    rank: '03',
    id: 'owen',
    name: 'Owen／歐文',
    image: '/images/therapist-Owen-1.webp',
    alt: '11 月接待數排名第三 Owen／歐文照片',
    kicker: '接待數排名',
    summary: '11 月接待數排名第三。點擊查看師傅資料與照片。',
  },
]

export default function HomePromotion() {
  return (
    <section id="top-three" className={styles.section} aria-labelledby="top-three-title">
      <div className={styles.container}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}>NOVEMBER BOOKINGS · 2026.11</p>
          <h2 id="top-three-title">11 月接待數排名</h2>
          <p className={styles.lead}>
            依 11 月接待數排序呈現前三名。點擊師傅縮圖即可查看個人資料卡。
          </p>
        </header>

        <div className={styles.offerGrid}>
          {novemberTopTherapists.map((therapist) => (
            <button
              type="button"
              className={`${styles.offerCard} ${styles.clickableCard}`}
              key={therapist.name}
              onClick={() => openProfile(therapist.id)}
              aria-label={`查看 ${therapist.name} 的個人資料卡`}
            >
              <div className={styles.offerLabel}>
                <span>{therapist.rank}</span>
                <h3>{therapist.name}</h3>
              </div>
              <figure className={`${styles.offerPoster} ${therapist.id === 'jeph' ? styles.jephPoster : ''}`}>
                <Image
                  src={therapist.image}
                  alt={therapist.alt}
                  fill
                  priority={therapist.rank === '01'}
                  sizes="(max-width: 680px) 88vw, (max-width: 1000px) 31vw, 360px"
                />
              </figure>
              <p className={styles.offerSummary}>
                <strong>{therapist.kicker}</strong><br />
                {therapist.summary}
              </p>
            </button>
          ))}
        </div>

        <aside className={styles.policy} aria-label="排名與預約提醒">
          <div className={styles.policyCopy}>
            <p className={styles.kicker}>BOOKING NOTE</p>
            <h2>先看排名，再看班表</h2>
            <p>
              深寓接受預約需求，協助客人與合作師傅完成媒合及派單。排名只呈現 11 月紀錄，實際可預約時段以最新班表與客服確認為準。
            </p>
            <a href={LINE_URL} target="_blank" rel="noreferrer">
              LINE 詢問預約 <span aria-hidden="true">↗</span>
            </a>
          </div>
        </aside>

        <footer className={styles.footer}>
          <span>PROFOUND ROOM · 深寓</span>
          <a href="/#all-therapists">查看師傅與班表</a>
        </footer>
      </div>
    </section>
  )
}
