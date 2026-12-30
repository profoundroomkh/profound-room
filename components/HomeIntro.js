'use client'

import Image from 'next/image'
import styles from './HomeIntro.module.css'

const LINE_URL = 'https://line.me/R/ti/p/@637fbbyh'

function openProfile(therapistId) {
  const trigger = document.getElementById(`${therapistId}-profile-trigger`)
  if (!trigger) return
  trigger.scrollIntoView({ behavior: 'smooth', block: 'center' })
  window.setTimeout(() => trigger.click(), 250)
}

const topThree = [
  { rank: '02', id: 'dylan', name: 'Dylan／迪倫', image: '/images/therapist-Dylan-1.JPG', alt: '11 月接待數排名第二 Dylan／迪倫照片' },
  { rank: '03', id: 'owen', name: 'Owen／歐文', image: '/images/therapist-Owen-1.webp', alt: '11 月接待數排名第三 Owen／歐文照片' },
  { rank: '04', id: 'hale', name: 'Hale／海爾', image: '/images/therapist-Hale-1.JPG', alt: '11 月接待數排名第四 Hale／海爾照片' },
]

export default function HomeIntro() {
  return (
    <section className={styles.section} aria-labelledby="home-intro-title">
      <div className={styles.container}>
        <p className={styles.eyebrow}>01 / PRIVATE SANCTUARY · ADULTS ONLY 18+</p>
        <h2 id="home-intro-title" className={styles.title}>
          在幽微靜謐中，<br />尋回最深處的放鬆。
        </h2>
        <p className={styles.english}>THE ART OF STILLNESS</p>
        <p className={styles.intro}>
          專為男士打造的預約制私人放鬆空間。
          <br />
          透過細緻體貼的指壓、天然精油油壓與深度機能保養，在安穩、隱私且沈浸式的侘寂光影中，卸下日常感官負重。
        </p>
        <div className={styles.actions}>
          <a className={styles.primary} href={LINE_URL} target="_blank" rel="noreferrer">
            RESERVE SESSION / 立即預約
          </a>
          <a className={styles.secondary} href="#pricing">
            VIEW TREATMENTS / 療程項目 →
          </a>
        </div>
        <p className={styles.info}>
          完全預約制 · BY APPOINTMENT ONLY
          <br />
          高雄市三民區 / 高雄車站周邊及到府服務
        </p>

        <div className={styles.columns}>
          <div className={styles.column}>
            <h3><span>01 /</span> 11 月接待數排名</h3>
            <p className={styles.columnNote}>依 11 月接待數排序 · 先看排名，再看班表 →</p>
            <div className={styles.rankGrid}>
              {topThree.map((t) => (
                <button
                  type="button"
                  key={t.id}
                  className={styles.rankCard}
                  onClick={() => openProfile(t.id)}
                  aria-label={`查看 ${t.name} 的個人資料卡`}
                >
                  <figure className={styles.rankPhoto}>
                    <Image src={t.image} alt={t.alt} fill sizes="(max-width: 680px) 30vw, 200px" />
                    <span className={styles.rankBadge}>{t.rank}</span>
                  </figure>
                  <span className={styles.rankName}>{t.name}</span>
                </button>
              ))}
            </div>
          </div>
          <a className={styles.column} href="#monthly-new-therapist-title">
            <h3><span>02 /</span> 新師上陣</h3>
            <p className={styles.columnNote}>NEW THIS MONTH · 先認識目前新師 →</p>
          </a>
          <a className={styles.column} href="#all-therapists">
            <h3><span>03 /</span> 找到適合你的放鬆節奏</h3>
            <p className={styles.columnNote}>THERAPISTS · 顯示 13 位師傅 →</p>
          </a>
        </div>
      </div>
    </section>
  )
}
