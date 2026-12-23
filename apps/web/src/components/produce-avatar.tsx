import { getProduceImageSrc } from '@/utils/produce-image'

type ProduceAvatarProps = {
  slug: string
  name: string
  className?: string
}

export const ProduceAvatar = ({
  slug,
  name,
  className
}: ProduceAvatarProps) => {
  return (
    <img
      src={getProduceImageSrc(slug)}
      alt={name}
      width={40}
      height={40}
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}
