"use client"
import React, { useState, useEffect } from "react"
import { splitAlocatedQnt } from "../../../redux/Purchase.slice"
import { useSelector, useDispatch } from "react-redux"
import { RootState } from "../../../../../../../../redux/store"

interface SplitAlocatedProps {
  data: number
  index: number
}

interface SplitData {
  qnt: number
  indexR: number
}

const SplitAlocated: React.FC<SplitAlocatedProps> = ({ data, index }) => {
  const [changeValue, setChangeValue] = useState<number>()

  const arr2 = useSelector((state: RootState) => state.PurchaseSlices.splitpurchaseOrderDetails)
  const [availableQyt, setAvailableQyt] = useState(arr2[0]?.QUANTITY)

  const checkUpdatelist = useSelector((state: RootState) => state.PurchaseSlices.postPurchaseDetail)
  //console.log("ist", checkUpdatelist);
  const dispatch = useDispatch()
  function formatNumber(number: number): string {
    return parseFloat(number.toString()).toFixed(2)
  }

  //   const result = formatNumber(data);
  useEffect(() => {
    setChangeValue(data)
  }, [data])

  const setChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value) || 0

    setChangeValue(value)
    const data: SplitData = {
      qnt: parseFloat(e.target.value),
      indexR: index,
    }
    dispatch(splitAlocatedQnt(data))
  }

  return (
    <div className="flex w-full items-center justify-center">
      {/* <p className='text-[14px] text-gray-500'>$ {result}</p> */}
      <input
        className="w-full text-center outline-none"
        type="number"
        onChange={setChange}
        // value={changeValue}
      />
    </div>
  )
}

export default SplitAlocated
