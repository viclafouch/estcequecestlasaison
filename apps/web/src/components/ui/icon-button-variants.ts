import { cva } from 'class-variance-authority'

export const iconButtonVariants = cva(
  'flex shrink-0 items-center justify-center rounded-full',
  {
    variants: {
      size: {
        sm: 'size-8',
        md: 'size-10',
        lg: 'size-12'
      },
      variant: {
        ghost:
          'text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900',
        'ghost-muted':
          'text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600',
        outline:
          'border border-gray-300 bg-white text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40',
        elevated: 'bg-white shadow-sm transition-colors hover:bg-gray-100'
      }
    },
    defaultVariants: {
      size: 'md'
    }
  }
)
