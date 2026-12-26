import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Image } from 'expo-image'
import { Link } from 'expo-router'
import type { Produce } from '@estcequecestlasaison/shared'
import { PRODUCE_LIST } from '@estcequecestlasaison/shared/services'
import { FIXED_BOX_FONT_SCALE } from '@/constants/font-scale'
import { getProduceImage } from '@/constants/produce-images'

type LastViewedWidgetProps = {
  slug: string | null
  fallbackProduce: Produce | undefined
}

export const LastViewedWidget = React.memo(
  ({ slug, fallbackProduce }: LastViewedWidgetProps) => {
    const targetProduce = slug
      ? PRODUCE_LIST.find((item) => {
          return item.slug === slug
        })
      : null

    const displayProduce = targetProduce ?? fallbackProduce

    if (!displayProduce) {
      return null
    }

    const isLastViewed = targetProduce !== null && targetProduce !== undefined
    const label = isLastViewed ? 'Vu récemment' : 'À découvrir'
    const imageSource = getProduceImage(displayProduce.slug)

    return (
      <View className="h-39 flex-1 rounded-2xl border-continuous overflow-hidden">
        <Link href={`/product/${displayProduce.slug}`} asChild>
          <Link.Trigger withAppleZoom>
            <Pressable
              style={StyleSheet.absoluteFill}
              accessibilityRole="link"
              accessibilityLabel={`${label} : ${displayProduce.name}`}
              accessibilityShowsLargeContentViewer
              accessibilityLargeContentTitle={displayProduce.name}
            >
              <Image
                source={imageSource}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
                accessibilityLabel={displayProduce.name}
              />
              <View className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/65 to-transparent" />
              <View className="absolute top-3 left-3">
                <Text
                  className="text-xs font-semibold text-white"
                  maxFontSizeMultiplier={FIXED_BOX_FONT_SCALE}
                >
                  {label}
                </Text>
              </View>
              <Text
                className="absolute bottom-3 left-3 right-3 text-base font-bold text-white"
                maxFontSizeMultiplier={FIXED_BOX_FONT_SCALE}
                numberOfLines={1}
              >
                {displayProduce.name}
              </Text>
            </Pressable>
          </Link.Trigger>
        </Link>
      </View>
    )
  }
)
