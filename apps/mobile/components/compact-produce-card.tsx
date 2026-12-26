import React from 'react'
import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Image } from 'expo-image'
import { Link } from 'expo-router'
import { cn } from 'heroui-native/utils'
import type { Month, Produce } from '@estcequecestlasaison/shared'
import { getProduceBadge } from '@estcequecestlasaison/shared/season-label'
import {
  BADGE_DOT_CLASSES,
  BADGE_TEXT_CLASSES
} from '@/components/season-badge'
import { FIXED_BOX_FONT_SCALE } from '@/constants/font-scale'
import { getProduceImage } from '@/constants/produce-images'

type CompactProduceCardProps = {
  produce: Produce
  month: Month
}

export const CompactProduceCard = React.memo(
  ({ produce, month }: CompactProduceCardProps) => {
    const badge = getProduceBadge({ produce, month, section: 'in-season' })
    const imageSource = getProduceImage(produce.slug)

    return (
      <View className="h-55 rounded-2xl border-continuous overflow-hidden">
        <Link href={`/product/${produce.slug}`} asChild>
          <Link.Trigger withAppleZoom>
            <Pressable
              style={StyleSheet.absoluteFill}
              accessibilityRole="link"
              accessibilityLabel={`${produce.name}, ${badge.label}`}
            >
              <Image
                source={imageSource}
                style={StyleSheet.absoluteFill}
                contentFit="cover"
                accessibilityLabel={produce.name}
              />
              <View className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/65 to-transparent" />
              <View className="absolute top-2.5 left-2.5 max-w-[88%] flex-row items-center gap-1.5 rounded-full border px-2.5 py-1 bg-white/85 border-black/8">
                <View
                  className={cn(
                    'w-1.5 h-1.5 rounded-full',
                    BADGE_DOT_CLASSES[badge.variant]
                  )}
                />
                <Text
                  className={cn(
                    'shrink text-xs font-semibold',
                    BADGE_TEXT_CLASSES[badge.variant]
                  )}
                  maxFontSizeMultiplier={FIXED_BOX_FONT_SCALE}
                  numberOfLines={1}
                >
                  {badge.label}
                </Text>
              </View>
              <Text
                className="absolute bottom-3 left-3 right-3 text-lg font-bold text-white"
                maxFontSizeMultiplier={FIXED_BOX_FONT_SCALE}
                numberOfLines={2}
              >
                {produce.name}
              </Text>
            </Pressable>
          </Link.Trigger>
        </Link>
      </View>
    )
  }
)
