"use client"
import React, { useState, useRef } from "react"
import { MdCallSplit } from "react-icons/md"
import SkuModall from "./SkuModall"
import { openSplitModall } from "../../../redux/Purchase.slice"
import { useSelector, useDispatch } from "react-redux"
import { RootState } from "../../../../../../../../redux/store"

interface PurchaseSiplitSubgridProps {
  rowData: any // Replace 'any' with a more specific type if possible
  index: number
}

const PurchaseSiplitSubgrid: React.FC<PurchaseSiplitSubgridProps> = ({ rowData, index }) => {
  const [isOpen, setOpen] = useState<boolean>(false)
  const dispatch = useDispatch()
  const cancelButtonRef = useRef<HTMLButtonElement>(null) // Remove the null union if not needed

  const onClose = () => {
    setOpen(false)
  }
  const FormStatus = useSelector((state: RootState) => state.PurchaseSlices.FormStatus)

  // // console.log('data and row data', rowData , index);

  const openModall = () => {
    setOpen(true)
    dispatch(openSplitModall(index))
  }
  return (
    <div
      aria-disabled={FormStatus == "Issued to Vendor" ? false : true}
      className="flex w-full items-center justify-center"
    >
      <MdCallSplit
        onClick={openModall}
        className={`text-green-500 ${FormStatus == "Issued to Vendor" ? "block" : "hidden"} text-[25px]`}
      />
      <SkuModall isOpen={isOpen} setOpen={setOpen} onClose={onClose} cancelButtonRef={cancelButtonRef} heading="" />
    </div>
  )
}

export default PurchaseSiplitSubgrid
