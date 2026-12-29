'use client'

// Design reminder: "靜謐選師廊道" — preserve the existing deep-black and warm-gold
// atmosphere, keep motion user-controlled, and make booking state unmistakable.

import Image from 'next/image'
import { useEffect, useMemo, useRef, useState } from 'react'
import { octoberPerformanceRank, therapistFilters, therapists } from '../data/therapists'
import {
  FULLY_BOOKED_LABEL,
  PENDING_UPDATE_LABEL,
  getScheduleWindow,
} from '../data/weeklySchedule'
import { trackEvent } from './analytics'
import ScrollReveal from './ScrollReveal'
import MonthlyNewTherapist from './MonthlyNewTherapist'
import WeeklySchedule from './WeeklySchedule'
import usePublicScheduleFeed from './usePublicScheduleFeed'
import { createPublicScheduleWindow, getTherapistsWithPublicSchedule } from './publicSchedule'
import useTaiwanDateKey from './useTaiwanDateKey'
import styles from './TherapistDirectory.module.css'

const LINE_URL = 'https://line.me/R/ti/p/@637fbbyh'

function trackBooking(therapist, source = 'therapist_card') {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'reservation_intent', {
      source,
      therapist: therapist.name,
      therapist_id: therapist.id,
    })
  }
}

function requiresAdvanceBooking(therapist) {
  return !therapist.bookingPaused && !therapist.isScheduledToday
}

function canBookTherapist(therapist) {
  return !therapist.bookingPaused
}

function getStatusLabel(therapist) {
  return getBookingButtonLabel(therapist)
}

function getBookingButtonLabel(therapist) {
  if (therapist.bookingPaused) return '暫停預約'
  if (therapist.isSchedulePending) return '班表確認中'
  return therapist.isScheduledToday ? '可預約' : '提前預約'
}

function getScheduleEntry(shift) {
  if (shift === '—') return { label: '休息中', status: 'rest' }
  if (!shift || shift === PENDING_UPDATE_LABEL) return { label: PENDING_UPDATE_LABEL, status: 'pending' }
  if (shift === FULLY_BOOKED_LABEL || shift.includes('預約滿') || shift.includes('已滿')) {
    return { label: shift, status: 'booked' }
  }
  return { label: shift, status: 'shift' }
}

export default function TherapistDirectory({ showDirectory = true, initialScheduleFeed }) {
  const dateKey = useTaiwanDateKey()
  const scheduleFeed = usePublicScheduleFeed(dateKey, initialScheduleFeed)
  const scheduleWindow = useMemo(() => createPublicScheduleWindow(scheduleFeed), [scheduleFeed])
  const [activeFilter, setActiveFilter] = useState('all')
  const [selected, setSelected] = useState(null)
  const [currentImage, setCurrentImage] = useState(0)
  const [imageSize, setImageSize] = useState(null)
  // 切換照片時重設，避免上一張的長寬比殘留
  useEffect(() => { setImageSize(null) }, [currentImage, selected?.id])
  const [notice, setNotice] = useState('')
  const closeButtonRef = useRef(null)
  const lastTriggerRef = useRef(null)
  const regularTherapists = useMemo(
    () => getTherapistsWithPublicSchedule(therapists, scheduleWindow, dateKey),
    [dateKey, scheduleWindow],
  )
  useEffect(() => {
    setSelected(previous => previous ? regularTherapists.find(item => item.id === previous.id) || null : null)
  }, [regularTherapists])
  const profileSchedule = useMemo(() => {
    if (!selected) return null
    const days = scheduleWindow?.days?.length ? scheduleWindow.days : getScheduleWindow(dateKey).days
    const schedule = scheduleWindow?.rows.find((row) => row.id === selected.id)
    return {
      days,
      times: schedule?.times || days.map(() => PENDING_UPDATE_LABEL),
    }
  }, [dateKey, scheduleWindow, selected])
  const sortedTherapists = useMemo(
    () => [...regularTherapists].sort((left, right) => {
      const leftNewestPriority = left.isNewest ? 0 : 1
      const rightNewestPriority = right.isNewest ? 0 : 1
      if (leftNewestPriority !== rightNewestPriority) {
        return leftNewestPriority - rightNewestPriority
      }

      const leftTodayPriority = left.status === 'available' ? 0 : 1
      const rightTodayPriority = right.status === 'available' ? 0 : 1
      if (leftTodayPriority !== rightTodayPriority) {
        return leftTodayPriority - rightTodayPriority
      }

      const leftRank = octoberPerformanceRank[left.id] || Number.MAX_SAFE_INTEGER
      const rightRank = octoberPerformanceRank[right.id] || Number.MAX_SAFE_INTEGER
      return leftRank - rightRank
    }),
    [regularTherapists],
  )

  const filteredTherapists = useMemo(() => {
    const serviceAreaFilter = therapistFilters.find((filter) => filter.id === activeFilter)?.serviceArea
    if (serviceAreaFilter) return sortedTherapists.filter((item) => item.serviceArea === serviceAreaFilter)
    if (activeFilter === 'new') return sortedTherapists.filter((item) => item.isNew)
    if (activeFilter === 'straight') return sortedTherapists.filter((item) => item.category === 'straight')
    if (activeFilter === 'available') {
      return sortedTherapists.filter((item) => item.status === 'available')
    }
    return sortedTherapists
  }, [activeFilter, sortedTherapists])

  const visibleTherapists = useMemo(() => {
    return filteredTherapists
  }, [filteredTherapists])

  const visibleCount = visibleTherapists.length

  useEffect(() => {
    if (!selected) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelected(null)
      if (selected.images.length > 1 && event.key === 'ArrowRight') {
        setCurrentImage((index) => (index + 1) % selected.images.length)
      }
      if (selected.images.length > 1 && event.key === 'ArrowLeft') {
        setCurrentImage(
          (index) => (index - 1 + selected.images.length) % selected.images.length,
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      lastTriggerRef.current?.focus()
    }
  }, [selected])

  useEffect(() => {
    if (!notice) return undefined
    const timeout = window.setTimeout(() => setNotice(''), 3200)
    return () => window.clearTimeout(timeout)
  }, [notice])

  const openDetails = (therapist, trigger) => {
    lastTriggerRef.current = trigger
    setCurrentImage(0)
    setSelected(therapist)
  }

  useEffect(() => {
    const handleScheduleProfileRequest = (event) => {
      const therapistId = event.detail?.therapistId
      const therapist = regularTherapists.find((item) => item.id === therapistId)
      if (therapist) openDetails(therapist, null)
    }

    window.addEventListener('profound:open-profile', handleScheduleProfileRequest)
    return () => window.removeEventListener('profound:open-profile', handleScheduleProfileRequest)
  }, [regularTherapists])

  const handleBooking = async (therapist, source = 'therapist_card') => {
    if (!canBookTherapist(therapist)) return

    const bookingStatus = therapist.bookingPolicy || (therapist.isSchedulePending ? '班表確認中，請先向客服確認' : therapist.isScheduledToday ? '可預約' : '提前預約')
    const bookingText = `您好，我想預約 ${therapist.name} 師傅。\n預約方式：${bookingStatus}\n希望日期：\n希望時段：${therapist.supportPeriod ? `（支援時間：${therapist.supportPeriod}）` : ''}\n課程：${therapist.category === 'straight' ? '100 分鐘 NT$2,700' : '100 分鐘'}`
    trackBooking(therapist, source)
    window.open(LINE_URL, '_blank', 'noopener,noreferrer')

    try {
      await navigator.clipboard.writeText(bookingText)
      trackEvent('reservation_template_copy', {
        source,
        therapist: therapist.name,
        therapist_id: therapist.id,
      })
      setNotice(`已複製 ${therapist.name} 的預約文字，LINE 已開啟`)
    } catch {
      setNotice(`LINE 已開啟，請告知客服想預約 ${therapist.name}`)
    }
  }

  return (
    <>
      {showDirectory && <MonthlyNewTherapist scheduleWindow={scheduleWindow} dateKey={dateKey} />}
      {showDirectory && <ScrollReveal
      as="section"
      id="all-therapists"
      className={styles.section}
      style={{ '--reveal-distance': '28px' }}
    >
      <div className={styles.headingRow}>
        <div>
          <p className={styles.eyebrow}>THERAPISTS</p>
          <h2>找到適合你的放鬆節奏</h2>
        </div>
        <p className={styles.intro}>
          先瀏覽師傅風格與資料，需要時再展開完整圖集。照片不會自動切換，選擇由你掌握。
        </p>
      </div>

      <div className={styles.filterBar} aria-label="篩選師傅">
        {therapistFilters.map((filter) => {
          const count =
              filter.serviceArea
              ? regularTherapists.filter((item) => item.serviceArea === filter.serviceArea).length
              : filter.id === 'all'
              ? regularTherapists.length
              : filter.id === 'new'
                ? regularTherapists.filter((item) => item.isNew).length
                : filter.id === 'straight'
                  ? regularTherapists.filter((item) => item.category === 'straight').length
                : regularTherapists.filter((item) => item.status === filter.id).length

          return (
            <button
              key={filter.id}
              type="button"
              className={activeFilter === filter.id ? styles.filterActive : styles.filter}
              onClick={() => setActiveFilter(filter.id)}
              aria-pressed={activeFilter === filter.id}
            >
              {filter.label}
              <span>{count}</span>
            </button>
          )
        })}
      </div>

      <p className={styles.resultCount} aria-live="polite">
        顯示 {visibleCount} 位師傅
      </p>
      <p className={styles.areaNotice}>
        地區標籤表示額外外出支援範圍，不代表只服務該地區；ALPHA、Odin 在高雄也可預約。非高雄區僅提供外出到府服務。
      </p>

      <div className={styles.grid}>
        {visibleTherapists.map((therapist, index) => (
          <ScrollReveal
            as="article"
            key={therapist.id}
            delay={index * 70}
            className={styles.card}
          >
            <button
              type="button"
              className={styles.mediaButton}
              onClick={(event) => openDetails(therapist, event.currentTarget)}
              aria-label={`查看 ${therapist.name} 的完整資料與照片`}
            >
              <span className={styles.media}>
                <Image
                  src={therapist.images[0]}
                  alt={`${therapist.name} 師傅`}
                  fill
                  sizes="(max-width: 639px) 50vw, (max-width: 1023px) 50vw, 33vw"
                  className={styles.mainImage}
                />
                <span className={styles.imageShade} />
                <span className={styles.photoNameLabel} aria-hidden="true">{therapist.name}</span>
                <span
                  className={
                    canBookTherapist(therapist)
                      ? styles.statusAvailable
                      : styles.statusPaused
                  }
                >
                  {getStatusLabel(therapist)}
                </span>
                {therapist.isNew && <span className={styles.newBadge}>NEW</span>}
                <span className={styles.photoCount}>{therapist.images.length} 張</span>
              </span>
            </button>

            <div className={styles.cardBody}>
              <div className={styles.nameRow}>
                <h3>{therapist.name}</h3>
                <span>VIEW PROFILE</span>
              </div>
              {therapist.isExclusive && <span className={styles.exclusiveBadge}>深寓獨家</span>}
              <p className={styles.specialty}>{therapist.specialty}</p>
              {therapist.serviceArea && (
                <p className={styles.serviceArea}>
                  <span>高雄＋{therapist.serviceArea}</span>
                  非高雄區僅提供外出到府
                </p>
              )}
              {therapist.category === 'straight' && (
                <div className={styles.specialPricing}>
                  <span className={styles.specialLabel}>直男專屬價目</span>
                  <span className={styles.specialPrice}>100 分 NT$2,700</span>
                </div>
              )}
              <p className={styles.metrics}>
                <span>{therapist.height}cm</span>
                <span>{therapist.weight}kg</span>
                <span>{therapist.age}歲</span>
              </p>
              <p className={styles.detailsLine}>
                角色：{therapist.role}
                {therapist.size && <span>｜ {therapist.size}</span>}
              </p>
              {therapist.supportPeriod && (
                <p className={styles.supportPeriod}>
                  <span>支援時間</span>
                  {therapist.supportPeriod}
                </p>
              )}

              <div className={styles.cardActions}>
                <button
                  type="button"
                  className={styles.profileButton}
                  id={`${therapist.id}-profile-trigger`}
                  onClick={(event) => openDetails(therapist, event.currentTarget)}
                >
                  查看資料
                </button>
                  <button
                    type="button"
                    className={styles.bookingButton}
                    disabled={!canBookTherapist(therapist)}
                    onClick={() => handleBooking(therapist)}
                  >
                    {getBookingButtonLabel(therapist)}
                </button>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      </ScrollReveal>}

      <WeeklySchedule scheduleWindow={scheduleWindow} scheduleStatus={scheduleFeed.status} />

      {selected && (
        <div
          className={styles.modalBackdrop}
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null)
          }}
        >
          <div
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="therapist-dialog-title"
          >
            <button
              ref={closeButtonRef}
              type="button"
              className={styles.closeButton}
              onClick={() => setSelected(null)}
              aria-label="關閉師傅資料"
            >
              ×
            </button>

            <div
              className={styles.modalMedia}
              style={imageSize ? { aspectRatio: `${imageSize.width} / ${imageSize.height}` } : undefined}
            >
              <Image
                src={selected.images[currentImage]}
                alt={selected.imageAlts?.[currentImage] || `${selected.name} 師傅照片 ${currentImage + 1}`}
                fill
                sizes="(max-width: 799px) 100vw, 55vw"
                className={styles.modalImage}
                priority
                onLoad={(event) => setImageSize({
                  width: event.currentTarget.naturalWidth,
                  height: event.currentTarget.naturalHeight,
                })}
              />
              <span className={styles.modalPhotoNameLabel} aria-hidden="true">{selected.name}</span>

              {selected.images.length > 1 && (
                <>
                  <button
                    type="button"
                    className={styles.previousButton}
                    onClick={() =>
                      setCurrentImage(
                        (index) =>
                          (index - 1 + selected.images.length) % selected.images.length,
                      )
                    }
                    aria-label="上一張照片"
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className={styles.nextButton}
                    onClick={() =>
                      setCurrentImage((index) => (index + 1) % selected.images.length)
                    }
                    aria-label="下一張照片"
                  >
                    ›
                  </button>
                </>
              )}

              <div className={styles.dots} aria-label="照片頁數">
                {selected.images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    className={index === currentImage ? styles.dotActive : styles.dot}
                    onClick={() => setCurrentImage(index)}
                    aria-label={`查看第 ${index + 1} 張照片`}
                    aria-current={index === currentImage ? 'true' : undefined}
                  />
                ))}
              </div>
            </div>

            <div className={styles.modalContent}>
              <p className={styles.modalEyebrow}>
                {selected.isNew ? 'NEW THERAPIST' : 'THERAPIST PROFILE'}
              </p>
              <h3 id="therapist-dialog-title">{selected.name}</h3>
              {selected.isExclusive && <span className={styles.exclusiveBadge}>深寓獨家</span>}
              <p className={styles.modalSpecialty}>{selected.specialty}</p>

              <dl className={styles.profileData}>
                <div>
                  <dt>身高</dt>
                  <dd>{selected.height} cm</dd>
                </div>
                <div>
                  <dt>體重</dt>
                  <dd>{selected.weight} kg</dd>
                </div>
                <div>
                  <dt>年齡</dt>
                  <dd>{selected.age} 歲</dd>
                </div>
                <div>
                  <dt>角色</dt>
                  <dd>{selected.role}</dd>
                </div>
                {selected.size && (
                  <div>
                    <dt>資料</dt>
                    <dd>{selected.size}</dd>
                  </div>
                )}
                {selected.supportPeriod && (
                  <div className={styles.profileDataWide}>
                    <dt>支援時間</dt>
                    <dd>{selected.supportPeriod}</dd>
                  </div>
                )}
                {selected.serviceArea && (
                  <div className={styles.profileDataWide}>
                    <dt>服務地區</dt>
                    <dd>高雄及{selected.serviceArea}皆可預約；非高雄區僅提供外出到府服務</dd>
                  </div>
                )}
                {selected.category === 'straight' && (
                  <div className={styles.profileDataWide}>
                    <dt>專屬價目</dt>
                    <dd>100 分 NT$2,700</dd>
                  </div>
                )}
              </dl>

              <section className={styles.profileSchedule} aria-labelledby="profile-schedule-title">
                <div className={styles.profileScheduleHeading}>
                  <div>
                    <p className={styles.profileScheduleEyebrow}>SCHEDULE</p>
                    <h4 id="profile-schedule-title">近期班表</h4>
                  </div>
                  {profileSchedule?.days.length > 0 && (
                    <span className={styles.profileScheduleRange}>
                      {profileSchedule.days[0].date}–{profileSchedule.days[profileSchedule.days.length - 1].date}
                    </span>
                  )}
                </div>
                <div className={styles.profileScheduleGrid}>
                  {profileSchedule?.days.map((day, index) => {
                    const entry = getScheduleEntry(profileSchedule.times[index])
                    return (
                      <div className={styles.scheduleItem} key={day.key}>
                        <div className={styles.scheduleDate}>
                          <span>週{day.label}</span>
                          <time dateTime={day.key}>{day.date}</time>
                        </div>
                        <p className={`${styles.scheduleValue} ${styles[`scheduleValue_${entry.status}`]}`}>
                          {entry.label}
                        </p>
                      </div>
                    )
                  })}
                </div>
                <p className={styles.profileScheduleNote}>
                  班表每日 00:00 更新；「待更新」表示該日班表尚未提供。
                </p>
              </section>

              <div className={styles.modalStatus}>
                <span
                  className={
                    !selected.bookingPaused && selected.isScheduledToday
                      ? styles.statusIndicatorAvailable
                      : styles.statusIndicatorPaused
                  }
                />
                {selected.bookingPaused
                  ? '已依指示暫停預約'
                  : selected.isSchedulePending
                  ? '目前無法確認最新班表，請向官方 LINE 詢問'
                  : selected.isScheduledToday
                  ? '目前可預約，請向官方 LINE 確認時段'
                  : '今日未排班，可提前向官方 LINE 預約其他日期'}
              </div>

              <button
                type="button"
                className={styles.modalBookingButton}
                disabled={!canBookTherapist(selected)}
                  onClick={() => handleBooking(selected, 'therapist_modal')}
              >
                {getBookingButtonLabel(selected)}
              </button>
              {canBookTherapist(selected) && (
                <p className={styles.bookingHint}>
                  將自動複製含有「{selected.name}」的預約文字，{requiresAdvanceBooking(selected) ? '請先向客服確認可預約日期，' : ''}日期與時段可在 LINE 中補上。
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className={notice ? styles.noticeVisible : styles.notice} role="status">
        {notice}
      </div>
    </>
  )
}
