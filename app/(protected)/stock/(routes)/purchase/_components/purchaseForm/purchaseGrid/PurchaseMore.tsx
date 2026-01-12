"use client"
import React, { useState } from "react"
import { BsArrowRightCircle } from "react-icons/bs"
import { GrExpand } from "react-icons/gr"
import { IoMdCopy } from "react-icons/io"
import { RiDeleteBin6Line } from "react-icons/ri"
import { TfiMoreAlt } from "react-icons/tfi"
import { useSelector, useDispatch } from "react-redux"
import { openSplitModall, subGridDelete } from "../../../redux/Purchase.slice"
import { RootState } from "../../../../../../../../redux/store"

interface PurchaseMoreProps {
  index: number
  rowData: any // Replace 'any' with a proper interface if you know the shape of rowData
}

const PurchaseMore: React.FC<PurchaseMoreProps> = ({ index, rowData }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const FormStatus = useSelector((state: RootState) => state.PurchaseSlices.FormStatus)

  const dispatch = useDispatch()
  const togglePopover = () => {
    setIsOpen(!isOpen)
  }
  return (
    <div className="relative size-full">
      <div className={`flex items-center justify-center bg-white px-[10px]`}>
        <span
          // onClick={() => selectedRow(rowI, rowData)}
          onClick={togglePopover}
          className={` ${isOpen == false && "bg-transparent"} ${
            isOpen ? "bg-[#cce5ff]" : "hover:bg-[#dcdfec]"
          } cursor-pointer rounded-md p-1`}
        >
          <TfiMoreAlt
            className={`text-[14px] ${isOpen == false && "text-transparent"} ${
              isOpen == true ? "text-customblack" : "group-hover:text-customblack"
            } `}
          />
        </span>
      </div>
      {isOpen && (
        <div className="absolute -right-[260px] -top-[25px] z-50 mt-2 w-[260px] rounded-lg border border-gray-300 bg-white shadow-lg">
          <div className="p-4">
            <div className="mr-2 flex w-full cursor-pointer items-center rounded-md p-1 text-[14px] text-customblack hover:bg-gray-100">
              <GrExpand className="mr-3 text-[16px]" />
              Open Project
            </div>
            <div className="mr-2 flex w-full cursor-pointer items-center rounded-md p-1 text-[14px] text-customblack hover:bg-gray-100">
              <BsArrowRightCircle className="mr-3 text-[16px]" />
              Move to
            </div>
            <div className="mr-2 flex w-full cursor-pointer items-center rounded-md p-1 text-[14px] text-customblack hover:bg-gray-100">
              <IoMdCopy className="mr-3 text-[16px]" />
              Duplicate
            </div>
            <div
              onClick={() => {
                if (FormStatus == "Initiated") {
                  dispatch(subGridDelete(index))
                }
              }}
              className={`mr-2 flex w-full cursor-pointer items-center rounded-md p-1 text-[14px] hover:bg-gray-100 ${
                FormStatus == "Initiated" ? "text-customblack" : "text-gray-200"
              } `}
            >
              <RiDeleteBin6Line className="mr-3 text-[16px]" />
              Delete
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PurchaseMore
