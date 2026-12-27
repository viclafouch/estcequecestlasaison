import type { Month } from '#src/types'

const PARIS_TIMEZONE = 'Europe/Paris'

const MONTH_NUMBERS = {
  january: 1,
  february: 2,
  march: 3,
  april: 4,
  may: 5,
  june: 6,
  july: 7,
  august: 8,
  september: 9,
  october: 10,
  november: 11,
  december: 12
} as const satisfies Record<string, Month>

const REFERENCE_YEAR = 2024

export const ALL_MONTHS = Object.values(MONTH_NUMBERS)
export const MONTHS_IN_YEAR = 12

export function toMonth(value: number) {
  const matchingMonth = ALL_MONTHS.find((month) => {
    return month === value
  })

  if (matchingMonth === undefined) {
    throw new RangeError(`${value} is not a month between 1 and 12`)
  }

  return matchingMonth
}

export function getCurrentMonth() {
  const parisMonth = new Intl.DateTimeFormat('fr-FR', {
    timeZone: PARIS_TIMEZONE,
    month: 'numeric'
  }).format(new Date())

  return toMonth(Number(parisMonth))
}

export function getCurrentYear() {
  return Number(
    new Intl.DateTimeFormat('fr-FR', {
      timeZone: PARIS_TIMEZONE,
      year: 'numeric'
    }).format(new Date())
  )
}

export function getPreviousMonth(month: Month) {
  return toMonth(month === 1 ? MONTHS_IN_YEAR : month - 1)
}

export function getNextMonth(month: Month) {
  return toMonth(month === MONTHS_IN_YEAR ? 1 : month + 1)
}

const SHORT_MONTH_NAME_FORMATTER = new Intl.DateTimeFormat('fr-FR', {
  month: 'short'
})
const MONTH_NAME_CACHE = new Map<Month, string>()
const MONTH_NAME_FORMATTER = new Intl.DateTimeFormat('fr-FR', { month: 'long' })

export function getMonthName(month: Month) {
  const cached = MONTH_NAME_CACHE.get(month)

  if (cached) {
    return cached
  }

  const name = MONTH_NAME_FORMATTER.format(
    new Date(REFERENCE_YEAR, month - 1, 1)
  )
  MONTH_NAME_CACHE.set(month, name)

  return name
}

export function getShortMonthName(month: Month) {
  return SHORT_MONTH_NAME_FORMATTER.format(
    new Date(REFERENCE_YEAR, month - 1, 1)
  )
}
