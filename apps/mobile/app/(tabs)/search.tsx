import React from 'react'
import {
  Keyboard,
  Pressable,
  Text,
  type TextInputInstance,
  View
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { SearchField } from 'heroui-native/search-field'
import { getCurrentMonth, type Produce } from '@estcequecestlasaison/shared'
import {
  getGroupedProduce,
  searchProduce
} from '@estcequecestlasaison/shared/services'
import { FlashList, type ListRenderItemInfo } from '@shopify/flash-list'
import { useDebouncedValue } from '@tanstack/react-pacer'
import { SearchResultRow } from '@/components/search-result-row'
import { announceOnIos } from '@/utils/announce'

const DEBOUNCE_WAIT = 150

const ItemSeparator = () => {
  return <View className="mx-4 h-px bg-gray-100" />
}

const keyExtractor = (item: Produce) => {
  return item.id
}

const handleDismissKeyboard = () => {
  Keyboard.dismiss()
}

const SearchScreen = () => {
  const insets = useSafeAreaInsets()
  const inputRef = React.useRef<TextInputInstance>(null)
  const [searchQuery, setSearchQuery] = React.useState('')
  const [debouncedQuery] = useDebouncedValue(searchQuery, {
    wait: DEBOUNCE_WAIT
  })

  const month = getCurrentMonth()

  const renderItem = React.useCallback(
    ({ item }: ListRenderItemInfo<Produce>) => {
      return <SearchResultRow produce={item} month={month} />
    },
    [month]
  )

  const inSeasonProduce = getGroupedProduce({
    searchQuery: '',
    category: 'all',
    month
  }).inSeason

  const hasQuery = debouncedQuery.trim().length > 0
  const results = hasQuery ? searchProduce(debouncedQuery) : inSeasonProduce
  const hasNoResults = hasQuery && results.length === 0

  const handleClear = () => {
    inputRef.current?.focus()
  }

  const headerText = hasQuery
    ? `${results.length} résultat${results.length !== 1 ? 's' : ''}`
    : 'En saison'
  const emptyText = `Aucun résultat pour « ${debouncedQuery.trim()} »`

  React.useEffect(() => {
    if (hasQuery) {
      announceOnIos(hasNoResults ? emptyText : headerText)
    }
  }, [hasQuery, hasNoResults, emptyText, headerText])

  return (
    <View
      className="flex-1 bg-white"
      style={{
        paddingTop: insets.top,
        paddingLeft: insets.left,
        paddingRight: insets.right
      }}
    >
      <SearchField
        value={searchQuery}
        onChange={setSearchQuery}
        className="mx-4 mt-2 mb-3"
      >
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input
            ref={inputRef}
            variant="secondary"
            placeholder="Rechercher un fruit ou légume"
            autoCorrect={false}
            autoCapitalize="none"
            accessibilityLabel="Rechercher un fruit ou légume"
            accessibilityHint="Saisissez le nom d'un fruit ou légume"
          />
          <SearchField.ClearButton
            onPress={handleClear}
            hitSlop={10}
            accessibilityLabel="Effacer la recherche"
          />
        </SearchField.Group>
      </SearchField>
      {hasNoResults ? (
        <Pressable
          className="flex-1 items-center justify-center px-8"
          onPress={handleDismissKeyboard}
          accessibilityLiveRegion="assertive"
        >
          <Text className="text-base text-gray-500 text-center">
            {emptyText}
          </Text>
        </Pressable>
      ) : (
        <>
          <Text
            className="text-sm font-semibold text-gray-500 px-4 mb-2"
            accessibilityLiveRegion="polite"
          >
            {headerText}
          </Text>
          <FlashList
            data={results}
            renderItem={renderItem}
            keyExtractor={keyExtractor}
            ItemSeparatorComponent={ItemSeparator}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
            contentInsetAdjustmentBehavior="automatic"
            accessibilityRole="list"
          />
        </>
      )}
    </View>
  )
}

export default SearchScreen
