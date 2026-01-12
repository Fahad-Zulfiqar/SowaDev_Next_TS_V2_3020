import React from "react"

interface RemainingDaysProps {
  data: string | null | undefined
}

const RemainingDays: React.FC<RemainingDaysProps> = ({ data }) => {
  const daysUntilExpiration = () => {
    if (!data) return null

    const expiryDate = new Date(data)
    const currentDate = new Date()
    const differenceInTime = expiryDate.getTime() - currentDate.getTime()
    const differenceInDays = differenceInTime / (1000 * 3600 * 24)

    return Math.ceil(differenceInDays)
  }
  return <div className="flex w-full items-center justify-center">{daysUntilExpiration()}</div>
}

export default RemainingDays
