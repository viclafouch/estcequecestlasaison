import React from 'react'
import { Text, View } from 'react-native'
import { Button } from 'heroui-native/button'
import {
  getMonthName,
  getNextMonth,
  getPreviousMonth,
  type Month
} from '@estcequecestlasaison/shared'
import { getMonthStatsData } from '@estcequecestlasaison/shared/services'
import { BottomSheet, RNHostView } from '@expo/ui'
import { ROW_FONT_SCALE } from '@/constants/font-scale'
import { StyledIonicons } from '@/constants/styled'
import { announceOnIos } from '@/utils/announce'

type MonthBottomSheetProps = {
  selectedMonth: Month
  onMonthChange: (month: Month) => void
  isOpen: boolean
  onClose: () => void
}

export const MonthBottomSheet = ({
  selectedMonth,
  onMonthChange,
  isOpen,
  onClose
}: MonthBottomSheetProps) => {
  const stats = getMonthStatsData({ month: selectedMonth })
  const previousMonth = getPreviousMonth(selectedMonth)
  const nextMonth = getNextMonth(selectedMonth)
  const monthName = getMonthName(selectedMonth)
  const previousMonthName = getMonthName(previousMonth)
  const nextMonthName = getMonthName(nextMonth)

  const statItems = React.useMemo(() => {
    return [
      { label: 'Fruits', value: stats.fruits },
      { label: 'Légumes', value: stats.vegetables },
      { label: 'Total', value: stats.total }
    ]
  }, [stats.fruits, stats.vegetables, stats.total])

  const handlePreviousMonth = () => {
    onMonthChange(previousMonth)
    announceOnIos(previousMonthName)
  }

  const handleNextMonth = () => {
    onMonthChange(nextMonth)
    announceOnIos(nextMonthName)
  }

  return (
    <BottomSheet isPresented={isOpen} onDismiss={onClose}>
      <RNHostView matchContents={{ vertical: true }}>
        <View>
          <View className="flex-row items-center justify-center gap-4 py-2">
            <Button
              variant="secondary"
              size="sm"
              isIconOnly
              hitSlop={2}
              onPress={handlePreviousMonth}
              accessibilityLabel={`Mois précédent : ${previousMonthName}`}
              accessibilityHint="Naviguer vers le mois précédent"
            >
              <StyledIonicons
                name="chevron-back"
                size={20}
                className="text-default-foreground"
              />
            </Button>
            <Text
              maxFontSizeMultiplier={ROW_FONT_SCALE}
              className="text-xl font-bold text-black capitalize min-w-30 text-center"
              accessibilityRole="header"
              accessibilityLiveRegion="polite"
            >
              {monthName}
            </Text>
            <Button
              variant="secondary"
              size="sm"
              isIconOnly
              hitSlop={2}
              onPress={handleNextMonth}
              accessibilityLabel={`Mois suivant : ${nextMonthName}`}
              accessibilityHint="Naviguer vers le mois suivant"
            >
              <StyledIonicons
                name="chevron-forward"
                size={20}
                className="text-default-foreground"
              />
            </Button>
          </View>
          <View className="flex-row justify-around py-4 px-4">
            {statItems.map((stat) => {
              return (
                <View key={stat.label} className="items-center gap-1">
                  <Text
                    maxFontSizeMultiplier={ROW_FONT_SCALE}
                    className="text-3xl font-bold text-primary-700"
                  >
                    {stat.value}
                  </Text>
                  <Text
                    maxFontSizeMultiplier={ROW_FONT_SCALE}
                    className="text-xs text-gray-600 font-medium"
                  >
                    {stat.label}
                  </Text>
                </View>
              )
            })}
          </View>
        </View>
      </RNHostView>
    </BottomSheet>
  )
}
