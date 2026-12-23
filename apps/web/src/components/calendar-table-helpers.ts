import type { Transition } from 'motion/react'
import {
  type Month,
  type Seasons,
  type SeasonStatus,
  ALL_MONTHS,
  getShortMonthName
} from '@estcequecestlasaison/shared'
import { createColumnHelper, type FilterFn } from '@tanstack/react-table'
import type { CalendarItem } from '@/types/calendar'
import { ProductCell, SeasonCell } from './calendar-table-cells'

export type SortOption = 'name' | 'season'

type SortOptionConfig = {
  value: SortOption
  label: string
}

export const SORT_OPTIONS = [
  { value: 'name', label: 'A - Z' },
  { value: 'season', label: 'Saison du mois' }
] as const satisfies readonly SortOptionConfig[]

export const TOTAL_COLUMNS = 1 + ALL_MONTHS.length

const SEASON_PRIORITY = {
  peak: 0,
  partial: 1,
  off: 2
} as const satisfies Record<SeasonStatus, number>

export const SPRING_TRANSITION = {
  type: 'spring',
  stiffness: 500,
  damping: 30
} as const satisfies Transition

export const SPRING_TRANSITION_STIFF = {
  type: 'spring',
  stiffness: 500,
  damping: 50
} as const satisfies Transition

export function getSeasonType(seasons: Seasons, month: Month) {
  return seasons[month] ?? 'off'
}

type SortProduceListParams = {
  produceList: CalendarItem[]
  currentMonth: Month
  sortOption: SortOption
}

export function sortProduceList({
  produceList,
  currentMonth,
  sortOption
}: SortProduceListParams) {
  if (sortOption === 'name') {
    return produceList
  }

  return produceList.toSorted((itemA, itemB) => {
    const seasonA = getSeasonType(itemA.seasons, currentMonth)
    const seasonB = getSeasonType(itemB.seasons, currentMonth)
    const priorityDiff = SEASON_PRIORITY[seasonA] - SEASON_PRIORITY[seasonB]

    if (priorityDiff !== 0) {
      return priorityDiff
    }

    return itemA.name.localeCompare(itemB.name, 'fr')
  })
}

export const globalFilterFn: FilterFn<CalendarItem> = (
  row,
  _columnId,
  filterValue
) => {
  return row
    .getValue<string>('name')
    .toLowerCase()
    .includes(String(filterValue).toLowerCase().trim())
}

const columnHelper = createColumnHelper<CalendarItem>()

export function buildColumns() {
  const productColumn = columnHelper.accessor('name', {
    enableGlobalFilter: true,
    header: () => {
      return 'Produit'
    },
    cell: ProductCell
  })

  const monthColumns = ALL_MONTHS.map((month) => {
    return columnHelper.accessor(
      (row) => {
        return getSeasonType(row.seasons, month)
      },
      {
        id: `month-${month}`,
        meta: { month },
        enableGlobalFilter: false,
        header: () => {
          return getShortMonthName(month)
        },
        cell: SeasonCell
      }
    )
  })

  return [productColumn, ...monthColumns]
}
