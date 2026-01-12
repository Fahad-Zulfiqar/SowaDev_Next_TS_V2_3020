import React from "react"
import { useSelector } from "react-redux"
import { RootState } from "../../../../../../../../redux/store"

const SubGridDisAv: React.FC = () => {
  const subGridTotal = useSelector((state: RootState) => state.PurchaseSlices.SubGridDisAv)

  const roundedTotal = !isNaN(subGridTotal) ? subGridTotal.toFixed(2) : "0.00"

  return (
    <div className="flex h-full w-full min-w-[70px] items-center justify-center text-[14px] text-customblack">
      Avg : {roundedTotal}%
    </div>
  )
}

export default SubGridDisAv
