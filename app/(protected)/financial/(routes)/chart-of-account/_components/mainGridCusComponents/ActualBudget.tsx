import React from 'react'

interface GridDataItem {
  ACTIVE_FLAG: "Y" | "N"
  ACCOUNT_NUMBER?: string
  CODE?: string
  ACCOUNT_NAME?: string
  PROPOSED_BUDGET?: number
  CURRENT_BUDGET?: number
  CATEGORY_GROUP?: string
  GLACC_ID?: string
  ACTUAL_BUDGET: number
  // Add other properties as needed
}

interface CurrentBudgetProps {
  prop: GridDataItem
}

const ActualBudget: React.FC<CurrentBudgetProps> = ({ prop }) => {
  return (
      <div className="w-full h-full flex justify-center items-center text-[14px] text-customblack">
      {prop?.ACTUAL_BUDGET?.toFixed(2) ?? '$0.00'}
    </div>
  )
}

export default ActualBudget
