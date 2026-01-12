import React from "react"
import { useSelector } from "react-redux"
import { RootState } from "../../../../../../../../redux/store"

const TotalComp: React.FC = () => {
  const subGridTotal = useSelector((state: RootState) => state.PurchaseSlices.subGridTotal)

  // Formatting subGridTotal as a currency string
  const formattedTotal = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(subGridTotal || 0)

  return (
    <div className="flex size-full items-center justify-center text-[13px] leading-[37px] text-customblack">
      <div className="w-[100%]">Sum : {formattedTotal}</div>
    </div>
  )
}

export default TotalComp
