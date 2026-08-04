export interface DateSpan {
  year: number
  month: number
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export function toMonthIndex(date: DateSpan) {
  return date.year * 12 + date.month
}

export function currentMonth(): DateSpan {
  const now = new Date()
  return { year: now.getFullYear(), month: now.getMonth() + 1 }
}

export function formatMonthYear(date: DateSpan) {
  return `${MONTH_NAMES[date.month - 1]} ${date.year}`
}

export function formatPeriod(start: DateSpan, end: DateSpan | null) {
  return `${formatMonthYear(start)} – ${end ? formatMonthYear(end) : 'Present'}`
}

export function formatDuration(start: DateSpan, end: DateSpan | null) {
  const totalMonths = toMonthIndex(end ?? currentMonth()) - toMonthIndex(start) + 1
  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12

  const parts: string[] = []
  if (years > 0) parts.push(`${years} yr${years > 1 ? 's' : ''}`)
  if (months > 0 || years === 0) parts.push(`${months} mo${months !== 1 ? 's' : ''}`)
  return parts.join(' ')
}

export function yearsOfExperience(start: DateSpan) {
  return Math.floor((toMonthIndex(currentMonth()) - toMonthIndex(start)) / 12)
}
