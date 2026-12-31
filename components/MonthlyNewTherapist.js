'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import { therapists } from '../data/therapists'
import TrackedLink from './TrackedLink'
import ScrollReveal from './ScrollReveal'
import { getTherapistsWithPublicSchedule } from './publicSchedule'
import useTaiwanDateKey from './useTaiwanDateKey'
import styles from './MonthlyNewTherapist.module.css'

const LINE_URL = 'https://line.me/R/ti/p/@637fbbyh'

function openTherapistSection(therapist) {
  const trigger = document.getElementById(`${therapist.id}-profile-trigger`)

  if (trigger) {
    trigger.scrollIntoView({ block: 'center', behavior: 'smooth' })
    trigger.click()
    return
  }

  const sectionId = therapist.category === 'straight' ? 'straight-therapists' : 'all-therapists'
  document.getElementById(sectionId)?.scrollIntoView({
    block: 'start',
    behavior: 'smooth',
  })
}

function canBookTherapist(therapist) {
  return !therapist.bookingPaused
}

function getBookingButtonLabel(therapist) {
  if (therapist.bookingPaused) return '暫停預約'
  if (therapist.isSchedulePending) return '班表確認中'
  return therapist.isScheduledToday ? '可預約' : '提前預約'
}

export default function MonthlyNewTherapist({ anchorId = 'therapists', scheduleWindow, dateKey: providedDateKey }) {
  const currentDateKey = useTaiwanDateKey()
  const dateKey = providedDateKey || currentDateKey
  const featuredTherapists = useMemo(
    () =>
      getTherapistsWithPublicSchedule(therapists, scheduleWindow, dateKey)
        .filter((therapist) => therapist.isNew)
        .sort((a, b) => ['ian', 'rex'].indexOf(a.id) - ['ian', 'rex'].indexOf(b.id)),
    [dateKey, scheduleWindow],
  )
  const [activeIndex, setActiveIndex] = useState(0)

  if (!featuredTherapists.length) return null

  const therapist = featuredTherapists[activeIndex]
  const isStraight = therapist.category === 'straight'
  const availabilityLabel = isStraight ? '直男專屬價目' : getBookingButtonLabel(therapist)
  const previousIndex = (activeIndex - 1 + featuredTherapists.length) % featuredTherapists.length
  const nextIndex = (activeIndex + 1) % featuredTherapists.length

  return (
    <ScrollReveal
      as="section"
      {...(anchorId ? { id: anchorId } : {})}
      aria-labelledby="monthly-new-therapist-title"
      className={styles.section}
      style={{ '--reveal-distance': '16px' }}
    >
      <div className={styles.headingRow}>
        <div>
          <p className={styles.eyebrow}>NEW THIS MONTH</p>
          <h2 id="monthly-new-therapist-title">新師上陣</h2>
        </div>
        <p className={styles.intro}>先認識目前新師，了解風格、方案與支援時間。</p>
      </div>

      <article className={styles.card}>
        <div className={styles.mediaFrame}>
          <button
            type="button"
            className={`${styles.arrowButton} ${styles.previousButton}`}
            onClick={() => setActiveIndex(previousIndex)}
            aria-label="查看上一位新師"
          >
            ‹
          </button>
          <button
            type="button"
            className={styles.imageButton}
            onClick={() => openTherapistSection(therapist)}
            aria-label={`查看 ${therapist.name} 的完整資料與照片`}
          >
            <Image
              src={therapist.images[0]}
              alt={`${therapist.name} 師傅`}
              fill
              priority={activeIndex === 0}
              sizes="(max-width: 700px) 34vw, 180px"
              className={`${styles.image} ${therapist.id === 'lucian' ? styles.imageLucian : ['manson', 'hale'].includes(therapist.id) ? styles.imageFill : ''}`}
            />
            <span className={styles.imageShade} />
            <span className={styles.photoNameLabel} aria-hidden="true">{therapist.name}</span>
            <span className={styles.newBadge}>NEW</span>
          </button>
          <button
            type="button"
            className={`${styles.arrowButton} ${styles.nextButton}`}
            onClick={() => setActiveIndex(nextIndex)}
            aria-label="查看下一位新師"
          >
            ›
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.kickerRow}>
            <p className={styles.kicker}>{isStraight ? 'NEW STRAIGHT THERAPIST' : 'NEW THERAPIST'}</p>
            <span className={styles.counter}>{activeIndex + 1} / {featuredTherapists.length}</span>
          </div>
          <div className={styles.nameRow}>
            <h3>{therapist.name}</h3>
            <span>{availabilityLabel}</span>
          </div>
          {therapist.isExclusive && <span className={styles.exclusiveBadge}>深寓獨家</span>}
          <p className={styles.specialty}>{therapist.specialty}</p>
          <div className={styles.metrics}>
            <span>{therapist.height} cm</span>
            <span>{therapist.weight} kg</span>
            <span>{therapist.age} 歲</span>
          </div>
          {therapist.supportPeriod && <p className={styles.supportPeriod}>{therapist.supportPeriod}</p>}
          <div className={styles.actions}>
            <button type="button" className={styles.profileButton} onClick={() => openTherapistSection(therapist)}>
              查看資料
            </button>
            {canBookTherapist(therapist) ? (
              <TrackedLink
                href={LINE_URL}
                target="_blank"
                rel="noreferrer"
                className={styles.bookingButton}
                aria-label={`${getBookingButtonLabel(therapist)}：前往 LINE 詢問`}
                eventName="reservation_intent"
                eventParameters={{
                  source: 'homepage_new_therapist',
                  therapist: therapist.name,
                  therapist_id: therapist.id,
                }}
              >
                {getBookingButtonLabel(therapist)}
              </TrackedLink>
            ) : (
              <span className={`${styles.bookingButton} ${styles.bookingButtonDisabled}`}>
                {getBookingButtonLabel(therapist)}
              </span>
            )}
          </div>
        </div>
      </article>
    </ScrollReveal>
  )
}
