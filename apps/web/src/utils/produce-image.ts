const DEFAULT_SIZE = 256
const RETINA_SIZE = 512
const SIZES = [DEFAULT_SIZE, RETINA_SIZE] as const

export function getProduceImageSrc(slug: string) {
  return `/images/produce/${slug}-${DEFAULT_SIZE}w.webp`
}

export function getProduceImageSrcSet(slug: string) {
  return SIZES.map((size) => {
    return `/images/produce/${slug}-${size}w.webp ${size}w`
  }).join(', ')
}
