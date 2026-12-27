import { CalendarDays, Search } from 'lucide-react'
import { motion } from 'motion/react'
import type { ProduceType } from '@estcequecestlasaison/shared'
import { useFormatForDisplay } from '@tanstack/react-hotkeys'
import { Link } from '@tanstack/react-router'
import { SEARCH_HOTKEY } from '@/constants/search'
import { SITE_NAME_DISPLAY } from '@/constants/site'
import { useSearch } from '@/hooks/use-search'
import { cn } from '@/lib/cn'
import { BurgerMenu } from './burger-menu'
import { type AvailableIconName, ProduceIcon } from './icons'
import { IconButton } from './ui/icon-button'
import { iconButtonVariants } from './ui/icon-button-variants'

type CategoryTab = {
  type: ProduceType | 'all'
  label: string
  icon: AvailableIconName
}

const CATEGORY_TABS = [
  { type: 'all', label: 'Tous', icon: 'globe' },
  { type: 'fruit', label: 'Fruits', icon: 'red-apple' },
  { type: 'vegetable', label: 'Légumes', icon: 'carrot' }
] as const satisfies CategoryTab[]

type CategoryTabsConfig = {
  activeCategory: ProduceType | 'all'
  onCategoryChange: (category: ProduceType | 'all') => void
}

type CategoryTabListProps = {
  config: CategoryTabsConfig
  layoutId: string
  buttonClassName: string
  underlineClassName: string
}

const CategoryTabList = ({
  config,
  layoutId,
  buttonClassName,
  underlineClassName
}: CategoryTabListProps) => {
  return (
    <div role="tablist" className="grid grid-cols-3">
      {CATEGORY_TABS.map((tab) => {
        const isActive = config.activeCategory === tab.type

        return (
          <button
            key={tab.type}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => {
              config.onCategoryChange(tab.type)
            }}
            data-active={isActive || undefined}
            className={cn(
              'focus-ring relative flex flex-col items-center gap-1 text-gray-500 transition-colors hover:text-gray-900 data-active:text-gray-900',
              buttonClassName
            )}
          >
            <ProduceIcon
              name={tab.icon}
              className="size-7"
              aria-hidden="true"
            />
            <span className="text-xs font-medium">{tab.label}</span>
            {isActive ? (
              <motion.span
                layoutId={layoutId}
                aria-hidden="true"
                className={cn(
                  'absolute rounded-full bg-gray-900',
                  underlineClassName
                )}
                transition={{
                  type: 'spring',
                  stiffness: 500,
                  damping: 30
                }}
              />
            ) : null}
          </button>
        )
      })}
    </div>
  )
}

type SiteHeaderProps = {
  categoryTabs?: CategoryTabsConfig
}

export const SiteHeader = ({ categoryTabs }: SiteHeaderProps) => {
  const { openSearch } = useSearch()
  const formatForDisplay = useFormatForDisplay()

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white shadow-sm md:shadow-none">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid h-16 grid-cols-[1fr_auto_1fr] items-center md:h-20">
          <Link to="/" className="focus-ring justify-self-start rounded-sm">
            <picture>
              <source
                srcSet="/logo.webp"
                type="image/webp"
                width={545}
                height={196}
              />
              <img
                src="/logo.png"
                alt={SITE_NAME_DISPLAY}
                width={545}
                height={196}
                fetchPriority="high"
                className="h-10 w-auto md:h-14"
              />
            </picture>
          </Link>
          {categoryTabs ? (
            <nav aria-label="Catégories" className="hidden md:block md:w-96">
              <CategoryTabList
                config={categoryTabs}
                layoutId="category-underline"
                buttonClassName="py-4"
                underlineClassName="bottom-1 left-4 right-4 h-0.5"
              />
            </nav>
          ) : (
            <span />
          )}
          <div className="col-start-3 flex items-center gap-2 justify-self-end">
            <IconButton
              variant="ghost"
              onClick={openSearch}
              aria-label={`Rechercher (${formatForDisplay(SEARCH_HOTKEY)})`}
              className={categoryTabs ? 'md:hidden' : undefined}
            >
              <Search className="size-5" />
            </IconButton>
            <Link
              to="/calendrier"
              className={cn(
                iconButtonVariants({ variant: 'ghost' }),
                'hidden md:flex'
              )}
              aria-label="Voir le calendrier"
            >
              <CalendarDays className="size-5" />
            </Link>
            <BurgerMenu />
          </div>
        </div>
      </div>
      {categoryTabs ? (
        <nav
          aria-label="Catégories mobile"
          className="border-t border-gray-100 md:hidden"
        >
          <div className="mx-auto max-w-7xl px-6">
            <CategoryTabList
              config={categoryTabs}
              layoutId="category-underline-mobile"
              buttonClassName="py-3"
              underlineClassName="bottom-1 left-6 right-6 h-0.75"
            />
          </div>
        </nav>
      ) : null}
    </header>
  )
}
