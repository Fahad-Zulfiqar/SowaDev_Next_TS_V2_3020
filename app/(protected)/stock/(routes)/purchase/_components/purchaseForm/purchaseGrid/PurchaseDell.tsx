"use client"
import React, { useState, useRef } from "react"
import { MdCallSplit, MdDelete } from "react-icons/md"
import SkuModall from "./SkuModall"
import { openSplitModall, subGridDelete } from "../../../redux/Purchase.slice"
import { useSelector, useDispatch } from "react-redux"
import { RootState } from "../../../../../../../../redux/store"
import { PurchaseDellProps } from "../../../types/PurchaseForm"


const PurchaseDell: React.FC<PurchaseDellProps> = ({ data, index, rowData }) => {
  const dispatch = useDispatch()
  const FormStatus = useSelector((state: RootState) => state.PurchaseSlices.FormStatus)

  return (
    <div aria-disabled={FormStatus == "Initiated" ? false : true} className="flex w-full items-center justify-center">
      <MdDelete onClick={() => dispatch(subGridDelete(index))} className={`text-[25px] text-red-500`} />
    </div>
  )
}

export default PurchaseDell
