import type { Month } from '@estcequecestlasaison/shared'
import type { RowData } from '@tanstack/react-table'

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends RowData, TValue> {
    month: Month
  }
}
