import type { BadgeVariant } from '@estcequecestlasaison/shared/season-label'

type ProduceBadgeProps = {
  variant: BadgeVariant
  label: string
}

export const ProduceBadge = ({ variant, label }: ProduceBadgeProps) => {
  return (
    <span
      data-variant={variant}
      className="max-w-48 shrink-0 truncate rounded-full px-2.5 py-0.5 text-xs font-medium data-[variant=neutral]:bg-gray-100 data-[variant=neutral]:text-badge-neutral data-[variant=positive]:bg-primary-50 data-[variant=positive]:text-badge-positive data-[variant=warning]:bg-warning-100 data-[variant=warning]:text-badge-warning"
    >
      {label}
    </span>
  )
}
