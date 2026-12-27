import React from 'react'
import { motion, useSpring, useTransform } from 'motion/react'

type CountingNumberProps = {
  number: number
}

export const CountingNumber = ({ number }: CountingNumberProps) => {
  const count = useSpring(number, { stiffness: 500, damping: 50 })
  const rounded = useTransform(count, Math.round)

  React.useEffect(() => {
    count.set(number)
  }, [count, number])

  return <motion.span className="tabular-nums">{rounded}</motion.span>
}
