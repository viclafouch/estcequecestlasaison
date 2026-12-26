import { type LucideIcon, CalendarDays, CircleQuestionMark } from 'lucide-react'
import type { LinkOptions } from '@tanstack/react-router'

type NavLink = LinkOptions & {
  label: string
  description: string
  icon: LucideIcon
}

export const BURGER_NAV_LINKS = [
  {
    to: '/calendrier',
    label: 'Calendrier',
    description: 'Voir par mois',
    icon: CalendarDays
  },
  {
    to: '/faq',
    label: 'FAQ',
    description: 'Questions fréquentes',
    icon: CircleQuestionMark
  }
] as const satisfies readonly NavLink[]
