import React from "react"
import { PurchaseGridCaseProps } from "../../../types/PurchaseFormGrid"

const PurchaseGridCase: React.FC<PurchaseGridCaseProps> = ({ data, rowData }) => {
  const caseVal = rowData?.QUANTITY / rowData?.CONVERSION_INTO_STOCKING_UOM

  return (
    <div className="flex size-full items-center justify-center text-[13px] leading-[37px] text-customblack">
      <div className="w-full text-center">
        <span className="">{parseFloat(caseVal.toString()).toFixed(2)}</span>
      </div>
    </div>
  )
}

export default PurchaseGridCase
