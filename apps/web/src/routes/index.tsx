import React from 'react'
import { type ProduceType, getCurrentMonth } from '@estcequecestlasaison/shared'
import { useDebouncedValue } from '@tanstack/react-pacer'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import { MonthBar } from '@/components/month-bar'
import { MonthDrawer } from '@/components/month-drawer'
import { SearchBar } from '@/components/search-bar'
import { SeasonSections } from '@/components/season-sections'
import { SiteHeader } from '@/components/site-header'
import { groupedProduceOptions, monthStatsOptions } from '@/constants/queries'
import { MAX_QUERY_LENGTH } from '@/constants/search'
import { seo } from '@/lib/seo'
import { markdownMiddleware } from '@/server/markdown.middleware'

type HomeSearchInput = {
  q?: unknown
}

type HomeSearch = {
  q?: string
}

const CATEGORY_SUBTITLE_LABELS = {
  all: 'Fruits et légumes',
  fruit: 'Fruits',
  vegetable: 'Légumes'
} as const satisfies Record<ProduceType | 'all', string>

const Home = () => {
  const { q } = Route.useSearch()
  const { currentMonth } = Route.useLoaderData()
  const [activeCategory, setActiveCategory] = React.useState<
    ProduceType | 'all'
  >('all')
  const [searchQuery, setSearchQuery] = React.useState(q ?? '')
  const [selectedMonth, setSelectedMonth] = React.useState(currentMonth)
  const [isDrawerOpen, setIsDrawerOpen] = React.useState(false)

  const [debouncedSearch] = useDebouncedValue(searchQuery, { wait: 200 })

  const [lastLoadedMonth, setLastLoadedMonth] = React.useState(selectedMonth)

  const groupedProduceQuery = useQuery({
    ...groupedProduceOptions({
      searchQuery: debouncedSearch,
      category: activeCategory,
      month: selectedMonth
    }),
    placeholderData: keepPreviousData
  })

  if (
    groupedProduceQuery.isSuccess &&
    !groupedProduceQuery.isPlaceholderData &&
    lastLoadedMonth !== selectedMonth
  ) {
    setLastLoadedMonth(selectedMonth)
  }

  const displayMonth = groupedProduceQuery.isPlaceholderData
    ? lastLoadedMonth
    : selectedMonth

  const monthStatsQuery = useQuery({
    ...monthStatsOptions(selectedMonth),
    placeholderData: keepPreviousData
  })

  const isCurrentMonth = selectedMonth === currentMonth
  const categoryLabel = CATEGORY_SUBTITLE_LABELS[activeCategory]

  const handleOpenDrawer = () => {
    setIsDrawerOpen(true)
  }

  return (
    <div className="bg-hero min-h-screen bg-gray-50">
      <SiteHeader
        categoryTabs={{
          activeCategory,
          onCategoryChange: setActiveCategory
        }}
      />
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currentMonth={selectedMonth}
        onMonthClick={handleOpenDrawer}
      />
      <MonthDrawer
        selectedMonth={selectedMonth}
        onMonthChange={setSelectedMonth}
        isOpen={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
        stats={monthStatsQuery.data}
      />
      <main
        id="main-content"
        className="mx-auto max-w-7xl space-y-12 overflow-x-clip px-6 pt-6 pb-24 md:pt-0 md:pb-20"
      >
        <SeasonSections
          isError={groupedProduceQuery.isLoadingError}
          onRetry={() => {
            void groupedProduceQuery.refetch()
          }}
          grouped={groupedProduceQuery.data}
          displayMonth={displayMonth}
          categoryLabel={categoryLabel}
          isCurrentMonth={isCurrentMonth}
        />
      </main>
      <MonthBar
        selectedMonth={selectedMonth}
        onMonthChange={setSelectedMonth}
        onMonthClick={handleOpenDrawer}
      />
    </div>
  )
}

export const Route = createFileRoute('/')({
  server: { middleware: [markdownMiddleware] },
  validateSearch: ({ q }: HomeSearchInput): HomeSearch => {
    return {
      q:
        typeof q === 'string' || typeof q === 'number' || typeof q === 'boolean'
          ? String(q).slice(0, MAX_QUERY_LENGTH)
          : undefined
    }
  },
  loaderDeps: ({ search }) => {
    return { q: search.q }
  },
  loader: async ({ context: { queryClient }, deps: { q } }) => {
    const currentMonth = getCurrentMonth()

    await Promise.all([
      queryClient.query({
        ...groupedProduceOptions({
          searchQuery: q ?? '',
          category: 'all',
          month: currentMonth
        }),
        staleTime: 'static'
      }),
      queryClient.query({
        ...monthStatsOptions(currentMonth),
        staleTime: 'static'
      })
    ])

    return { currentMonth }
  },
  head: () => {
    const headData = seo({
      title: 'Fruits et légumes de saison en France',
      description:
        "Découvrez quels fruits et légumes sont de saison en France. Calendrier interactif mois par mois pour manger local et de saison toute l'année.",
      keywords:
        "fruits de saison, légumes de saison, est-ce que c'est la saison, calendrier fruits et légumes, produits de saison france, manger de saison, fruits et légumes du mois, saison fruits france, saison légumes france, alimentation locale",
      pathname: '/',
      hasMarkdown: true
    })

    return {
      ...headData,
      links: [
        ...headData.links,
        {
          rel: 'preload',
          as: 'image',
          type: 'image/webp',
          href: '/images/background.webp',
          media: '(min-width: 1280px)'
        }
      ]
    }
  },
  component: Home
})
