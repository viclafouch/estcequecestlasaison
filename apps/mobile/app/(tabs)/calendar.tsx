import React from 'react'
import { Keyboard, Pressable, Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Button } from 'heroui-native/button'
import { SearchField } from 'heroui-native/search-field'
import { Tabs } from 'heroui-native/tabs'
import { cn } from 'heroui-native/utils'
import {
  getCurrentMonth,
  matchTextIncludes,
  type SeasonStatus
} from '@estcequecestlasaison/shared'
import { getCalendarData } from '@estcequecestlasaison/shared/services'
import {
  FlashList,
  type FlashListRef,
  type ListRenderItemInfo
} from '@shopify/flash-list'
import { useDebouncedValue } from '@tanstack/react-pacer'
import { CalendarRow } from '@/components/calendar-row'
import { CATEGORIES, type CategoryFilter } from '@/constants/categories'
import { FIXED_BOX_FONT_SCALE } from '@/constants/font-scale'
import { SEASON_DOT_STYLES } from '@/constants/season'
import { StyledIonicons } from '@/constants/styled'
import { announceOnIos } from '@/utils/announce'

type CalendarProduce = ReturnType<typeof getCalendarData>['produceList'][number]

type SortMode = 'alpha' | 'months'

const DEBOUNCE_WAIT = 150

const ItemSeparator = () => {
  return <View className="mx-4 h-px bg-gray-100" />
}

const keyExtractor = (item: CalendarProduce) => {
  return item.slug
}

type LegendItem = {
  status: SeasonStatus
  style: (typeof SEASON_DOT_STYLES)[SeasonStatus]
}

const LEGEND_ITEMS = [
  { status: 'peak', style: SEASON_DOT_STYLES.peak },
  { status: 'partial', style: SEASON_DOT_STYLES.partial },
  { status: 'off', style: SEASON_DOT_STYLES.off }
] as const satisfies readonly LegendItem[]

const renderLegendItem = (item: LegendItem) => {
  return (
    <View key={item.status} className="flex-row items-center gap-2">
      <View
        className={cn('w-2.5 h-2.5', item.style.className)}
        importantForAccessibility="no"
      />
      <Text
        className="text-xs text-gray-500"
        maxFontSizeMultiplier={FIXED_BOX_FONT_SCALE}
      >
        {item.style.label}
      </Text>
    </View>
  )
}

const Legend = () => {
  return (
    <View className="flex-row flex-wrap items-center gap-x-4 px-4 pb-2">
      {LEGEND_ITEMS.map(renderLegendItem)}
    </View>
  )
}

const SCROLL_TOP_THRESHOLD = 2

const DISABLE_MAINTAIN_POSITION = { disabled: true } as const satisfies {
  disabled: boolean
}

const handleDismissKeyboard = () => {
  Keyboard.dismiss()
}

const CalendarScreen = () => {
  const insets = useSafeAreaInsets()
  const currentMonth = getCurrentMonth()
  const listRef = React.useRef<FlashListRef<CalendarProduce>>(null)
  const scrollOffsetRef = React.useRef(0)
  const [searchQuery, setSearchQuery] = React.useState('')
  const [debouncedQuery] = useDebouncedValue(searchQuery, {
    wait: DEBOUNCE_WAIT
  })
  const [category, setCategory] = React.useState<CategoryFilter>('all')
  const [sortBy, setSortBy] = React.useState<SortMode>('alpha')

  const renderItem = React.useCallback(
    ({ item }: ListRenderItemInfo<CalendarProduce>) => {
      return (
        <CalendarRow
          slug={item.slug}
          name={item.name}
          seasons={item.seasons}
          currentMonth={currentMonth}
        />
      )
    },
    [currentMonth]
  )

  const { produceList } = React.useMemo(() => {
    return getCalendarData({ type: category })
  }, [category])

  const query = debouncedQuery.trim()
  const hasQuery = query.length > 0

  const filtered = React.useMemo(() => {
    if (!hasQuery) {
      return produceList
    }

    return produceList.filter((item) => {
      return matchTextIncludes(item.name, query)
    })
  }, [produceList, hasQuery, query])

  const sorted = React.useMemo(() => {
    if (sortBy !== 'months') {
      return filtered
    }

    return filtered
      .map((item) => {
        return { item, seasonCount: Object.keys(item.seasons).length }
      })
      .toSorted((left, right) => {
        return right.seasonCount - left.seasonCount
      })
      .map(({ item }) => {
        return item
      })
  }, [filtered, sortBy])

  const hasNoResults = hasQuery && sorted.length === 0
  const emptyText = `Aucun résultat pour « ${debouncedQuery.trim()} »`

  React.useEffect(() => {
    if (hasNoResults) {
      announceOnIos(emptyText)
    }
  }, [hasNoResults, emptyText])

  const scrollToTopIfNeeded = () => {
    if (scrollOffsetRef.current > SCROLL_TOP_THRESHOLD) {
      listRef.current?.scrollToTop()
    }
  }

  const handleScroll = (event: {
    nativeEvent: { contentOffset: { y: number } }
  }) => {
    scrollOffsetRef.current = event.nativeEvent.contentOffset.y
  }

  const handleCategoryChange = (value: string) => {
    const selectedCategory = CATEGORIES.find((categoryOption) => {
      return categoryOption.value === value
    })

    if (selectedCategory) {
      setCategory(selectedCategory.value)
    }

    scrollToTopIfNeeded()
  }

  const handleToggleSort = () => {
    setSortBy((current) => {
      return current === 'alpha' ? 'months' : 'alpha'
    })
    scrollToTopIfNeeded()
  }

  return (
    <View
      className="flex-1 bg-white"
      style={{
        paddingTop: insets.top,
        paddingLeft: insets.left,
        paddingRight: insets.right
      }}
    >
      <SearchField
        value={searchQuery}
        onChange={setSearchQuery}
        className="mx-4 mt-2"
      >
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input
            variant="secondary"
            placeholder="Rechercher..."
            autoCorrect={false}
            autoCapitalize="none"
            accessibilityLabel="Rechercher un produit"
            accessibilityHint="Filtrer la liste par nom"
          />
          <SearchField.ClearButton
            hitSlop={10}
            accessibilityLabel="Effacer la recherche"
          />
        </SearchField.Group>
      </SearchField>
      <View className="flex-row flex-wrap items-center justify-between px-4 py-3 gap-2">
        <Tabs
          value={category}
          onValueChange={handleCategoryChange}
          variant="primary"
        >
          <Tabs.List>
            <Tabs.Indicator />
            {CATEGORIES.map((categoryOption) => {
              return (
                <Tabs.Trigger
                  key={categoryOption.value}
                  value={categoryOption.value}
                  accessibilityLabel={categoryOption.label}
                >
                  <Tabs.Label maxFontSizeMultiplier={FIXED_BOX_FONT_SCALE}>
                    {categoryOption.label}
                  </Tabs.Label>
                </Tabs.Trigger>
              )
            })}
          </Tabs.List>
        </Tabs>
        <Button
          variant="ghost"
          size="sm"
          hitSlop={2}
          onPress={handleToggleSort}
          accessibilityLabel={
            sortBy === 'alpha' ? 'Tri alphabétique' : 'Tri par mois de saison'
          }
          accessibilityHint="Basculer entre tri alphabétique et tri par nombre de mois"
        >
          <StyledIonicons
            name={sortBy === 'alpha' ? 'text-outline' : 'leaf-outline'}
            size={14}
            className="text-default-foreground"
          />
          <Button.Label>{sortBy === 'alpha' ? 'A-Z' : 'Saison'}</Button.Label>
        </Button>
      </View>
      <Legend />
      <View className="h-px bg-gray-100" />
      {hasNoResults ? (
        <Pressable
          className="flex-1 items-center justify-center px-8"
          onPress={handleDismissKeyboard}
          accessibilityLiveRegion="assertive"
        >
          <Text className="text-base text-gray-500 text-center">
            {emptyText}
          </Text>
        </Pressable>
      ) : (
        <FlashList
          ref={listRef}
          data={sorted}
          onScroll={handleScroll}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          ItemSeparatorComponent={ItemSeparator}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          maintainVisibleContentPosition={DISABLE_MAINTAIN_POSITION}
          contentInsetAdjustmentBehavior="automatic"
          accessibilityRole="list"
        />
      )}
    </View>
  )
}

export default CalendarScreen
