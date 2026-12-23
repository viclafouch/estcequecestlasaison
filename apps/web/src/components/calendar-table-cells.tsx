import type { SeasonStatus } from '@estcequecestlasaison/shared'
import { Link } from '@tanstack/react-router'
import type { CellContext } from '@tanstack/react-table'
import { SEASON_DOT_STYLES } from '@/constants/season'
import type { CalendarItem } from '@/types/calendar'
import { getProduceImageSrc } from '@/utils/produce-image'

const SEASON_DOT_CLASSES = {
  peak: `inline-block size-2.5 ${SEASON_DOT_STYLES.peak.className}`,
  partial: `inline-block size-2.5 ${SEASON_DOT_STYLES.partial.className}`,
  off: `inline-block size-1.5 ${SEASON_DOT_STYLES.off.className}`
} as const satisfies Record<SeasonStatus, string>

type ProductCellProps = CellContext<CalendarItem, string>

export const ProductCell = ({ row }: ProductCellProps) => {
  return (
    <Link
      to="/$slug"
      params={{ slug: row.original.slug }}
      className="focus-ring inline-flex min-h-11 items-center gap-2 rounded-sm text-gray-900 hover:text-primary-600 md:gap-3"
    >
      <img
        src={getProduceImageSrc(row.original.slug)}
        alt=""
        width={32}
        height={32}
        loading="lazy"
        decoding="async"
        className="hidden size-8 shrink-0 rounded-full object-cover md:block print:hidden"
      />
      <span className="truncate text-xs font-medium md:text-sm">
        {row.original.name}
      </span>
    </Link>
  )
}

type SeasonCellProps = CellContext<CalendarItem, SeasonStatus>

export const SeasonCell = ({ getValue }: SeasonCellProps) => {
  return <span className={SEASON_DOT_CLASSES[getValue()]} aria-hidden="true" />
}
