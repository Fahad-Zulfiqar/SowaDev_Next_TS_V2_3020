"use client"
import React, { useState, useEffect, useRef, ChangeEvent, KeyboardEvent } from "react"
import { updatePurchaseCost, onNextFocus } from "../../../redux/Purchase.slice"
import { useSelector, useDispatch } from "react-redux"
import { RootState } from "../../../../../../../../redux/store"
import { PurchaseGridCostProps } from "../../../types/PurchaseFormGrid"


const PurchaseGridCost: React.FC<PurchaseGridCostProps> = ({ data, index, rowData }) => {
  const [changeValue, setChangeValue] = useState<string>("0.0")
  const focRef = useRef<HTMLInputElement>(null)

  const checkUpdatelist = useSelector((state: RootState) => state.PurchaseSlices.postPurchaseDetail)
  const FormStatus = useSelector((state: RootState) => state.PurchaseSlices.FormStatus)
  const purchseSubGridActF = useSelector((state: RootState) => state.PurchaseSlices.purchseSubGridActF)

  // // console.log("check orderQuantity" , rowData );

  useEffect(() => {
    if (purchseSubGridActF.index == index && purchseSubGridActF.field == "cost") {
      // event.preventDefault();
      focRef.current?.focus()
    }
  }, [purchseSubGridActF])

  // // console.log('checkUpdatedlist' , checkUpdatelist);
  const dispatch = useDispatch()

  function formatNumber(number: number | null | undefined) {
    if (number === null || number === undefined || isNaN(number)) {
      return "0.00"
    }
    return parseFloat(number.toString()).toFixed(2)
  }

  // const result = formatNumber(data);
  // useEffect(() => {
  //   // console.log('check result' , data);
  //   if (data == null) {
  //     setChangeValue(0.0);
  //   } else {
  //     setChangeValue(result);
  //   }
  // }, [result]);
  useEffect(() => {
    const formattedValue = formatNumber(data)
    setChangeValue(formattedValue)
  }, [data])

  // const setChange = (e: ChangeEvent<HTMLInputElement>) => {
  //   setChangeValue(Number(e.target.value));
  //   data = {
  //     cost: Number(e.target.value),
  //     indexR: index,
  //   };
  //   dispatch(updatePurchaseCost(data));
  // };

  const setChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setChangeValue(value)

    const numericValue = parseFloat(value) || 0
    const updateData = {
      cost: numericValue,
      indexR: index,
    }
    dispatch(updatePurchaseCost(updateData))
  }

  const keyPressed = (e: KeyboardEvent<HTMLInputElement>) => {
    // // console.log("key presed" , e.key);
    if (e.key == "Enter") {
      dispatch(onNextFocus({ index: index + 1, field: "OrdQ" }))
    }
  }
  return (
    <div className="flex w-full items-center justify-center bg-[#E1EFF2] px-[3px] text-[14px] text-customblack">
      {/* <span className=" absolute left-[2px]">$</span> */}
      <input
        className="w-full py-1 text-center outline-none"
        type="number"
        onChange={setChange ?? (() => {})}
        value={changeValue ?? ""}
        ref={focRef}
        disabled={
          rowData.PAR_ID != 0 && FormStatus == "Initiated"
            ? false
            : rowData.PAR_ID != 0 && FormStatus == "New"
              ? false
              : rowData.PAR_ID != 0 && FormStatus == "Issued to Vendor"
                ? false
                : true
        }
        onKeyPress={keyPressed}
        onDoubleClick={(e) => e.currentTarget.select()}
      />
    </div>
  )
}

export default PurchaseGridCost
