import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import type { Produce } from '@estcequecestlasaison/shared'
import { FlashList, type ListRenderItemInfo } from '@shopify/flash-list'
import { CarouselCard } from '@/components/carousel-card'

type ProduceCarouselProps = {
  title: string
  produceList: Produce[]
  subtitle?: string
}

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
        <View className="w-35 aspect-3/4 rounded-2xl border-continuous overflow-hidden">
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
  }
})
