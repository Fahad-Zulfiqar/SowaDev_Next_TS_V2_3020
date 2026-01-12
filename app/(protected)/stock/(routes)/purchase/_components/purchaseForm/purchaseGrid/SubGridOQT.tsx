import React from "react"
import { useSelector } from "react-redux"
import { RootState } from "../../../../../../../../redux/store"

const SubGridOQT: React.FC = () => {
  const subGridTotal = useSelector((state: RootState) => state.PurchaseSlices.SubGridQuntT)
  const displayValue = subGridTotal > 0 ? subGridTotal : 0

  return (
    <div className="flex h-full w-full items-center justify-center text-[14px] text-customblack">{displayValue}</div>
  )
}

export default SubGridOQT
