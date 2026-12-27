import { StyleSheet, Text, View } from 'react-native'
import { Image } from 'expo-image'
import { Link } from 'expo-router'
import { cn } from 'heroui-native/utils'
import type { Month, Produce } from '@estcequecestlasaison/shared'
import {
  type BadgeVariant,
  getDefaultProduceBadge,
  getSeasonDisplay
} from '@estcequecestlasaison/shared/season-label'
import { BADGE_DOT_CLASSES } from '@/components/season-badge'
import { FIXED_BOX_FONT_SCALE } from '@/constants/font-scale'
import { getProduceImage } from '@/constants/produce-images'

const SEASON_DETAIL_CLASSES = {
  positive: 'text-season-positive',
  warning: 'text-season-warning',
  neutral: 'text-white/50'
} as const satisfies Record<BadgeVariant, string>

type ProductHeroProps = {
  produce: Produce
  currentMonth: Month
}

export const ProductHero = ({ produce, currentMonth }: ProductHeroProps) => {
  const badge = getDefaultProduceBadge({ produce, month: currentMonth })
  const typeLabel = produce.type === 'fruit' ? 'FRUIT' : 'LÉGUME'
  const seasonDisplay = getSeasonDisplay({
    produce,
    month: currentMonth,
    badge
  })
  const imageSource = getProduceImage(produce.slug)

  return (
    <View className="h-100 overflow-hidden">
      <Link.AppleZoomTarget>
        <Image
          source={imageSource}
          style={StyleSheet.absoluteFill}
          contentFit="cover"
          accessibilityLabel={`${produce.name}, ${typeLabel}`}
        />
      </Link.AppleZoomTarget>
      <View className="absolute inset-x-0 bottom-0 h-7/10 bg-linear-to-t from-black/70 to-transparent" />
      <View className="absolute bottom-6 left-6 right-6">
        <Text
          maxFontSizeMultiplier={FIXED_BOX_FONT_SCALE}
          className="text-[11px] font-semibold mb-1 tracking-[2px] text-white/50"
        >
          {typeLabel}
        </Text>
        <Text
          maxFontSizeMultiplier={FIXED_BOX_FONT_SCALE}
          className="text-[34px] font-extrabold text-white mb-2"
          accessibilityRole="header"
        >
          {produce.name}
        </Text>
        <View className="flex-row items-center gap-2">
          <View
            className={cn(
              'w-2.5 h-2.5 rounded-full',
              BADGE_DOT_CLASSES[seasonDisplay.variant]
            )}
            importantForAccessibility="no"
          />
          <Text
            maxFontSizeMultiplier={FIXED_BOX_FONT_SCALE}
            className="text-[15px] font-bold text-white"
          >
            {seasonDisplay.label}
          </Text>
        </View>
        {seasonDisplay.detail ? (
          <Text
            maxFontSizeMultiplier={FIXED_BOX_FONT_SCALE}
            className={cn(
              'text-[13px] font-medium mt-1',
              SEASON_DETAIL_CLASSES[seasonDisplay.variant]
            )}
          >
            {seasonDisplay.detail}
          </Text>
        ) : null}
      </View>
    </View>
  )
}
