import React from "react"
import { useSelector } from "react-redux"
import { RootState } from "../../../../../../../../redux/store"

const SubGridLCostF: React.FC = () => {
  const subGridTotal = useSelector((state: RootState) => state.PurchaseSlices.SubGridLCost)

  const formattedValue = (subGridTotal ?? 0).toFixed(2)

  return (
    <div className="flex size-full items-center justify-center text-[13px] leading-[37px] text-customblack">
      <div className="w-full min-w-[70px]">
        Avg : $<span className=" ">{formattedValue}</span>
      </div>
    </div>
  )
}

export default SubGridLCostF
