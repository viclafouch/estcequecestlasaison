import React from 'react'
import { ScrollView, View } from 'react-native'
import { Stack } from 'expo-router'
import { FaqAccordion } from '@/components/faq-accordion'

const FaqScreen = () => {
  return (
    <ScrollView
      className="flex-1 bg-white"
      contentInsetAdjustmentBehavior="automatic"
    >
      <Stack.Screen options={{ title: 'FAQ' }} />
      <View className="px-4 py-6">
        <FaqAccordion />
      </View>
    </ScrollView>
  )
}

export default FaqScreen
