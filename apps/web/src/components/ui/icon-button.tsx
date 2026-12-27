import type { VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/cn'
import { iconButtonVariants } from './icon-button-variants'

type IconButtonProps = React.ComponentProps<'button'> &
  VariantProps<typeof iconButtonVariants>

export const IconButton = ({
  size,
  variant,
  className,
  ...props
}: IconButtonProps) => {
  return (
    <button
      type="button"
      className={cn(
        iconButtonVariants({ size, variant }),
        'focus-ring',
        className
      )}
      {...props}
    />
  )
}
