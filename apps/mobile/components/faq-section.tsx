import React from 'react'
import { Text, View } from 'react-native'
import { FaqAccordion } from '@/components/faq-accordion'

export const FaqSection = () => {
  return (
    <View className="px-4 py-6">
      <Text
        className="text-lg font-bold text-black mb-3"
        accessibilityRole="header"
      >
        Questions fréquentes
      </Text>
      <FaqAccordion />
    </View>
  )
}
