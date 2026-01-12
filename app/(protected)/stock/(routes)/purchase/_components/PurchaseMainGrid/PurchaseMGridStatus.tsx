"use client"
import React, { useState } from "react"
import { useDispatch } from "react-redux"
import { openForm } from "../../redux/Purchase.slice"

type PurchaseStatus =
  | "Initiated"
  | "Issued to Vendor"
  | "Completed"
  | "Void"
  | "Ready for Receiving"
  | "Partially Ready for Receiving"
  | "Partially Received"

interface PurchaseMGridStatusProps {
  data?: PurchaseStatus
  rowData: {
    PURORD_ID: number
    [key: string]: any // For any additional properties that might exist
  }
  index: number
}

const PurchaseMGridStatus: React.FC<PurchaseMGridStatusProps> = ({ data, index, rowData }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false)

  const dispatch = useDispatch()
  const togglePopover = () => {
    if (data == "Initiated" || data == "Issued to Vendor") {
      setIsOpen(!isOpen)
    }
  }

  const handleOpenModal = () => {
    // setIsModalOpen(true);
    dispatch(openForm(rowData))
    setIsOpen(false)
  }

  // // console.log('custom comp data' , index , rowData);
  return (
    <div className="relative size-full">
      <div
        onClick={togglePopover}
        className={`flex h-full w-full cursor-pointer items-center justify-center ${data == "Completed" ? "bg-green-400" : data == "Issued to Vendor" ? "bg-cyan-400" : data == "Initiated" ? "bg-zinc-400" : data == "Void" ? "bg-yellow-400" : data == "Ready for Receiving" ? "bg-indigo-500" : data == "Partially Ready for Receiving" ? "bg-slate-400" : data == "Partially Received" ? "bg-slate-400" : ""} `}
      >
        <p className="line-clamp-1 text-[14px] leading-normal text-white">{data}</p>
      </div>

      {isOpen && (
        <div className="absolute -left-[60px] z-10 mt-2 w-[260px] rounded-lg border border-gray-300 bg-white shadow-lg">
          <div className="p-4">
            <div
              onClick={handleOpenModal}
              className={`my-2 w-full cursor-pointer bg-cyan-400 p-1 text-center text-white shadow-md ${data == "Initiated" ? "flex" : "hidden"} items-center justify-center`}
            >
              Issued to Vendor
            </div>

            <div
              onClick={handleOpenModal}
              className={`my-2 w-full cursor-pointer bg-indigo-500 p-1 text-center text-white shadow-md ${data == "Issued to Vendor" ? "flex" : "hidden"} items-center justify-center`}
            >
              Ready for Receiving
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PurchaseMGridStatus
