import { Pressable, StyleSheet, Text } from 'react-native'
import { Image } from 'expo-image'
import { LinearGradient } from 'expo-linear-gradient'
import { Link } from 'expo-router'
import { useCSSVariable } from 'uniwind'
import { getProduceImage } from '@/constants/produce-images'

type CarouselCardProps = {
  slug: string
  name: string
}

export const CarouselCard = ({ slug, name }: CarouselCardProps) => {
  const imageSource = getProduceImage(slug)
  const [gradientCarousel] = useCSSVariable(['--color-gradient-carousel'])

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
          <LinearGradient
            colors={['transparent', String(gradientCarousel)]}
            style={styles.gradient}
          />
          <Text
            className="absolute bottom-3 left-3 right-3 text-[15px] font-bold text-white"
            numberOfLines={1}
          >
            {name}
          </Text>
        </Pressable>
      </Link.Trigger>
    </Link>
  )
}

const styles = StyleSheet.create({
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '40%'
  }
})
