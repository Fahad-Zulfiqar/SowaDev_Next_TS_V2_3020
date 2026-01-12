import React, { useEffect, useState } from "react"
import { RiDeleteBin6Line } from "react-icons/ri"
import { TfiMoreAlt } from "react-icons/tfi"
import { useSelector, useDispatch } from "react-redux"
import { deleteSplitPostPurchaseDetail, setSplitPostPurchaseDetais } from "../../../redux/Purchase.slice"
import { RowData } from "../../../types/PurchaseSubGrid"
import { RootState } from "../../../../../../../../redux/store"

interface SplitMoreOptionProps extends RowData {
  index: number
}

const SplitMoreOption: React.FC<SplitMoreOptionProps> = ({ index, rowData }) => {
  const dispatch = useDispatch()
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const arr = useSelector((state: RootState) => state.PurchaseSlices.splitPostPurcahseDetail)
  const arr2 = useSelector((state: RootState) => state.PurchaseSlices.splitpurchaseOrderDetails)

  const handleDelete = () => {
    if (index != 0) {
      const updatedArr = arr.filter((item, key) => key != index)
      dispatch(deleteSplitPostPurchaseDetail(updatedArr))
      dispatch(setSplitPostPurchaseDetais(updatedArr))
      setIsOpen(false)
    }
  }

  // useEffect(() => {
  //   // Here, you can set the updatedArr to the local state if needed
  // }, [arr]);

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
            <div
              className="hover:bg- gray-100 mr-2 flex w-full cursor-pointer items-center rounded-md p-1 text-[14px] text-customblack"
              onClick={handleDelete}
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

export default SplitMoreOption
