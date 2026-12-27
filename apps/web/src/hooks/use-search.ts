import React from 'react'

type SearchContextValue = {
  openSearch: () => void
}

export const SearchContext = React.createContext<SearchContextValue | null>(
  null
)

export const useSearch = () => {
  const context = React.useContext(SearchContext)

  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider')
  }

  return context
}
