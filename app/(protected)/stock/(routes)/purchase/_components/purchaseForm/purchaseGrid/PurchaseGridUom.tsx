import React from "react"
import { PurchaseGridUomProps } from "../../../types/PurchaseFormGrid"


const PurchaseGridUom: React.FC<PurchaseGridUomProps> = ({ rowData }) => {
  console.log(rowData, "rowdata")
  return (
    <div className="flex h-full w-full items-center justify-center text-[14px] text-customblack">
      {rowData?.REORDERING_UOM == null ? "EA" : rowData?.REORDERING_UOM}
    </div>
  )
}

export default PurchaseGridUom
