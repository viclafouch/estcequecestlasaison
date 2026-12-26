import React from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { type Month, getMonthName } from '@estcequecestlasaison/shared'
import { SEASON_STATUS_LABELS } from '@estcequecestlasaison/shared/season-label'
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  useReactTable
} from '@tanstack/react-table'
import { INSTANT_TRANSITION } from '@/constants/animation'
import type { CalendarItem } from '@/types/calendar'
import { PrintLegend, SeasonLegend } from './calendar-legend'
import {
  buildColumns,
  getSeasonType,
  globalFilterFn,
  SORT_OPTIONS,
  type SortOption,
  sortProduceList,
  SPRING_TRANSITION,
  SPRING_TRANSITION_STIFF,
  TOTAL_COLUMNS
} from './calendar-table-helpers'
import { CalendarToolbar } from './calendar-toolbar'

const MONTH_LIFT_PX = 2

type CalendarTableProps = {
  produceList: CalendarItem[]
  currentMonth: Month
}

export const CalendarTable = ({
  produceList,
  currentMonth
}: CalendarTableProps) => {
  const [globalFilter, setGlobalFilter] = React.useState('')
  const [sortOption, setSortOption] = React.useState<SortOption>('name')
  const [selectedMonth, setSelectedMonth] = React.useState<Month | null>(null)
  const isReducedMotion = useReducedMotion()

  const hasSelectedMonth = selectedMonth !== null
  const effectiveSortMonth = selectedMonth ?? currentMonth
  const effectiveSortOption = hasSelectedMonth ? 'season' : sortOption

  const sortedData = React.useMemo(() => {
    return sortProduceList({
      produceList,
      currentMonth: effectiveSortMonth,
      sortOption: effectiveSortOption
    })
  }, [produceList, effectiveSortMonth, effectiveSortOption])

  const columns = React.useMemo(() => {
    return buildColumns()
  }, [])

  // oxlint-disable-next-line react/incompatible-library -- TanStack Table 8 returns functions that cannot be memoized, and this app does not run the React Compiler
  const table = useReactTable({
    data: sortedData,
    columns,
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn,
    getRowId: (row) => {
      return row.slug
    },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel()
  })

  const { rows } = table.getRowModel()
  const hasNoResults = rows.length === 0
  const isFiltered = rows.length !== produceList.length

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setGlobalFilter(event.target.value)
  }

  const handleSortChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedOption = SORT_OPTIONS.find((option) => {
      return option.value === event.target.value
    })

    if (selectedOption) {
      setSortOption(selectedOption.value)
    }
  }

  const handleClearSelectedMonth = () => {
    setSelectedMonth(null)
  }

  const handleMonthToggle = (month: Month) => {
    setSelectedMonth((prev) => {
      return prev === month ? null : month
    })
  }

  return (
    <div>
      <CalendarToolbar
        globalFilter={globalFilter}
        sortOption={sortOption}
        selectedMonth={selectedMonth}
        onSearchChange={handleSearchChange}
        onSortChange={handleSortChange}
        onClearSelectedMonth={handleClearSelectedMonth}
      />
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        {hasNoResults
          ? 'Aucun produit trouvé'
          : `${rows.length} produits affichés sur ${produceList.length}`}
      </span>
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white print:overflow-visible print:rounded-none print:border-none">
        <section
          className="overflow-auto max-h-[calc(100vh-13rem)] md:max-h-[calc(100vh-11rem)] print:overflow-visible print:max-h-none"
          // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- the keyboard scrolls the region only once it takes the focus
          tabIndex={0}
          aria-label="Tableau du calendrier, défilable horizontalement"
        >
          <table
            aria-describedby="calendar-legend"
            className="w-full min-w-175 border-collapse text-sm"
          >
            <caption className="sr-only">Calendrier de saisonnalité</caption>
            <thead className="sticky top-0 z-30 print:static">
              {table.getHeaderGroups().map((headerGroup) => {
                return (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => {
                      const month = header.column.columnDef.meta?.month

                      if (month === undefined) {
                        return (
                          <th
                            key={header.id}
                            scope="col"
                            className="sticky left-0 z-40 w-28 min-w-28 bg-gray-50 py-3 pr-2 pl-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-600 md:w-auto md:min-w-0 md:px-4 print:static"
                          >
                            {flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                          </th>
                        )
                      }

                      const isCurrentMonth = month === currentMonth
                      const isSelectedMonth = month === selectedMonth
                      const isHighlightedAsCurrent =
                        isCurrentMonth && !hasSelectedMonth
                      const shouldShowIndicator =
                        isHighlightedAsCurrent || isSelectedMonth

                      return (
                        <th
                          key={header.id}
                          scope="col"
                          data-current={isHighlightedAsCurrent || undefined}
                          data-selected={isSelectedMonth || undefined}
                          className="bg-gray-50 py-3 text-center text-xs font-semibold uppercase tracking-wide text-gray-600 data-current:bg-active-50 data-current:text-active-700 data-selected:bg-active-50 data-selected:text-active-700"
                        >
                          <button
                            type="button"
                            onClick={() => {
                              handleMonthToggle(month)
                            }}
                            aria-pressed={isSelectedMonth}
                            aria-label={`Filtrer par ${getMonthName(month)}`}
                            className="focus-ring inline-flex min-h-11 min-w-11 cursor-pointer flex-col items-center justify-center gap-1 rounded-sm"
                          >
                            <motion.span
                              animate={
                                isReducedMotion
                                  ? undefined
                                  : {
                                      y: shouldShowIndicator
                                        ? -MONTH_LIFT_PX
                                        : 0
                                    }
                              }
                              transition={
                                isReducedMotion
                                  ? INSTANT_TRANSITION
                                  : SPRING_TRANSITION
                              }
                            >
                              {flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                            </motion.span>
                            {shouldShowIndicator ? (
                              <motion.span
                                layoutId="calendar-month-indicator"
                                data-selected={isSelectedMonth || undefined}
                                className="size-1 rounded-full bg-active-500"
                                aria-hidden="true"
                                transition={
                                  isReducedMotion
                                    ? INSTANT_TRANSITION
                                    : SPRING_TRANSITION_STIFF
                                }
                              />
                            ) : null}
                          </button>
                        </th>
                      )
                    })}
                  </tr>
                )
              })}
            </thead>
            <tbody>
              {rows.map((row) => {
                return (
                  <tr
                    key={row.id}
                    className="group border-t border-gray-100 transition-colors hover:bg-gray-50"
                  >
                    {row.getVisibleCells().map((cell) => {
                      const month = cell.column.columnDef.meta?.month

                      if (month === undefined) {
                        return (
                          <th
                            key={cell.id}
                            scope="row"
                            className="sticky left-0 z-10 w-28 min-w-28 bg-white py-2 pr-2 pl-3 text-left font-normal shadow-[2px_0_4px_-2px_rgba(0,0,0,0.05)] transition-colors group-hover:bg-gray-50 md:w-auto md:min-w-0 md:py-2.5 md:px-4 print:static print:shadow-none"
                          >
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </th>
                        )
                      }

                      const seasonType = getSeasonType(
                        row.original.seasons,
                        month
                      )
                      const isCurrentMonth = month === currentMonth
                      const isSelectedMonth = month === selectedMonth
                      const isHighlightedAsCurrent =
                        isCurrentMonth && !hasSelectedMonth

                      return (
                        <td
                          key={cell.id}
                          data-season={seasonType}
                          data-current={isHighlightedAsCurrent || undefined}
                          data-selected={isSelectedMonth || undefined}
                          className="py-2 text-center md:py-2.5 data-current:bg-active-50/50 data-selected:bg-active-50/50"
                          aria-label={SEASON_STATUS_LABELS[seasonType]}
                        >
                          {flexRender(
                            cell.column.columnDef.cell,
                            cell.getContext()
                          )}
                        </td>
                      )
                    })}
                  </tr>
                )
              })}
              {hasNoResults ? (
                <tr>
                  <td
                    colSpan={TOTAL_COLUMNS}
                    className="py-12 text-center text-sm text-gray-600"
                  >
                    Aucun produit trouvé
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </section>
        <div className="sticky bottom-0 flex items-center justify-between gap-4 border-t border-gray-200 bg-white px-4 py-3 rounded-b-xl print:static print:rounded-none print:border-none">
          <SeasonLegend />
          {isFiltered ? (
            <span
              className="shrink-0 text-xs tabular-nums text-gray-600 print:hidden"
              aria-label={`${rows.length} produits affichés sur ${produceList.length}`}
            >
              {rows.length}&nbsp;/&nbsp;{produceList.length}
            </span>
          ) : null}
        </div>
      </div>
      <PrintLegend />
    </div>
  )
}
