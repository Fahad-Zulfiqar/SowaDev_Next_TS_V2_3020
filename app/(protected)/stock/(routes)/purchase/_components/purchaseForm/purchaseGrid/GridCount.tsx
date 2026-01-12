import React from "react"
import { GridCountProps } from "../../../types/PurchaseForm"

const GridCount: React.FC<GridCountProps> = ({ index }) => {
  return <div className="flex w-full items-center justify-center text-[14px] text-customblack">00{index + 1}</div>
}

export default GridCount
