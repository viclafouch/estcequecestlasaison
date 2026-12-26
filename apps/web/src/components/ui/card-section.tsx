import { cn } from '@/lib/cn'

type CardSectionProps = React.ComponentProps<'div'>

export const CardSection = ({ className, ...props }: CardSectionProps) => {
  return (
    <div
      className={cn(
        'flex items-center justify-between rounded-2xl px-4 py-3.5',
        className
      )}
      {...props}
    />
  )
}
