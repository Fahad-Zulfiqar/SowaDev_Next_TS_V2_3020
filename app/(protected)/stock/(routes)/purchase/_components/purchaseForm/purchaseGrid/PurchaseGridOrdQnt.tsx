"use client"
import React, { useState, useEffect, useRef } from "react"
import { updatePurchaseOrdQnt, onNextFocus } from "../../../redux/Purchase.slice"
import { useSelector, useDispatch } from "react-redux"
import { RootState } from "../../../../../../../../redux/store"
import { PurchaseGridOrdQntProps } from "../../../types/PurchaseFormGrid"


const PurchaseGridOrdQnt: React.FC<PurchaseGridOrdQntProps> = ({ data, index, rowData }) => {
  const focRef = useRef<HTMLInputElement>(null)

  // Initialize with a proper default value (0 or '')
  const [changeValue, setChangeValue] = useState<number>(data || 0)

  const FormStatus = useSelector((state: RootState) => state.PurchaseSlices.FormStatus)
  const purchseSubGridActF = useSelector((state: RootState) => state.PurchaseSlices.purchseSubGridActF)

  // Focus handling effect (commented in original)
  // useEffect(() => {
  //   if (purchseSubGridActF.index == index && purchseSubGridActF.field == 'OrdQ') {
  //     focRef.current.focus();
  //   }
  // }, [purchseSubGridActF]);

  const dispatch = useDispatch()

  // Update changeValue when data or rowData changes
  useEffect(() => {
    // Only update if data is not undefined or null
    if (data !== undefined && data !== null) {
      setChangeValue(data)
    }
  }, [data, rowData])

  // const setChange = (e:React.ChangeEvent<HTMLInputElement>) => {
  //   const newValue = Number(e.target.value);
  //   setChangeValue(newValue);

  //   const updateData = {
  //     qnt: newValue ,
  //     indexR: index,
  //   };
  //   dispatch(updatePurchaseOrdQnt(updateData));
  // };

  const setChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value)
    // Ensure we don't set NaN
    const validatedValue = isNaN(newValue) ? 0 : newValue

    setChangeValue(validatedValue)

    const updateData = {
      qnt: validatedValue.toString(), // Convert to string here
      indexR: index,
    }
    dispatch(updatePurchaseOrdQnt(updateData))
  }
  const keyPressed = () => {
    // Your keypress handling logic here
  }

  const isDisabled = !(rowData.PAR_ID != 0 && (FormStatus === "Initiated" || FormStatus === "New"))

  return (
    <div
      className={`${
        rowData?.QUANTITY == 0 ? "border border-red-600" : ""
      } flex w-full items-center justify-center bg-[#E1EFF2] px-[3px] text-[14px] text-customblack`}
    >
      <input
        className="w-full bg-white py-[3px] text-center outline-none"
        type="number"
        onChange={setChange}
        onDoubleClick={(e) => e.currentTarget.select()}
        value={changeValue} // Always defined now
        disabled={isDisabled}
        ref={focRef}
        onKeyPress={keyPressed}
      />
    </div>
  )
}

export default PurchaseGridOrdQnt
