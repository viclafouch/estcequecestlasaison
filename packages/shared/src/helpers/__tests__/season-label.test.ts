import { describe, expect, it } from 'vitest'
import type { Month, Produce } from '#src/types'
import {
  getDefaultProduceBadge,
  getSeasonDisplay,
  getSeasonRangeLabel
} from '../season-label'

const APPLE: Produce = {
  id: 'apple',
  slug: 'pomme',
  name: 'Pomme',
  type: 'fruit',
  icon: 'apple',
  seasons: {},
  nutrition: { calories: 52, vitamins: ['C'], benefits: '' },
  conservation: '',
  buyingTip: '',
  origin: ''
}

const JUNE_TO_SEPTEMBER: Produce['seasons'] = {
  6: 'partial',
  7: 'peak',
  8: 'peak',
  9: 'partial'
}

const ALL_YEAR: Produce['seasons'] = {
  1: 'partial',
  2: 'partial',
  3: 'partial',
  4: 'partial',
  5: 'partial',
  6: 'peak',
  7: 'peak',
  8: 'peak',
  9: 'peak',
  10: 'peak',
  11: 'partial',
  12: 'partial'
}

const JANUARY = 1
const MARCH = 3
const JUNE = 6
const JULY = 7
const SEPTEMBER = 9

const displayOf = (seasons: Produce['seasons'], month: Month) => {
  const produce = { ...APPLE, seasons }

  return getSeasonDisplay({
    produce,
    month,
    badge: getDefaultProduceBadge({ produce, month })
  })
}

describe('getSeasonDisplay', () => {
  it('gives no detail to a produce available all year', () => {
    expect(displayOf(ALL_YEAR, MARCH)).toStrictEqual({
      label: "Disponible toute l'année",
      detail: null,
      variant: 'positive'
    })
  })

  it('names the last month while the season is at its peak', () => {
    expect(displayOf(JUNE_TO_SEPTEMBER, JULY)).toStrictEqual({
      label: 'En pleine saison',
      detail: "Jusqu'en Septembre",
      variant: 'positive'
    })
  })

  it('calls the first partial month the start of the season', () => {
    expect(displayOf(JUNE_TO_SEPTEMBER, JUNE)).toStrictEqual({
      label: 'Début de saison',
      detail: 'Nouveau',
      variant: 'positive'
    })
  })

  it('calls the last partial month the end of the season', () => {
    expect(displayOf(JUNE_TO_SEPTEMBER, SEPTEMBER)).toStrictEqual({
      label: 'Fin de saison',
      detail: 'Dernier mois',
      variant: 'warning'
    })
  })

  it('gives the range of the season out of season', () => {
    expect(displayOf(JUNE_TO_SEPTEMBER, JANUARY)).toStrictEqual({
      label: 'Hors saison',
      detail: 'Juin à Septembre',
      variant: 'neutral'
    })
  })
})

describe('getSeasonRangeLabel', () => {
  it('names a season that never stops', () => {
    expect(getSeasonRangeLabel({ ...APPLE, seasons: ALL_YEAR })).toBe(
      "Toute l'année"
    )
  })
})
