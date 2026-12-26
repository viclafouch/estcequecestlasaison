import {
  type Month,
  type Produce,
  getMonthName,
  getNextMonth
} from '@estcequecestlasaison/shared'
import { ProduceCarousel } from '@/components/produce-carousel'

type GroupedProduce = {
  inSeason: Produce[]
  comingNextMonth: Produce[]
  offSeason: Produce[]
}

type SeasonSectionsProps = {
  grouped: GroupedProduce | undefined
  isError: boolean
  onRetry: () => void
  displayMonth: Month
  categoryLabel: string
  isCurrentMonth: boolean
}

const MONTH_VOWEL_START = /^[aeiouàâéèêëïîôùûü]/iu

const NO_PRODUCE: GroupedProduce = {
  inSeason: [],
  comingNextMonth: [],
  offSeason: []
}

export const SeasonSections = ({
  grouped = NO_PRODUCE,
  isError,
  onRetry,
  displayMonth,
  categoryLabel,
  isCurrentMonth
}: SeasonSectionsProps) => {
  const { inSeason, comingNextMonth, offSeason } = grouped
  const nextMonth = getNextMonth(displayMonth)
  const currentMonthName = getMonthName(displayMonth)
  const nextMonthName = getMonthName(nextMonth)
  const hasMonthVowelStart = MONTH_VOWEL_START.test(currentMonthName)
  const seasonTitle = `En pleine saison d${hasMonthVowelStart ? "'" : 'e '}${currentMonthName}`

  const hasInSeason = inSeason.length > 0
  const hasOffSeason = offSeason.length > 0
  const hasComingNextMonth = isCurrentMonth && comingNextMonth.length > 0

  if (isError) {
    return (
      <div
        role="alert"
        className="flex flex-col items-center gap-2 py-20 text-center"
      >
        <p className="text-lg font-semibold text-gray-900">
          La liste n’a pas pu être chargée
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="focus-ring mt-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white hover:bg-gray-800"
        >
          Réessayer
        </button>
      </div>
    )
  }

  if (!hasInSeason && !hasComingNextMonth && !hasOffSeason) {
    return (
      <div
        // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- an `output` only takes phrasing content, this status holds two paragraphs
        role="status"
        className="flex flex-col items-center gap-2 py-20 text-center"
      >
        <p className="text-lg font-semibold text-gray-900">
          Aucun produit trouvé
        </p>
        <p className="text-sm text-gray-500">
          Essayez avec un autre terme de recherche
        </p>
      </div>
    )
  }

  return (
    <>
      {hasInSeason ? (
        <ProduceCarousel
          title={seasonTitle}
          subtitle={`${categoryLabel} disponibles en ${currentMonthName}`}
          produceList={inSeason}
          month={displayMonth}
          section="in-season"
          priority
          hero
        />
      ) : null}
      {hasComingNextMonth ? (
        <ProduceCarousel
          title={`Nouveautés en ${nextMonthName}`}
          subtitle="Bientôt de saison, à découvrir le mois prochain"
          produceList={comingNextMonth}
          month={nextMonth}
          section="coming-next-month"
        />
      ) : null}
      {hasOffSeason ? (
        <ProduceCarousel
          title="Hors saison"
          subtitle="Pas disponibles en ce moment"
          produceList={offSeason}
          month={displayMonth}
          section="off-season"
        />
      ) : null}
    </>
  )
}
