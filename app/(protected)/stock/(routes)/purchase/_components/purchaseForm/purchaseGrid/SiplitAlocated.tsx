"use client"
import React, { useState, useEffect } from "react"
import { updatePurchaseOrdQnt, splitAlocatedQnt } from "../../../redux/Purchase.slice"
import { useSelector, useDispatch } from "react-redux"

interface SiplitAlocatedProps {
  data: number
  index: number
}

interface SplitQuantityData {
  qnt: number
  indexR: number
}

const SiplitAlocated: React.FC<SiplitAlocatedProps> = ({ data, index }) => {
  const [changeValue, setChangeValue] = useState<number | undefined>(undefined)

  const dispatch = useDispatch()
  function formatNumber(number: number) {
    return parseFloat(number.toString()).toFixed(2)
  }

  //   const result = formatNumber(data);
  useEffect(() => {
    setChangeValue(data)
  }, [data])

  const setChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value)
    setChangeValue(value)

    const updatedData: SplitQuantityData = {
      qnt: value,
      indexR: index,
    }
    dispatch(splitAlocatedQnt(updatedData))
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

export default SiplitAlocated
