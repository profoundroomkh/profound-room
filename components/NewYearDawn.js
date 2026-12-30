'use client'

import styles from './NewYearDawn.module.css'

// 2027 新年新氣象（1/1 換上、還原時移除本元件與 page.js 引用即可）
// 深棕古金底 + 晨光光暈由地平線慢慢亮起，安靜質感；純 CSS 動畫、不擋點擊。
export default function NewYearDawn() {
  return (
    <section className={styles.banner} aria-label="2027 新的一年">
      <div className={styles.glow} aria-hidden="true" />
      <div className={styles.horizon} aria-hidden="true" />
      <div className={styles.copy}>
        <p className={styles.eyebrow}>A NEW BEGINNING · 2027</p>
        <h2 className={styles.title}>新的一年</h2>
        <p className={styles.sub}>好好放鬆，重新出發</p>
      </div>
    </section>
  )
}
