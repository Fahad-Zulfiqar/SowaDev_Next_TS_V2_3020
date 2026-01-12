import React from "react"
import { useSelector } from "react-redux"
import { RootState } from "../../../../../../../../redux/store"

const SubGridNetCF:React.FC = () => {
  const subGridTotal = useSelector((state: RootState) => state.PurchaseSlices.SubGridNetCostT)
  const subGridTotalCo = useSelector((state: RootState) => state.PurchaseSlices.SubGridCostT)

  const displayTotal = subGridTotal > 0 ? subGridTotal : subGridTotalCo

  const formattedTotal = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(subGridTotal)

  return (
    <div className="flex size-full items-center justify-center text-[13px] leading-[37px] text-customblack">
      <div className="w-full min-w-[70px]">Avg : {formattedTotal}</div>
    </div>
  )
}

export default SubGridNetCF
