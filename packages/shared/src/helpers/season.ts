import type { Month, Produce } from '#src/types'
import {
  ALL_MONTHS,
  getNextMonth,
  getPreviousMonth,
  MONTHS_IN_YEAR
} from './date'

function getSeasonIntensity(produce: Produce, month: Month) {
  return produce.seasons[month]
}

export function matchIsInSeason(produce: Produce, month: Month) {
  const intensity = getSeasonIntensity(produce, month)

  return intensity === 'peak' || intensity === 'partial'
}

type FilterProduceByTypeParams = {
  produceList: Produce[]
  type: Produce['type'] | 'all'
}

export function filterProduceByType({
  produceList,
  type
}: FilterProduceByTypeParams) {
  if (type === 'all') {
    return produceList
  }

  return produceList.filter((produce) => {
    return produce.type === type
  })
}

type GroupProduceBySeasonParams = {
  produceList: Produce[]
  currentMonth: Month
}

export function groupProduceBySeason({
  produceList,
  currentMonth
}: GroupProduceBySeasonParams) {
  const nextMonth = getNextMonth(currentMonth)

  return {
    inSeason: produceList.filter((produce) => {
      return matchIsInSeason(produce, currentMonth)
    }),
    comingNextMonth: produceList.filter((produce) => {
      return (
        !matchIsInSeason(produce, currentMonth) &&
        matchIsInSeason(produce, nextMonth)
      )
    }),
    offSeason: produceList.filter((produce) => {
      return (
        !matchIsInSeason(produce, currentMonth) &&
        !matchIsInSeason(produce, nextMonth)
      )
    })
  }
}

type GetArrivingProduceParams = {
  produceList: Produce[]
  month: Month
}

function getArrivingProduce({ produceList, month }: GetArrivingProduceParams) {
  const previousMonth = getPreviousMonth(month)

  return produceList.filter((produce) => {
    const isInSeasonLastMonth = matchIsInSeason(produce, previousMonth)
    const isInSeasonThisMonth = matchIsInSeason(produce, month)

    return !isInSeasonLastMonth && isInSeasonThisMonth
  })
}

type GetLeavingProduceParams = {
  produceList: Produce[]
  month: Month
}

function getLeavingProduce({ produceList, month }: GetLeavingProduceParams) {
  const nextMonth = getNextMonth(month)

  return produceList.filter((produce) => {
    const isInSeasonThisMonth = matchIsInSeason(produce, month)
    const isInSeasonNextMonth = matchIsInSeason(produce, nextMonth)

    return isInSeasonThisMonth && !isInSeasonNextMonth
  })
}

type GetMonthStatsParams = {
  produceList: Produce[]
  month: Month
}

export function getMonthStats({ produceList, month }: GetMonthStatsParams) {
  const inSeason = produceList.filter((produce) => {
    return matchIsInSeason(produce, month)
  })

  const fruits = inSeason.filter((produce) => {
    return produce.type === 'fruit'
  }).length

  const vegetables = inSeason.filter((produce) => {
    return produce.type === 'vegetable'
  }).length

  return {
    fruits,
    vegetables,
    total: fruits + vegetables,
    arriving: getArrivingProduce({ produceList, month }),
    leaving: getLeavingProduce({ produceList, month })
  }
}

function getMonthDistance(from: Month, to: Month) {
  return to >= from ? to - from : MONTHS_IN_YEAR - from + to
}

type GetNextSeasonStartMonthParams = {
  produce: Produce
  fromMonth: Month
}

function getNextSeasonStartMonth({
  produce,
  fromMonth
}: GetNextSeasonStartMonthParams) {
  let current = fromMonth

  for (let step = 0; step < MONTHS_IN_YEAR; step += 1) {
    if (matchIsInSeason(produce, current)) {
      return current
    }

    current = getNextMonth(current)
  }

  return fromMonth
}

type SortProduceByNextSeasonParams = {
  produceList: Produce[]
  month: Month
}

export function sortProduceByNextSeason({
  produceList,
  month
}: SortProduceByNextSeasonParams) {
  const searchStart = getNextMonth(getNextMonth(month))

  const keyed = produceList.map((produce) => {
    const nextSeasonMonth = getNextSeasonStartMonth({
      produce,
      fromMonth: searchStart
    })

    return {
      produce,
      distance: getMonthDistance(searchStart, nextSeasonMonth)
    }
  })

  return keyed
    .toSorted((left, right) => {
      return left.distance - right.distance
    })
    .map(({ produce }) => {
      return produce
    })
}

type SortProduceBySeasonEndParams = {
  produceList: Produce[]
  month: Month
}

type ProduceSortKey = {
  produce: Produce
  isAllYear: boolean
  isNew: boolean
  endDistance: number
}

export function sortProduceBySeasonEnd({
  produceList,
  month
}: SortProduceBySeasonEndParams) {
  const previousMonth = getPreviousMonth(month)

  const keyed: ProduceSortKey[] = produceList.map((produce) => {
    const isAllYear = matchIsInSeasonAllYear(produce)
    const isNew = !matchIsInSeason(produce, previousMonth)
    const endMonth = getSeasonEndMonth({ produce, fromMonth: month })

    return {
      produce,
      isAllYear,
      isNew,
      endDistance: getMonthDistance(month, endMonth)
    }
  })

  return keyed
    .toSorted((left, right) => {
      if (left.isAllYear !== right.isAllYear) {
        return right.isAllYear ? -1 : 1
      }

      if (left.isNew !== right.isNew) {
        return left.isNew ? -1 : 1
      }

      return left.endDistance - right.endDistance
    })
    .map(({ produce }) => {
      return produce
    })
}

export function matchIsInSeasonAllYear(produce: Produce) {
  return ALL_MONTHS.every((month) => {
    return matchIsInSeason(produce, month)
  })
}

type GetSeasonEndMonthParams = {
  produce: Produce
  fromMonth: Month
}

export function getSeasonEndMonth({
  produce,
  fromMonth
}: GetSeasonEndMonthParams) {
  let current = fromMonth

  for (
    let next = getNextMonth(current);
    next !== fromMonth && matchIsInSeason(produce, next);
    next = getNextMonth(current)
  ) {
    current = next
  }

  return current
}

const MAX_ALTERNATIVES = 4

type GetSeasonAlternativesParams = {
  produce: Produce
  month: Month
  allProduce: Produce[]
}

export function getSeasonAlternatives({
  produce,
  month,
  allProduce
}: GetSeasonAlternativesParams) {
  if (matchIsInSeason(produce, month)) {
    return []
  }

  return allProduce
    .filter((item) => {
      return (
        item.id !== produce.id &&
        item.type === produce.type &&
        matchIsInSeason(item, month)
      )
    })
    .toSorted((left, right) => {
      return left.name.localeCompare(right.name, 'fr')
    })
    .slice(0, MAX_ALTERNATIVES)
}
