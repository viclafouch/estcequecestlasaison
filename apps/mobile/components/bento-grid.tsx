import React from 'react'
import { StyleSheet, View } from 'react-native'
import Animated, {
  Extrapolation,
  interpolate,
  type SharedValue,
  useAnimatedStyle
} from 'react-native-reanimated'
import type { Produce } from '@estcequecestlasaison/shared'
import { CategoryToggleWidget } from '@/components/category-toggle-widget'
import { LastViewedWidget } from '@/components/last-viewed-widget'
import { MonthWidget } from '@/components/month-widget'
import {
  BENTO_GRID_HEIGHT,
  GRID_TOTAL_HEIGHT,
  WIDGET_GAP
} from '@/constants/bento-grid'

type BentoGridProps = {
  lastViewedSlug: string | null
  fallbackProduce: Produce | undefined
  monthName: string
  isFruitEnabled: boolean
  isVegetableEnabled: boolean
  onFruitToggle: () => void
  onVegetableToggle: () => void
  onMonthPress: () => void
  scrollY: SharedValue<number>
}

const SCROLL_START_OFFSET = 250
const SCROLL_COLLAPSE_DISTANCE = 80

const LEFT_COLUMN_FADE_RATIO = 0.8
const RIGHT_COLUMN_FADE_RATIO = 0.5
const LEFT_COLUMN_FADE_DISTANCE =
  SCROLL_COLLAPSE_DISTANCE * LEFT_COLUMN_FADE_RATIO
const RIGHT_COLUMN_FADE_DISTANCE =
  SCROLL_COLLAPSE_DISTANCE * RIGHT_COLUMN_FADE_RATIO
const LEFT_COLUMN_TRANSLATE_OFFSET = -10
const RIGHT_COLUMN_TRANSLATE_OFFSET = -20

type UseColumnFadeParams = {
  scrollY: SharedValue<number>
  fadeDistance: number
  translateOffset: number
}

const useColumnFade = ({
  scrollY,
  fadeDistance,
  translateOffset
}: UseColumnFadeParams) => {
  return useAnimatedStyle(() => {
    const scrollRange = [
      SCROLL_START_OFFSET,
      SCROLL_START_OFFSET + fadeDistance
    ]

    return {
      opacity: interpolate(
        scrollY.get(),
        scrollRange,
        [1, 0],
        Extrapolation.CLAMP
      ),
      transform: [
        {
          translateY: interpolate(
            scrollY.get(),
            scrollRange,
            [0, translateOffset],
            Extrapolation.CLAMP
          )
        }
      ]
    }
  })
}

export const BentoGrid = React.memo(
  ({
    lastViewedSlug,
    fallbackProduce,
    monthName,
    isFruitEnabled,
    isVegetableEnabled,
    onFruitToggle,
    onVegetableToggle,
    onMonthPress,
    scrollY
  }: BentoGridProps) => {
    const containerStyle = useAnimatedStyle(() => {
      return {
        transform: [
          {
            translateY: interpolate(
              scrollY.get(),
              [
                SCROLL_START_OFFSET,
                SCROLL_START_OFFSET + SCROLL_COLLAPSE_DISTANCE
              ],
              [0, -BENTO_GRID_HEIGHT],
              Extrapolation.CLAMP
            )
          }
        ]
      }
    })

    const leftColumnStyle = useColumnFade({
      scrollY,
      fadeDistance: LEFT_COLUMN_FADE_DISTANCE,
      translateOffset: LEFT_COLUMN_TRANSLATE_OFFSET
    })

    const rightColumnStyle = useColumnFade({
      scrollY,
      fadeDistance: RIGHT_COLUMN_FADE_DISTANCE,
      translateOffset: RIGHT_COLUMN_TRANSLATE_OFFSET
    })

    return (
      <Animated.View style={[styles.header, containerStyle]}>
        <View className="bg-white px-5.5 pt-2 pb-3">
          <View className="flex-row gap-3">
            <Animated.View style={[styles.leftColumn, leftColumnStyle]}>
              <LastViewedWidget
                slug={lastViewedSlug}
                fallbackProduce={fallbackProduce}
              />
            </Animated.View>
            <Animated.View style={[styles.rightColumn, rightColumnStyle]}>
              <CategoryToggleWidget
                label="Fruits"
                icon="nutrition-outline"
                isEnabled={isFruitEnabled}
                onToggle={onFruitToggle}
              />
              <CategoryToggleWidget
                label="Légumes"
                icon="leaf-outline"
                isEnabled={isVegetableEnabled}
                onToggle={onVegetableToggle}
              />
              <MonthWidget monthName={monthName} onPress={onMonthPress} />
            </Animated.View>
          </View>
        </View>
      </Animated.View>
    )
  }
)

const styles = StyleSheet.create({
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0
  },
  leftColumn: {
    flex: 1,
    height: GRID_TOTAL_HEIGHT
  },
  rightColumn: {
    flex: 1,
    gap: WIDGET_GAP,
    height: GRID_TOTAL_HEIGHT
  }
})
