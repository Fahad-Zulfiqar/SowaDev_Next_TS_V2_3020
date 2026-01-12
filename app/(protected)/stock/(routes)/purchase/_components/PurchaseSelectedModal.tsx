"use client"
import React, { useState, useEffect } from "react"
import { BsArrowRightCircle } from "react-icons/bs"
import { CiFileOn } from "react-icons/ci"
import { FaRegCopy } from "react-icons/fa"
import { GoArchive } from "react-icons/go"
import { IoMdCopy } from "react-icons/io"
import { IoClose, IoExtensionPuzzleOutline } from "react-icons/io5"
import { PiArrowBendRightDown } from "react-icons/pi"
import { RiDeleteBin6Line } from "react-icons/ri"
import { useDispatch, useSelector } from "react-redux"
import { deleteRowsInOrder, readySubGridPayLoad, setRefresh, loaderToggle } from "../redux/Purchase.slice"
import useApiFetch from "../../../../../../customHook/useApiFetch"
import { RootState } from "../../../../../../redux/store"
import { ApiResponse } from "../../../../dashboard/types/ApiResponse"

interface PurchaseSelectedModalProps {
  isOpen: boolean
  closeModal: () => void
  checkedItems: number
  checkedSubItems?: Array<{
    rowData: {
      PURORD_ID: string
    }
  }>
}

function PurchaseSelectedModal({ isOpen, closeModal, checkedItems, checkedSubItems }: PurchaseSelectedModalProps) {
  const dispatch = useDispatch()
  let [error, sendRequest] = useApiFetch()
  const apiUrlPOrder = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrder`
  const apiUrlDetails = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrderDetails`
  const payload = useSelector((state: RootState) => state.PurchaseSlices.subPayload)

  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null

  const getProdectDetailRes = (data: ApiResponse) => {
    dispatch(setRefresh(true))
    dispatch(loaderToggle(false))
    closeModal()
  }
  const getAllTaskPOrder = (data: ApiResponse) => {
    if (data.CODE == "SUCCESS") {
      dispatch(loaderToggle(true))
      sendRequest(apiUrlDetails, "POST", payload.detailPayload, getProdectDetailRes, token)
    }
  }

  // useEffect(() => {
  //   if (payload != null && isOpen == true) {
  //     sendRequest(
  //       apiUrlPOrder,
  //       "POST",
  //       payload.formPayload,
  //       getAllTaskPOrder,
  //       token
  //     );
  //   }
  // }, [payload]);

  const onDelete = () => {
    sendRequest(apiUrlPOrder, "POST", payload.formPayload, getAllTaskPOrder, token)
  }

  const onDeleteHover = () => {
    if (!checkedSubItems || checkedSubItems.length === 0) {
      return
    }
    const checkedItems = {
      Pid: checkedSubItems[0]?.rowData.PURORD_ID,
      items: checkedSubItems,
    }
    dispatch(deleteRowsInOrder(checkedItems))
    dispatch(readySubGridPayLoad({ id: checkedSubItems[0]?.rowData.PURORD_ID }))
  }

  return (
    <div className={`fixed bottom-10 z-[100] w-[100vw] ${isOpen ? "block" : "hidden"}`}>
      <div className="m-auto flex h-[63px] w-[800px] overflow-hidden rounded-md bg-white shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_10px_10px_30px_4px_rgba(45,78,255,0.15)]">
        <div className="flex w-[63px] items-center justify-center bg-[#0073EA] text-[24px] text-white">
          {checkedItems}
        </div>
        <div className="flex grow">
          <div className="flex h-full w-[256px] items-center pl-[20px] text-[20px] font-thin text-customblack">
            Purchase Selected
          </div>
          <div className="flex w-[71px] cursor-pointer">
            <div className="flex h-full items-center justify-center text-customblack">
              <div className="group">
                <IoMdCopy className="m-auto cursor-pointer text-[20px] group-hover:text-customblue" />
                <span className="text-[12px]">Duplicate</span>
              </div>
            </div>
          </div>

          <div className="mr-[20px] flex cursor-pointer">
            <div className="flex h-full items-center justify-center text-customblack">
              <div className="group">
                <CiFileOn className="m-auto cursor-pointer text-[20px] group-hover:text-customblue" />
                <span className="text-[12px]">Export</span>
              </div>
            </div>
          </div>
          <div className="mr-[20px] flex cursor-pointer">
            <div className="flex h-full items-center justify-center text-customblack">
              <div className="group">
                <GoArchive className="m-auto cursor-pointer text-[20px] group-hover:text-customblue" />
                <span className="text-[12px]">Archive</span>
              </div>
            </div>
          </div>
          <div className="mr-[20px] flex cursor-pointer">
            <div className="flex h-full items-center justify-center text-customblack">
              <div className="group" onMouseEnter={() => onDeleteHover()} onClick={() => onDelete()}>
                <RiDeleteBin6Line className="m-auto cursor-pointer text-[20px] group-hover:text-customblue" />
                <span className="text-[12px]">Delete</span>
              </div>
            </div>
          </div>

          <div className="mr-[20px] flex cursor-pointer">
            <div className="flex h-full items-center justify-center text-customblack">
              <div className="group">
                <PiArrowBendRightDown className="m-auto cursor-pointer text-[20px] group-hover:text-customblue" />
                <span className="text-[12px]">Convert</span>
              </div>
            </div>
          </div>

          <div className="mr-[20px] flex cursor-pointer">
            <div className="flex h-full items-center justify-center text-customblack">
              <div className="group">
                <BsArrowRightCircle className="m-auto cursor-pointer text-[20px] group-hover:text-customblue" />
                <span className="text-[12px]">Move to</span>
              </div>
            </div>
          </div>

          <div className="mr-[20px] flex">
            <div className="flex h-full items-center justify-center text-customblack">
              <div className="group">
                <IoExtensionPuzzleOutline className="m-auto cursor-pointer text-[20px] group-hover:text-customblue" />
                <span className="text-[12px]">App</span>
              </div>
            </div>
          </div>
        </div>
        <div
          onClick={() => closeModal()}
          className="flex w-[63px] items-center justify-center border-l-2 border-l-[#c3c6d4] text-[24px] text-customblack"
        >
          <IoClose />
        </div>
      </div>
    </div>
  )
}

export default PurchaseSelectedModal

// "use client"
// import React, { useState, useEffect } from "react"
// import { BsArrowRightCircle } from "react-icons/bs"
// import { CiFileOn } from "react-icons/ci"
// import { FaRegCopy } from "react-icons/fa"
// import { GoArchive } from "react-icons/go"
// import { IoMdCopy } from "react-icons/io"
// import { IoClose, IoExtensionPuzzleOutline } from "react-icons/io5"
// import { PiArrowBendRightDown } from "react-icons/pi"
// import { RiDeleteBin6Line } from "react-icons/ri"
// import { useDispatch, useSelector } from "react-redux"
// import { deleteRowsInOrder, readySubGridPayLoad, setRefresh, loaderToggle } from "../redux/Purchase.slice"
// import useApiFetch from "../../../../../../customHook/useApiFetch"

// function PurchaseSelectedModal({ isOpen, closeModal, checkedItems, checkedSubItems }) {
//   const dispatch = useDispatch()
//   let [error, sendRequest] = useApiFetch()
//   const apiUrlPOrder = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrder`
//   const apiUrlDetails = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrderDetails`
//   const payload = useSelector((state) => state.PurchaseSlices.subPayload)

//   const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null

//   const getProdectDetailRes = (data) => {
//     dispatch(setRefresh(true))
//     dispatch(loaderToggle(false))
//     closeModal()
//   }
//   const getAllTaskPOrder = (data) => {
//     if (data.CODE == "SUCCESS") {
//       dispatch(loaderToggle(true))
//       sendRequest(apiUrlDetails, "POST", payload.detailPayload, getProdectDetailRes, token)
//     }
//   }

//   // useEffect(() => {
//   //   if (payload != null && isOpen == true) {
//   //     sendRequest(
//   //       apiUrlPOrder,
//   //       "POST",
//   //       payload.formPayload,
//   //       getAllTaskPOrder,
//   //       token
//   //     );
//   //   }
//   // }, [payload]);

//   const onDelete = () => {
//     sendRequest(apiUrlPOrder, "POST", payload.formPayload, getAllTaskPOrder, token)
//   }

//   const onDeleteHover = () => {
//     const checkedItems = {
//       Pid: checkedSubItems[0]?.rowData.PURORD_ID,
//       items: checkedSubItems,
//     }
//     dispatch(deleteRowsInOrder(checkedItems))
//     dispatch(readySubGridPayLoad({ id: checkedSubItems[0]?.rowData.PURORD_ID }))
//   }

//   return (
//     <div className={`fixed bottom-10 z-[100] w-[100vw] ${isOpen ? "block" : "hidden"}`}>
//       <div className="m-auto flex h-[63px] w-[800px] overflow-hidden rounded-md bg-white shadow-[-10px_-10px_30px_4px_rgba(0,0,0,0.1),_10px_10px_30px_4px_rgba(45,78,255,0.15)]">
//         <div className="flex w-[63px] items-center justify-center bg-[#0073EA] text-[24px] text-white">
//           {checkedItems}
//         </div>
//         <div className="flex grow">
//           <div className="flex h-full w-[256px] items-center pl-[20px] text-[20px] font-thin text-customblack">
//             Purchase Selected
//           </div>
//           <div className="flex w-[71px] cursor-pointer">
//             <div className="flex h-full items-center justify-center text-customblack">
//               <div className="group">
//                 <IoMdCopy className="m-auto cursor-pointer text-[20px] group-hover:text-customblue" />
//                 <span className="text-[12px]">Duplicate</span>
//               </div>
//             </div>
//           </div>

//           <div className="mr-[20px] flex cursor-pointer">
//             <div className="flex h-full items-center justify-center text-customblack">
//               <div className="group">
//                 <CiFileOn className="m-auto cursor-pointer text-[20px] group-hover:text-customblue" />
//                 <span className="text-[12px]">Export</span>
//               </div>
//             </div>
//           </div>
//           <div className="mr-[20px] flex cursor-pointer">
//             <div className="flex h-full items-center justify-center text-customblack">
//               <div className="group">
//                 <GoArchive className="m-auto cursor-pointer text-[20px] group-hover:text-customblue" />
//                 <span className="text-[12px]">Archive</span>
//               </div>
//             </div>
//           </div>
//           <div className="mr-[20px] flex cursor-pointer">
//             <div className="flex h-full items-center justify-center text-customblack">
//               <div className="group" onMouseEnter={() => onDeleteHover()} onClick={() => onDelete()}>
//                 <RiDeleteBin6Line className="m-auto cursor-pointer text-[20px] group-hover:text-customblue" />
//                 <span className="text-[12px]">Delete</span>
//               </div>
//             </div>
//           </div>

//           <div className="mr-[20px] flex cursor-pointer">
//             <div className="flex h-full items-center justify-center text-customblack">
//               <div className="group">
//                 <PiArrowBendRightDown className="m-auto cursor-pointer text-[20px] group-hover:text-customblue" />
//                 <span className="text-[12px]">Convert</span>
//               </div>
//             </div>
//           </div>

//           <div className="mr-[20px] flex cursor-pointer">
//             <div className="flex h-full items-center justify-center text-customblack">
//               <div className="group">
//                 <BsArrowRightCircle className="m-auto cursor-pointer text-[20px] group-hover:text-customblue" />
//                 <span className="text-[12px]">Move to</span>
//               </div>
//             </div>
//           </div>

//           <div className="mr-[20px] flex">
//             <div className="flex h-full items-center justify-center text-customblack">
//               <div className="group">
//                 <IoExtensionPuzzleOutline className="m-auto cursor-pointer text-[20px] group-hover:text-customblue" />
//                 <span className="text-[12px]">App</span>
//               </div>
//             </div>
//           </div>
//         </div>
//         <div
//           onClick={() => closeModal()}
//           className="flex w-[63px] items-center justify-center border-l-2 border-l-[#c3c6d4] text-[24px] text-customblack"
//         >
//           <IoClose />
//         </div>
//       </div>
//     </div>
//   )
// }

// export default PurchaseSelectedModal
