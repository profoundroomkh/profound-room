'use client'

import Image from 'next/image'
import styles from './HomePromotion.module.css'

const LINE_URL = 'https://line.me/R/ti/p/@637fbbyh'

const novemberTopTherapists = [
  {
    rank: '01',
    name: 'Dylan／迪倫',
    image: '/images/therapist-Dylan-1.JPG',
    alt: '11 月排名第一師傅 Dylan／迪倫照片',
    kicker: 'NOVEMBER NO.1',
    summary: '陽光親切・自然互動。預約前請先確認最新班表。',
  },
  {
    rank: '02',
    name: 'Owen／歐文',
    image: '/images/therapist-Owen-1.webp',
    alt: '11 月排名第二師傅 Owen／歐文照片',
    kicker: 'NOVEMBER NO.2',
    summary: '薄肌反差・自然沉穩。實際可預約時段依班表安排。',
  },
  {
    rank: '03',
    name: 'Milo／米洛',
    image: '/images/therapist-Milo-cutout.webp',
    alt: '11 月排名第三師傅 Milo／米洛照片',
    kicker: 'NOVEMBER NO.3',
    summary: '溫暖陪伴・親切自然。預約前請先向客服確認時段。',
  },
]

export default function HomePromotion() {
  return (
    <section id="top-three" className={styles.section} aria-labelledby="top-three-title">
      <div className={styles.container}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}>MONTHLY RANKING · 2026.11</p>
          <h2 id="top-three-title">11 月前三排名</h2>
          <p className={styles.lead}>
            依 11 月派單與帳務紀錄整理本月前三名。查看師傅介紹後，請透過官方 LINE 確認班表與預約安排。
          </p>
        </header>

        <div className={styles.offerGrid}>
          {novemberTopTherapists.map((therapist) => (
            <article className={styles.offerCard} key={therapist.name}>
              <div className={styles.offerLabel}>
                <span>{therapist.rank}</span>
                <h3>{therapist.name}</h3>
              </div>
              <figure className={styles.offerPoster}>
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
            </article>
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
