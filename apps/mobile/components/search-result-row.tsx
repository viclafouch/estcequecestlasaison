import React from 'react'
import { Pressable, Text } from 'react-native'
import { Link } from 'expo-router'
import { cn } from 'heroui-native/utils'
import type { Month, Produce } from '@estcequecestlasaison/shared'
import { getDefaultProduceBadge } from '@estcequecestlasaison/shared/season-label'
import { ProduceAvatar } from '@/components/produce-avatar'
import { BADGE_TEXT_CLASSES } from '@/components/season-badge'
import { FIXED_BOX_FONT_SCALE, ROW_FONT_SCALE } from '@/constants/font-scale'

type SearchResultRowProps = {
  produce: Produce
  month: Month
}

export const SearchResultRow = React.memo(
  ({ produce, month }: SearchResultRowProps) => {
    const badge = getDefaultProduceBadge({ produce, month })

    return (
      <Link href={`/product/${produce.slug}`} asChild>
        <Pressable
          className="flex-row items-center px-4 py-3.5 gap-3"
          accessibilityRole="link"
          accessibilityLabel={`${produce.name}, ${badge.label}`}
        >
          <ProduceAvatar slug={produce.slug} name={produce.name} size="md" />
          <Text
            className="flex-1 text-base font-medium text-black"
            maxFontSizeMultiplier={ROW_FONT_SCALE}
            numberOfLines={2}
          >
            {produce.name}
          </Text>
          <Text
            className={cn(
              'text-sm font-medium',
              BADGE_TEXT_CLASSES[badge.variant]
            )}
            maxFontSizeMultiplier={FIXED_BOX_FONT_SCALE}
            numberOfLines={1}
          >
            {badge.label}
          </Text>
        </Pressable>
      </Link>
    )
  }
)
