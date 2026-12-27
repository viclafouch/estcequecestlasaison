import { describe, expect, it } from 'vitest'
import { ALL_MONTHS, getShortMonthName } from '../date'

describe('getShortMonthName', () => {
  it('gives each month its own label', () => {
    const labels = ALL_MONTHS.map(getShortMonthName)

    expect(new Set(labels).size).toBe(ALL_MONTHS.length)
  })
})
