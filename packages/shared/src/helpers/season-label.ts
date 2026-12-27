import type { Month, Produce, SeasonStatus } from '#src/types'
import {
  ALL_MONTHS,
  getMonthName,
  getNextMonth,
  getPreviousMonth
} from './date'
import {
  getSeasonEndMonth,
  matchIsInSeason,
  matchIsInSeasonAllYear
} from './season'

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

export type ProduceSection = 'in-season' | 'coming-next-month' | 'off-season'

export type BadgeVariant = 'positive' | 'warning' | 'neutral'

type ProduceBadge = {
  label: string
  variant: BadgeVariant
}

export const SEASON_STATUS_LABELS = {
  peak: 'Pleine saison',
  partial: 'Début ou fin de saison',
  off: 'Hors saison'
} as const satisfies Record<SeasonStatus, string>

const ALL_YEAR_LABEL = "Toute l'année"

type SeasonRange = {
  start: Month
  end: Month
}

function getSeasonRanges(produce: Produce) {
  const ranges: SeasonRange[] = []
  const visited = new Set<Month>()

  for (const month of ALL_MONTHS) {
    if (visited.has(month) || !matchIsInSeason(produce, month)) {
      continue
    }

    if (matchIsInSeason(produce, getPreviousMonth(month))) {
      continue
    }

    let end = month
    visited.add(end)

    while (
      matchIsInSeason(produce, getNextMonth(end)) &&
      !visited.has(getNextMonth(end))
    ) {
      end = getNextMonth(end)
      visited.add(end)
    }

    ranges.push({ start: month, end })
  }

  return ranges
}

type FormatSeasonRangeParams = SeasonRange

function formatSeasonRange({ start, end }: FormatSeasonRangeParams) {
  if (start === end) {
    return capitalize(getMonthName(start))
  }

  return `${capitalize(getMonthName(start))} à ${capitalize(getMonthName(end))}`
}

export function getSeasonRangeLabel(produce: Produce) {
  if (matchIsInSeasonAllYear(produce)) {
    return ALL_YEAR_LABEL
  }

  return getSeasonRanges(produce).map(formatSeasonRange).join(', ')
}

type GetProduceBadgeParams = {
  produce: Produce
  month: Month
  section: ProduceSection
}

export function getProduceBadge({
  produce,
  month,
  section
}: GetProduceBadgeParams) {
  if (section === 'off-season') {
    return { label: getSeasonRangeLabel(produce), variant: 'neutral' as const }
  }

  if (section === 'coming-next-month') {
    const endMonth = getSeasonEndMonth({ produce, fromMonth: month })
    const label =
      endMonth === month
        ? `En ${capitalize(getMonthName(month))}`
        : `${capitalize(getMonthName(month))} à ${capitalize(getMonthName(endMonth))}`

    return { label, variant: 'positive' as const }
  }

  if (matchIsInSeasonAllYear(produce)) {
    return { label: ALL_YEAR_LABEL, variant: 'positive' as const }
  }

  const previousMonth = getPreviousMonth(month)
  const isInSeasonLastMonth = matchIsInSeason(produce, previousMonth)

  if (!isInSeasonLastMonth) {
    return { label: 'Nouveau', variant: 'positive' as const }
  }

  const nextMonth = getNextMonth(month)
  const isInSeasonNextMonth = matchIsInSeason(produce, nextMonth)

  if (!isInSeasonNextMonth) {
    return { label: 'Dernier mois', variant: 'warning' as const }
  }

  const endMonth = getSeasonEndMonth({ produce, fromMonth: month })

  return {
    label: `Jusqu'en ${capitalize(getMonthName(endMonth))}`,
    variant: 'positive' as const
  }
}

type GetDefaultProduceBadgeParams = {
  produce: Produce
  month: Month
}

export function getDefaultProduceBadge({
  produce,
  month
}: GetDefaultProduceBadgeParams) {
  const isInSeason = matchIsInSeason(produce, month)

  if (!isInSeason) {
    return { label: getSeasonRangeLabel(produce), variant: 'neutral' as const }
  }

  return getProduceBadge({ produce, month, section: 'in-season' })
}

type SeasonDisplay = {
  label: string
  detail: string | null
  variant: BadgeVariant
}

type GetSeasonDisplayParams = {
  produce: Produce
  month: Month
  badge: ProduceBadge
}

export function getSeasonDisplay({
  produce,
  month,
  badge
}: GetSeasonDisplayParams): SeasonDisplay {
  if (matchIsInSeasonAllYear(produce)) {
    return {
      label: "Disponible toute l'année",
      detail: null,
      variant: 'positive'
    }
  }

  const intensity = produce.seasons[month]

  if (intensity === 'peak') {
    return {
      label: 'En pleine saison',
      detail: badge.label,
      variant: badge.variant
    }
  }

  if (intensity === 'partial') {
    const previousMonth = getPreviousMonth(month)
    const isInSeasonLastMonth = matchIsInSeason(produce, previousMonth)
    const label = isInSeasonLastMonth ? 'Fin de saison' : 'Début de saison'

    return {
      label,
      detail: badge.label,
      variant: badge.variant
    }
  }

  return {
    label: 'Hors saison',
    detail: badge.label,
    variant: 'neutral'
  }
}
