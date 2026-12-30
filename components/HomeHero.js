'use client'

import { trackEvent } from './analytics'
import styles from './HomeHero.module.css'

const LINE_URL = 'https://line.me/R/ti/p/@637fbbyh'
export default function HomeHero() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="home-hero-title">
        <div className={styles.heroBackdrop} aria-hidden="true" />
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>KAOHSIUNG · MEN&apos;S SPA</p>
            <h1 id="home-hero-title">高雄 Gay SPA</h1>
            <h2>男士按摩與放鬆空間</h2>
            <p className={styles.positioning}>無固定店址 · 三民區與高雄車站周邊預約服務</p>

            <div className={styles.heroActions}>
              <a
                className={styles.primaryAction}
                href={LINE_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent('reservation_intent', { source: 'hero' })}
              >
                LINE 立即預約
              </a>
              <a
                className={styles.secondaryAction}
                href="#therapists"
                onClick={() => trackEvent('therapist_explore_click', { source: 'hero' })}
              >
                探索師傅
              </a>
            </div>
          </div>

          <div className={styles.introCard}>
            <p className={styles.introLabel}>ABOUT</p>
            <h2>高雄 Gay Spa 與男士按摩服務</h2>
            <p>
              深寓接受預約需求，協助客人與合作師傅完成媒合及派單；男士按摩與精油舒壓服務依需求確認地點。
              <br />
              安靜、隱私、專業按摩。
            </p>
          </div>
        </div>
      </section>

    </>
  )
}
