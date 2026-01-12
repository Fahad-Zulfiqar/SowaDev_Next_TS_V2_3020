import { PurchaseGridProps } from "../../types/PurchaseSubGrid"


const PurchaseSGridDes = ({ data, index, rowData, id, obj }: PurchaseGridProps) => {
  return (
    <div className="line-clamp-1 flex w-full items-center justify-center text-[14px] text-customblack">
      <p className="line-clamp-1">{rowData.PART_DESCRIPTION}</p>
    </div>
  )
}

export default PurchaseSGridDes
