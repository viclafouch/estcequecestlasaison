import React from 'react'
import { Text, View, type ViewStyle } from 'react-native'
import { useAnimatedRef, useScrollOffset } from 'react-native-reanimated'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useFocusEffect } from 'expo-router'
import {
  getCurrentMonth,
  getMonthName,
  type Month,
  type Produce
} from '@estcequecestlasaison/shared'
import { getGroupedProduce } from '@estcequecestlasaison/shared/services'
import {
  FlashList,
  type FlashListRef,
  type ListRenderItemInfo
} from '@shopify/flash-list'
import { BentoGrid } from '@/components/bento-grid'
import { CompactProduceCard } from '@/components/compact-produce-card'
import { FaqSection } from '@/components/faq-section'
import { MonthBottomSheet } from '@/components/month-bottom-sheet'
import { BENTO_GRID_HEIGHT } from '@/constants/bento-grid'
import type { CategoryFilter } from '@/constants/categories'
import { getLastViewedSlug } from '@/utils/last-viewed'

const LIST_CONTENT_STYLE = {
  paddingTop: BENTO_GRID_HEIGHT,
  paddingHorizontal: 16,
  paddingBottom: 32
} as const satisfies ViewStyle

const DISABLE_MAINTAIN_POSITION = { disabled: true } as const satisfies {
  disabled: boolean
}

const keyExtractor = (item: Produce) => {
  return item.id
}

const ListEmpty = () => {
  return (
    <View className="flex-1 items-center justify-center px-8 py-16">
      <Text className="text-base text-gray-500 text-center">
        Aucun produit trouvé pour cette catégorie.
      </Text>
    </View>
  )
}

const deriveCategoryFilter = (
  isFruitEnabled: boolean,
  isVegetableEnabled: boolean
): CategoryFilter => {
  if (isFruitEnabled && isVegetableEnabled) {
    return 'all'
  }

  if (isFruitEnabled) {
    return 'fruit'
  }

  return 'vegetable'
}

const HomeScreen = () => {
  const insets = useSafeAreaInsets()
  const [isFruitEnabled, setIsFruitEnabled] = React.useState(true)
  const [isVegetableEnabled, setIsVegetableEnabled] = React.useState(true)
  const [selectedMonth, setSelectedMonth] =
    React.useState<Month>(getCurrentMonth())
  const [isBottomSheetOpen, setIsBottomSheetOpen] = React.useState(false)
  const [lastViewedSlug, setLastViewedSlug] = React.useState(() => {
    return getLastViewedSlug()
  })

  const listRef = useAnimatedRef<FlashListRef<Produce>>()
  const scrollY = useScrollOffset(listRef)

  const scrollToTop = React.useCallback(() => {
    listRef.current?.scrollToTop({ animated: false })
  }, [listRef])

  const activeCategory = deriveCategoryFilter(
    isFruitEnabled,
    isVegetableEnabled
  )

  const { inSeason } = React.useMemo(() => {
    return getGroupedProduce({
      searchQuery: '',
      category: activeCategory,
      month: selectedMonth
    })
  }, [activeCategory, selectedMonth])

  const fallbackProduce = React.useMemo(() => {
    return getGroupedProduce({
      searchQuery: '',
      category: 'all',
      month: selectedMonth
    }).inSeason[0]
  }, [selectedMonth])

  const monthName = getMonthName(selectedMonth)

  useFocusEffect(
    React.useCallback(() => {
      setLastViewedSlug(getLastViewedSlug())
    }, [])
  )

  const renderItem = React.useCallback(
    ({ item }: ListRenderItemInfo<Produce>) => {
      return (
        <View className="px-1.5 pb-3">
          <CompactProduceCard produce={item} month={selectedMonth} />
        </View>
      )
    },
    [selectedMonth]
  )

  const handleFruitToggle = React.useCallback(() => {
    if (isVegetableEnabled) {
      setIsFruitEnabled((prev) => {
        return !prev
      })
      scrollToTop()
    }
  }, [isVegetableEnabled, scrollToTop])

  const handleVegetableToggle = React.useCallback(() => {
    if (isFruitEnabled) {
      setIsVegetableEnabled((prev) => {
        return !prev
      })
      scrollToTop()
    }
  }, [isFruitEnabled, scrollToTop])

  const handleMonthChange = (month: Month) => {
    setSelectedMonth(month)
    scrollToTop()
  }

  const handleOpenBottomSheet = React.useCallback(() => {
    setIsBottomSheetOpen(true)
  }, [])

  const handleCloseBottomSheet = React.useCallback(() => {
    setIsBottomSheetOpen(false)
  }, [])

  const listFooter = React.useMemo(() => {
    return inSeason.length > 0 ? <FaqSection /> : null
  }, [inSeason.length])

  return (
    <View
      className="flex-1 bg-white"
      style={{
        paddingTop: insets.top,
        paddingLeft: insets.left,
        paddingRight: insets.right
      }}
    >
      <View className="flex-1 overflow-hidden">
        <FlashList
          ref={listRef}
          data={inSeason}
          renderItem={renderItem}
          numColumns={2}
          keyExtractor={keyExtractor}
          ListEmptyComponent={ListEmpty}
          ListFooterComponent={listFooter}
          contentContainerStyle={LIST_CONTENT_STYLE}
          contentInsetAdjustmentBehavior="automatic"
          maintainVisibleContentPosition={DISABLE_MAINTAIN_POSITION}
        />
        <BentoGrid
          scrollY={scrollY}
          lastViewedSlug={lastViewedSlug}
          fallbackProduce={fallbackProduce}
          monthName={monthName}
          isFruitEnabled={isFruitEnabled}
          isVegetableEnabled={isVegetableEnabled}
          onFruitToggle={handleFruitToggle}
          onVegetableToggle={handleVegetableToggle}
          onMonthPress={handleOpenBottomSheet}
        />
      </View>
      <MonthBottomSheet
        selectedMonth={selectedMonth}
        onMonthChange={handleMonthChange}
        isOpen={isBottomSheetOpen}
        onClose={handleCloseBottomSheet}
      />
    </View>
  )
}

export default HomeScreen
