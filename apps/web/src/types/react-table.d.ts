import type { Month } from '@estcequecestlasaison/shared'
import type { RowData } from '@tanstack/react-table'

declare module '@tanstack/react-table' {
  // oxlint-disable-next-line typescript/consistent-type-definitions -- TanStack Table reads the column meta through interface merging, a type alias cannot merge
  interface ColumnMeta<TData extends RowData, TValue> {
    month: Month
  }
}
