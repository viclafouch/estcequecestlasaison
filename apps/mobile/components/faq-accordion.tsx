import React from 'react'
import { Text } from 'react-native'
import { Accordion } from 'heroui-native/accordion'
import { FAQ_ITEMS } from '@/constants/faq'

export const FaqAccordion = () => {
  return (
    <Accordion selectionMode="multiple" variant="surface">
      {FAQ_ITEMS.map((item) => {
        return (
          <Accordion.Item key={item.value} value={item.value}>
            <Accordion.Trigger>
              <Text className="text-foreground text-base flex-1">
                {item.question}
              </Text>
              <Accordion.Indicator />
            </Accordion.Trigger>
            <Accordion.Content>
              <Text className="text-muted text-base leading-relaxed">
                {item.answer}
              </Text>
            </Accordion.Content>
          </Accordion.Item>
        )
      })}
    </Accordion>
  )
}
