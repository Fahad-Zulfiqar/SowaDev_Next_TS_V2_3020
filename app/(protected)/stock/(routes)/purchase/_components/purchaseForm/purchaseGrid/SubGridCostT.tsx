import React from "react"
import { useSelector } from "react-redux"
import { RootState } from "../../../../../../../../redux/store"

const SubGridCostT: React.FC = () => {
  const subGridTotal = useSelector((state: RootState) => state.PurchaseSlices.SubGridCostT)

  const formattedTotal = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(subGridTotal)

  return (
    <div className="flex h-full w-full min-w-[70px] items-center justify-center text-[14px] text-customblack">
      Avg : {formattedTotal}
    </div>
  )
}

export default SubGridCostT
