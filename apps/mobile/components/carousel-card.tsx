import { Pressable, StyleSheet, Text, View } from 'react-native'
import { Image } from 'expo-image'
import { Link } from 'expo-router'
import { FIXED_BOX_FONT_SCALE } from '@/constants/font-scale'
import { getProduceImage } from '@/constants/produce-images'

type CarouselCardProps = {
  slug: string
  name: string
}

export const CarouselCard = ({ slug, name }: CarouselCardProps) => {
  const imageSource = getProduceImage(slug)

  return (
    <Link href={`/product/${slug}`} asChild>
      <Link.Trigger withAppleZoom>
        <Pressable
          style={StyleSheet.absoluteFill}
          accessibilityRole="link"
          accessibilityLabel={name}
        >
          <Image
            source={imageSource}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
            accessibilityLabel={name}
          />
          <View className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-black/55 to-transparent" />
          <Text
            className="absolute bottom-3 left-3 right-3 text-[15px] font-bold text-white"
            maxFontSizeMultiplier={FIXED_BOX_FONT_SCALE}
            numberOfLines={1}
          >
            {name}
          </Text>
        </Pressable>
      </Link.Trigger>
    </Link>
  )
}
