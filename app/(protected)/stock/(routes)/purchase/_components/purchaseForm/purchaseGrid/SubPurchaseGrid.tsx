import React from "react"
import { useSelector } from "react-redux"
import { RootState } from "../../../../../../../../redux/store"

const SubPurchaseGrid:React.FC = () => {
  // console.log("check rowData grid case in total", rowData);
  const SubGridCaseValue = useSelector((state: RootState) => state.PurchaseSlices.SubGridCaseValue)

  return (
    <div className="flex size-full items-center justify-center text-[13px] leading-[37px] text-customblack">
      <div className="w-full text-center">
        <span className="">{(SubGridCaseValue??0).toFixed(2)}</span>
      </div>
    </div>
  )
}

export default SubPurchaseGrid
