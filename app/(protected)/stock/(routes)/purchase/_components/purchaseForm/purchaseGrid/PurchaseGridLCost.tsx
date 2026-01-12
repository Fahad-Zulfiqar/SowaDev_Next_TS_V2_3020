"use client"
import React, { useState, useEffect, useRef, ChangeEvent } from "react"
import { updatePurchaseCost } from "../../../redux/Purchase.slice"
import { useSelector, useDispatch } from "react-redux"
import { RootState } from "../../../../../../../../redux/store"
import { PurchaseGridLCostProps, UpdateCostData } from "../../../types/PurchaseFormGrid"


const PurchaseGridLCost: React.FC<PurchaseGridLCostProps> = ({ data, index, rowData }) => {
  const [changeValue, setChangeValue] = useState<string>("0.00")
  const focRef = useRef<HTMLInputElement>(null)

  const FormStatus = useSelector((state: RootState) => state.PurchaseSlices.FormStatus)

  const dispatch = useDispatch()

  const formatNumber = (number: number | null | undefined): string => {
    if (number === null || number === undefined || isNaN(number)) {
      return "0.00"
    }
    return parseFloat(number.toString()).toFixed(2)
  }

  // const result = formatNumber(data);
  // useEffect(() => {
  //   if(data == null){
  //   setChangeValue(0.00);

  //   }else{
  //     setChangeValue(result);

  //   }
  // }, [result]);

  useEffect(() => {
    const formattedValue = formatNumber(data)
    setChangeValue(formattedValue)
  }, [data])

  // const setChange = (e: ChangeEvent<HTMLInputElement>) => {
  //   setChangeValue(e.target.value);
  //   data = {
  //     cost: e.target.value,
  //     indexR: index,
  //   };
  //   dispatch(updatePurchaseCost(data));
  // };

  const setChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setChangeValue(value)

    const numericValue = parseFloat(value) || 0
    const updateData: UpdateCostData = {
      cost: numericValue,
      indexR: index,
    }
    dispatch(updatePurchaseCost(updateData))
  }

  // bg-[#E1EFF2]
  return (
    <div className="flex w-full items-center justify-center px-[3px]">
      <input
        className="w-full bg-white py-[3px] text-center outline-none"
        type="number"
        onChange={setChange ?? (() => {})}
        value={changeValue ?? ""}
        ref={focRef}
        onDoubleClick={(e) => e.currentTarget.select()}
        disabled={FormStatus == "Initiated" || FormStatus == "Issued to Vendor" || FormStatus == "New" ? true : false}
      />
    </div>
  )
}

export default PurchaseGridLCost
