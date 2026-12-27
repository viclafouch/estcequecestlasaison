import React from 'react'
import { cn } from 'heroui-native/utils'
import { getProduceImage } from '@/constants/produce-images'
import { StyledImage } from '@/constants/styled'

type ProduceAvatarProps = {
  slug: string
  name: string
  size: 'sm' | 'md'
}

const SIZE_CLASSES = {
  sm: 'size-8',
  md: 'size-12'
} as const satisfies Record<ProduceAvatarProps['size'], string>

export const ProduceAvatar = React.memo(
  ({ slug, name, size }: ProduceAvatarProps) => {
    return (
      <StyledImage
        source={getProduceImage(slug)}
        className={cn('rounded-full bg-gray-200', SIZE_CLASSES[size])}
        accessibilityLabel={name}
      />
    )
  }
)
