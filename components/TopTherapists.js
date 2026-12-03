'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import useTaiwanDateKey from './useTaiwanDateKey'
import styles from './TopTherapists.module.css'

const LINE_URL = 'https://line.me/R/ti/p/@637fbbyh'

const septemberTherapists = [
  {
    id: 'dylan',
    rank: '01',
    name: 'Dylan',
    chineseName: '迪倫',
    image: '/images/therapist-Dylan-2.JPG',
    kicker: 'SEPTEMBER NO.1',
    description: <>9 月熱門第一名<br />人氣穩定・預約前請先確認班表</>,
  },
  {
    id: 'owen',
    rank: '02',
    name: 'Owen',
    chineseName: '歐文',
    image: '/images/therapist-Owen-1.webp',
    kicker: 'SEPTEMBER NO.2',
    description: <>9 月熱門第二名<br />新師上線・自然沉穩・放鬆感十足</>,
  },
  {
    id: 'oni',
    rank: '03',
    name: 'Oni',
    chineseName: '歐尼',
    image: '/images/therapist-Oni-2.JPG',
    kicker: 'SEPTEMBER NO.3',
    description: <>9 月熱門第三名<br />熟客喜愛・手感與氣質各有特色</>,
  },
]

const flashTherapists = [
  {
    id: 'nolan',
    rank: 'FLASH',
    name: 'Nolan',
    chineseName: '',
    images: [
      '/images/flash-therapist-Nolan-1.JPG',
      '/images/flash-therapist-Nolan-2.JPG',
    ],
    kicker: 'FLASH THERAPIST',
    description: <>176／78／23<br />不提供臉照・支援 10/17（六）10:00–17:00 可預約</>,
  },
]

const lucianTherapists = [
  {
    id: 'lucian',
    rank: 'NEW',
    name: 'Lucian',
    chineseName: '路西恩',
    images: [
      '/images/therapist-Lucian-1.JPG',
      '/images/therapist-Lucian-2.JPG',
    ],
    kicker: 'NEW THERAPIST',
    description: <>168／60／30<br />不分<br />精實體態•按摩技巧熟練</>,
  },
  {
    id: 'jeff',
    rank: 'NEW',
    name: 'Jeph',
    chineseName: '哲夫',
    images: [
      '/images/therapist-Jeph-cutout.webp',
      '/images/therapist-Jeff-2.jpg',
    ],
    kicker: 'NEW THERAPIST',
    description: <>181／78／25<br />不分・15/4.5<br />互動感極佳・三性接待・女性亦可接待</>,
  },
]

function openProfile(event, therapistId) {
  const trigger = document.getElementById(`${therapistId}-profile-trigger`)
  if (!trigger) return

  event.preventDefault()
  trigger.scrollIntoView({ behavior: 'smooth', block: 'center' })
  window.setTimeout(() => trigger.click(), 250)
}

export default function TopTherapists() {
  const cardsRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const dateKey = useTaiwanDateKey()
  const isFlashPeriod = dateKey === '2026-10-16' || dateKey === '2026-10-17'
  const isLucianColumn = true
  const topTherapists = isLucianColumn
    ? lucianTherapists
    : isFlashPeriod
      ? flashTherapists
      : septemberTherapists
  const columnMode = isLucianColumn ? 'lucian' : isFlashPeriod ? 'flash' : 'september'

  useEffect(() => {
    setActiveIndex(0)
    cardsRef.current?.scrollTo({ left: 0, behavior: 'auto' })
  }, [columnMode])

  const scrollToCard = (index) => {
    const cards = cardsRef.current
    const card = cards?.children[index]
    if (!cards || !card) return

    cards.scrollTo({ left: card.offsetLeft, behavior: 'smooth' })
    setActiveIndex(index)
  }

  return (
    <section
      className={`${styles.section} ${isLucianColumn ? styles.lucianSection : isFlashPeriod ? styles.flashSection : ''}`}
      id="top-three"
      aria-labelledby="top-three-title"
    >
      <div className={styles.sectionHead}>
        <p className={styles.eyebrow}>{isLucianColumn ? 'FIRST LOOK · NEW FACE' : isFlashPeriod ? 'WEEKEND FLASH' : 'SEPTEMBER HIGHLIGHTS'}</p>
        <h2 id="top-three-title">
          {isLucianColumn ? (
            <><span className={styles.lucianTitleLine}>新師</span><span className={styles.lucianTitleAccent}>推薦</span></>
          ) : isFlashPeriod ? '快閃師傅' : '9 月熱門師傅'}
        </h2>
        <div className={styles.rule} aria-hidden="true"><span>{isLucianColumn ? 'NEW FACE' : isFlashPeriod ? 'LIMITED' : 'TOP 3'}</span></div>
        <p className={styles.lead}>
          {isLucianColumn
            ? '認識新加入的 Lucian／路西恩與 Jeph／哲夫，查看照片與師傅資料。'
            : isFlashPeriod
              ? '10/17（六）單日支援，週五先行曝光，預約前請先確認支援時段。'
              : '本月人氣排名，先看熱門師傅，再依班表安排你的放鬆時間。'}
        </p>
      </div>

      <div className={styles.cards} ref={cardsRef}>
        {topTherapists.map((therapist) => (
          <article className={styles.card} key={therapist.id}>
            <div className={styles.rank}>{therapist.rank}</div>
            <div className={`${styles.photoWrap} ${styles[therapist.id]} ${therapist.images ? styles.photoGrid : ''}`}>
              {(therapist.images || [therapist.image]).map((image, imageIndex) => (
                <div
                  className={`${styles.photoCell} ${isLucianColumn ? (imageIndex === 0 ? styles.lucianHeroPhoto : styles.lucianInsetPhoto) : ''} ${therapist.id === 'jeff' && imageIndex === 0 ? styles.jephCutoutPhoto : ''}`}
                  key={image}
                >
                  <Image
                    src={image}
                    alt={`${therapist.name}${therapist.chineseName ? `／${therapist.chineseName}` : ''} 第${imageIndex + 1}張照片`}
                    fill
                    sizes="(max-width: 680px) 39vw, (max-width: 1100px) 16vw, 180px"
                  />
                  <span className={styles.photoNameLabel} aria-hidden="true">
                    {therapist.name}{therapist.chineseName ? `／${therapist.chineseName}` : ''}
                  </span>
                </div>
              ))}
            </div>
            <div className={styles.cardBody}>
              <p className={styles.cardKicker}>{therapist.kicker}</p>
              <h3>
                {therapist.name}
                {therapist.chineseName && <span>／{therapist.chineseName}</span>}
              </h3>
              <p className={styles.description}>{therapist.description}</p>
              <div className={styles.cardActions}>
                {(!isFlashPeriod || isLucianColumn) && (
                  <a
                    href="#therapists"
                    onClick={(event) => openProfile(event, therapist.id)}
                  >
                    查看資料
                  </a>
                )}
                <a href={LINE_URL} target="_blank" rel="noreferrer">LINE 詢問</a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.carouselControls} aria-label="切換師傅">
        <button
          type="button"
          className={styles.carouselButton}
          onClick={() => scrollToCard(Math.max(0, activeIndex - 1))}
          disabled={activeIndex === 0}
          aria-label={isLucianColumn ? '上一位新師傅' : '上一位熱門師傅'}
        >
          <span aria-hidden="true">←</span>
        </button>
        <span className={styles.carouselStatus}>
          {activeIndex + 1} / {topTherapists.length}　左右滑動查看
        </span>
        <button
          type="button"
          className={styles.carouselButton}
          onClick={() => scrollToCard(Math.min(topTherapists.length - 1, activeIndex + 1))}
          disabled={activeIndex === topTherapists.length - 1}
          aria-label={isLucianColumn ? '下一位新師傅' : '下一位熱門師傅'}
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <div className={styles.sectionFoot}>
        <a href="#therapists">查看全部師傅與每日班表　↗</a>
      </div>
    </section>
  )
}
