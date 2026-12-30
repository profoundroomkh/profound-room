'use client'

import { useEffect, useState } from 'react'
import { trackAgeConfirmation } from './analytics'
import styles from './AgeGate.module.css'

const AGE_GATE_KEY = 'profound-age-confirmed'

export default function AgeGate() {
  const [showAgeGate, setShowAgeGate] = useState(null)

  useEffect(() => {
    const confirmed = window.sessionStorage.getItem(AGE_GATE_KEY) === 'true'
    setShowAgeGate(!confirmed)
  }, [])

  useEffect(() => {
    if (!showAgeGate) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [showAgeGate])

  const confirmAge = () => {
    window.sessionStorage.setItem(AGE_GATE_KEY, 'true')
    window.dispatchEvent(new CustomEvent('profound:age-confirmed'))
    trackAgeConfirmation()
    setShowAgeGate(false)
  }

  if (!showAgeGate) return null

  return (
    <div className={styles.ageGateBackdrop} role="presentation">
      <div
        className={styles.ageGate}
        role="dialog"
        aria-modal="true"
        aria-labelledby="age-gate-title"
        aria-describedby="age-gate-description"
      >
        <p className={styles.ageGateMark}>深寓</p>
        <p className={styles.ageGateBrand}>PROFOUND ROOM</p>
        <h2 id="age-gate-title">年齡確認</h2>
        <p id="age-gate-description" className={styles.ageGateCopy}>
          本網站內容與服務僅限年滿 18 歲者瀏覽與預約。
          <br />
          深寓接受男士按摩與放鬆服務預約，並由客服協助媒合及派單；請尊重服務界線與相關規範。
        </p>
        <button type="button" className={styles.ageConfirm} onClick={confirmAge}>
          我已滿 18 歲，進入官網
        </button>
        <a className={styles.ageLeave} href="https://www.google.com/">
          離開網站
        </a>
      </div>
    </div>
  )
}
