import React from 'react'
import { useHotkey } from '@tanstack/react-hotkeys'
import { SEARCH_HOTKEY } from '@/constants/search'
import { SearchContext } from '@/hooks/use-search'
import { SearchCommand } from './search-command'

type SearchProviderProps = {
  children: React.ReactNode
}

export const SearchProvider = ({ children }: SearchProviderProps) => {
  const [isSearchOpen, setIsSearchOpen] = React.useState(false)

  useHotkey(
    SEARCH_HOTKEY,
    () => {
      setIsSearchOpen((prev) => {
        return !prev
      })
    },
    { requireReset: true }
  )

  const search = React.useMemo(() => {
    return {
      openSearch: () => {
        setIsSearchOpen(true)
      }
    }
  }, [])

  return (
    <SearchContext value={search}>
      {children}
      <SearchCommand isOpen={isSearchOpen} onOpenChange={setIsSearchOpen} />
    </SearchContext>
  )
}
