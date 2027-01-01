import { therapists as therapistProfiles } from '../data/therapists'
import { FULLY_BOOKED_LABEL, getScheduleWeek, PENDING_UPDATE_LABEL } from '../data/weeklySchedule'

const profileIds = new Set(therapistProfiles.map((therapist) => therapist.id))
const kaiBookingTag = getScheduleWeek().rows.find(({ id }) => id === 'kai')?.tag || '提前一天預約'

export function createPublicScheduleWindow(feed) {
  if (feed?.status !== 'ready' || !Array.isArray(feed.days) || !Array.isArray(feed.rows)) return null

  return {
    days: feed.days,
    rows: feed.rows.map((row) => {
      // Ian 在預約系統的 id 是 han，官網 profile id 是 ian。
      const id = row.id === 'han' ? 'ian' : row.id
      return {
        ...row,
        id,
        tag: id === 'kai' ? row.tag || kaiBookingTag : row.tag,
        profileAvailable: profileIds.has(id),
      }
    }),
  }
}

export function getTherapistsWithPublicSchedule(profiles, scheduleWindow, dateKey) {
  const rowById = new Map((scheduleWindow?.rows || []).map((row) => [row.id, row]))
  const dayIndex = scheduleWindow?.days.findIndex((day) => day.key === dateKey) ?? -1
  const firstDayIndex = dayIndex >= 0 ? dayIndex : 0

  return profiles.map((profile) => {
    const row = rowById.get(profile.id)
    const time = dayIndex >= 0 ? row?.times[dayIndex] : undefined
    const hasWeeklySchedule = Boolean(row && row.times
      .slice(firstDayIndex, firstDayIndex + 7)
      .some((shift) => shift !== '—' && shift !== PENDING_UPDATE_LABEL))
    // Ian 每週更新班表：本週已有可約時段就開放提前預約，不顯示班表確認中。
    const isSchedulePending = (!scheduleWindow || !row || dayIndex < 0 || time === PENDING_UPDATE_LABEL)
      && !(profile.id === 'ian' && hasWeeklySchedule)
    const isFullyBooked = time === FULLY_BOOKED_LABEL
      || (typeof time === 'string' && (time.includes('預約滿') || time.includes('已滿')))
    const isScheduledToday = !isSchedulePending && time !== '—' && time !== PENDING_UPDATE_LABEL && !isFullyBooked

    return {
      ...profile,
      hasWeeklySchedule,
      isSchedulePending,
      isFullyBooked,
      isScheduledToday,
      status: profile.bookingPaused
        ? 'paused'
        : isSchedulePending
          ? 'pending'
          : isScheduledToday
            ? 'available'
            : 'advance',
    }
  })
}
