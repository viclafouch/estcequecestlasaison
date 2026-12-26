import { cn } from '@/lib/cn'

type PillProps = React.ComponentProps<'div'>

export const Pill = ({ className, ...props }: PillProps) => {
  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm',
        className
      )}
      {...props}
    />
  )
}
