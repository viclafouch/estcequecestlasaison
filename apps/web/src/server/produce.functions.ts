import { z } from 'zod'
import type { Month } from '@estcequecestlasaison/shared'
import {
  getCalendarData as getCalendarDataShared,
  getGroupedProduce,
  getMonthStatsData as getMonthStatsDataShared,
  getProductBySlug,
  getSearchSuggestions as getSearchSuggestionsShared
} from '@estcequecestlasaison/shared/services'
import { createServerFn } from '@tanstack/react-start'
import { MAX_QUERY_LENGTH } from '@/constants/search'
import { produceJsonLd } from '@/lib/seo'

const LAST_MONTH = 12

function matchIsMonth(value: number): value is Month {
  return Number.isInteger(value) && value >= 1 && value <= LAST_MONTH
}

const searchSuggestionsInputSchema = z.object({
  query: z.string().max(MAX_QUERY_LENGTH)
})

const calendarInputSchema = z.object({
  type: z.enum(['all', 'fruit', 'vegetable'])
})

const slugInputSchema = z.object({
  slug: z.string().min(1).trim().toLowerCase()
})

const monthSchema = z.number().int().min(1).max(LAST_MONTH).refine(matchIsMonth)

const groupedProduceInputSchema = z.object({
  searchQuery: z.string().max(MAX_QUERY_LENGTH),
  category: z.enum(['all', 'fruit', 'vegetable']),
  month: monthSchema
})

const monthStatsInputSchema = z.object({
  month: monthSchema
})

export const getSearchSuggestions = createServerFn({ method: 'GET' })
  .validator(searchSuggestionsInputSchema)
  .handler(({ data }) => {
    return getSearchSuggestionsShared({ query: data.query })
  })

export const getSlugPageData = createServerFn({ method: 'GET' })
  .validator(slugInputSchema)
  .handler(({ data }) => {
    const result = getProductBySlug({ slug: data.slug })

    if (!result) {
      return null
    }

    return {
      ...result,
      jsonLd: produceJsonLd({
        produce: result.produce,
        month: result.currentMonth
      })
    }
  })

export const getGroupedProduceData = createServerFn({ method: 'GET' })
  .validator(groupedProduceInputSchema)
  .handler(({ data }) => {
    return getGroupedProduce({
      searchQuery: data.searchQuery,
      category: data.category,
      month: data.month
    })
  })

export const getMonthStatsData = createServerFn({ method: 'GET' })
  .validator(monthStatsInputSchema)
  .handler(({ data }) => {
    return getMonthStatsDataShared({ month: data.month })
  })

export const getCalendarData = createServerFn({ method: 'GET' })
  .validator(calendarInputSchema)
  .handler(({ data }) => {
    return getCalendarDataShared({ type: data.type })
  })
