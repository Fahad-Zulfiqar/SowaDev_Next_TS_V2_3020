import React from "react"

interface SubPurchaseUomFProps {
  rowData: {
    REORDERING_UOM?: string | null // Can be string, null, or undefined
  }
}

const SubPurchaseUomF: React.FC<SubPurchaseUomFProps> = ({ rowData }) => {
  return (
    <div className="flex h-full w-full items-center justify-center text-[14px] text-customblack">
      {rowData?.REORDERING_UOM == null ? "EA" : rowData?.REORDERING_UOM}
    </div>
  )
}

export default SubPurchaseUomF
