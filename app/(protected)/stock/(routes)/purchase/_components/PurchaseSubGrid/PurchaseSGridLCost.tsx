import React, { useEffect, useRef, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { readySubGridPayLoad, subOrderDiscChange } from "../../redux/Purchase.slice"
// import { PurchaseGridProps } from "../../types/PurchaseSubGrid"
import { RootState } from "../../../../../../../redux/store"

interface ProductItem {
  PURORDDET_ID: string
  COST: number
  DISCOUNT: number
  QUANTITY: number
  // ... other properties that exist on your product items
}

interface PurchaseOrder {
  id: string
  product: ProductItem[]
  // ... other properties that exist on your purchase orders
}

interface RowData {
  PURORD_ID: string
  PART_NUMBER: string
  PART_DESCRIPTION: string
  PURORDDET_ID?: string
  id?: string
  // QUANTITY?: number
  PAR_ID: number
  COST: number
  DISCOUNT: number
  QUANTITY: number
}

export interface PurchaseGridProps {
  data: any
  index: number
  id: string
  obj: any
  rowData: RowData
}

// interface PurchaseGridProps {
//   rowData: RowData;
// }

const PurchaseSGridLCost: React.FC<PurchaseGridProps> = ({ data, index, rowData, id, obj }) => {
  const subData = useSelector((state: RootState) => state.PurchaseSlices.subData)
  const focRef = useRef<HTMLInputElement>(null)
  const [changeValue, setChangeValue] = useState<number>(0)
  const dispatch = useDispatch()
  useEffect(() => {
    let lCost = 0
    subData.filter((pOrder: PurchaseOrder) => {
      if (pOrder.id == rowData.PURORD_ID) {
        pOrder.product ==
          pOrder.product.filter((item: ProductItem) => {
            if (item.PURORDDET_ID == rowData.PURORDDET_ID) {
              const Per = (rowData.COST * rowData.DISCOUNT) / 100
              const net = rowData.COST - Per
              lCost = net * rowData.QUANTITY
            }
          })
      }
      return pOrder
    })
    setChangeValue(lCost)
  }, [subData])

  return <div className="flex w-full items-center justify-center bg-[#E1EFF2] px-[3px]">{changeValue?.toFixed(2)}</div>
}

export default PurchaseSGridLCost
