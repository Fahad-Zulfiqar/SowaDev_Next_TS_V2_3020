import React from "react"
import { CgProfile } from "react-icons/cg"
import Tooltip from "../../../../../../../components/misc/pureComponents/tooltip/Tooltip"

export interface PurchaseMGridOwnerProps {
  data?: any // Replace 'any' with a more specific type if possible
  rowData: {
    QUANTITY: number
    COST: number
    [key: string]: any // For any additional properties that might exist
  }
  index: number
}

const PurchaseMGridOwner: React.FC<PurchaseMGridOwnerProps> = ({ data, rowData, index }) => {
  return (
    <div className="flex h-full w-full items-center justify-center text-[30px] text-gray-300">
      <Tooltip content={rowData.USE_ID_PREPARED_BY}>
        <CgProfile />
      </Tooltip>
    </div>
  )
}

export default PurchaseMGridOwner
