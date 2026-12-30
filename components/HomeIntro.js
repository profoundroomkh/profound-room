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

const newTherapists = [
  { badge: 'NEW', id: 'manson', name: 'Manson／曼森', image: '/images/therapist-Manson-3.webp', alt: '新師 Manson／曼森照片' },
  { badge: 'NEW', id: 'lucian', name: 'Lucian／路西恩', image: '/images/therapist-Lucian-1.JPG', pos: 'center 88%', alt: '新師 Lucian／路西恩照片' },
  { badge: 'NEW', id: 'hale', name: 'Hale／海爾', image: '/images/therapist-Hale-1.JPG', alt: '新師 Hale／海爾照片' },
]

const featuredTherapists = [
  { id: 'milo', name: 'Milo／米洛', image: '/images/therapist-Milo-2.JPG', alt: 'Milo／米洛師傅照片' },
  { id: 'odin', name: 'Odin／奧丁', image: '/images/therapist-Odin-20261228-1.jpg', alt: 'Odin／奧丁師傅照片' },
  { id: 'kai', name: 'Kai／凱', image: '/images/therapist-Kai-1.JPG', alt: 'Kai／凱師傅照片' },
]

function PhotoGrid({ items }) {
  return (
    <div className={styles.rankGrid}>
      {items.map((t) => (
        <button
          type="button"
          key={t.id}
          className={styles.rankCard}
          onClick={() => openProfile(t.id)}
          aria-label={`查看 ${t.name} 的個人資料卡`}
        >
          <figure className={styles.rankPhoto}>
            <Image src={t.image} alt={t.alt} fill sizes="(max-width: 680px) 30vw, 200px" style={t.pos ? { objectPosition: t.pos } : undefined} />
            {t.badge && <span className={styles.rankBadge}>{t.badge}</span>}
          </figure>
          <span className={styles.rankName}>{t.name}</span>
        </button>
      ))}
    </div>
  )
}

const topThree = [
  { rank: '01', id: 'owen', name: 'Owen／歐文', image: '/images/therapist-Owen-1.webp', alt: '12 月接待數排名第一 Owen／歐文照片' },
  { rank: '02', id: 'dylan', name: 'Dylan／迪倫', image: '/images/therapist-Dylan-1.JPG', alt: '12 月接待數排名第二 Dylan／迪倫照片' },
  { rank: '03', id: 'hale', name: 'Hale／海爾', image: '/images/therapist-Hale-1.JPG', alt: '12 月接待數排名第三 Hale／海爾照片' },
]

export default function HomeIntro() {
  return (
    <section className={styles.section} aria-labelledby="home-intro-title">
      <div className={styles.container}>
        <p className={styles.eyebrow}>01 / 高雄 GAY SPA · PRIVATE SANCTUARY · ADULTS ONLY 18+</p>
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
            <h3><span>01 /</span> 12 月接待數排名</h3>
            <p className={styles.columnNote}>依 12 月接待數排序 · 先看排名，再看班表 →</p>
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
          <div className={styles.column}>
            <h3><span>02 /</span> 新師上陣</h3>
            <p className={styles.columnNote}><a className={styles.columnLink} href="#monthly-new-therapist-title">NEW THIS MONTH · 先認識目前新師 →</a></p>
            <PhotoGrid items={newTherapists} />
          </div>
          <div className={styles.column}>
            <h3><span>03 /</span> 找到適合你的放鬆節奏</h3>
            <p className={styles.columnNote}><a className={styles.columnLink} href="#all-therapists">THERAPISTS · 顯示 13 位師傅 →</a></p>
            <PhotoGrid items={featuredTherapists} />
          </div>
        </div>
      </div>
    </section>
  )
}
