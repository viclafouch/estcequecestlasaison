import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import type { Produce } from '@estcequecestlasaison/shared'
import { FlashList, type ListRenderItemInfo } from '@shopify/flash-list'
import { CarouselCard } from '@/components/carousel-card'
import { squircle } from '@/constants/styles'

type ProduceCarouselProps = {
  title: string
  produceList: Produce[]
  subtitle?: string
}

const CAROUSEL_CARD_WIDTH = 140
const CAROUSEL_CARD_ASPECT_RATIO = 0.75

const ItemSeparator = () => {
  return <View className="w-3" importantForAccessibility="no" />
}

const keyExtractor = (item: Produce) => {
  return item.id
}

export const ProduceCarousel = ({
  title,
  subtitle,
  produceList
}: ProduceCarouselProps) => {
  const renderItem = React.useCallback(
    ({ item }: ListRenderItemInfo<Produce>) => {
      return (
        <View style={[styles.cardWrapper, squircle]}>
          <CarouselCard slug={item.slug} name={item.name} />
        </View>
      )
    },
    []
  )

  if (produceList.length === 0) {
    return null
  }

  return (
    <View className="gap-3">
      <View className="px-4">
        <Text
          className="text-lg font-bold text-black"
          accessibilityRole="header"
        >
          {title} ({produceList.length})
        </Text>
        {subtitle ? (
          <Text className="text-sm text-gray-500 mt-0.5">{subtitle}</Text>
        ) : null}
      </View>
      <FlashList
        data={produceList}
        renderItem={renderItem}
        horizontal
        showsHorizontalScrollIndicator={false}
        ItemSeparatorComponent={ItemSeparator}
        contentContainerStyle={styles.listContent}
        keyExtractor={keyExtractor}
        accessibilityRole="list"
      />
    </View>
  )
}

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: 16
  },
  cardWrapper: {
    width: CAROUSEL_CARD_WIDTH,
    aspectRatio: CAROUSEL_CARD_ASPECT_RATIO,
    borderRadius: 16,
    overflow: 'hidden'
  }
})
