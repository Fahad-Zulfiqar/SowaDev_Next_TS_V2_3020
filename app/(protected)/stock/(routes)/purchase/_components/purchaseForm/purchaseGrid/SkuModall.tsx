"use client"
import React, { useState, useEffect } from "react"
import { RxCross1 } from "react-icons/rx"
import { GrDocumentUpdate } from "react-icons/gr"
import { IoIosClose } from "react-icons/io"
// import { RxCross1 } from "react-icons/rx";

import GridTable from "../../../../../../../../components/misc/pureComponents/GridTable/GridTable"
import InputTextEut from "../../../../../../../../components/misc/pureComponents/textinput/InputTextEut"
import CustomLotcell from "./CustomLotcell"
import PurchaseGridOrdQnt from "./PurchaseGridOrdQnt"
import PurchaseSiplitSubgrid from "./PurchaseSiplitSubgrid"
import SiplitAlocated from "./SiplitAlocated"
import SiplitLot from "./SiplitLot"
import splitPurchaseSplit from "./splitPurchaseSplit"
import useApiFetch from "../../../../../../../../customHook/useApiFetch"
import { useSelector, useDispatch } from "react-redux"
import {
  deleteSplitPostPurchaseDetail,
  setAvailableQuantity,
  setNewsplit,
  setSplitPostPurchaseDetail,
  setSplitPostPurchaseDetais,
} from "../../../redux/Purchase.slice"
import SplitMoreOption from "./SplitMoreOption"
import { RootState } from "../../../../../../../../redux/store"
import { CheckedItem, SkuModallProps, TableHeader } from "../../../types/PurchaseFormGrid"



function SkuModall({ isOpen, onClose, heading, setOpen, cancelButtonRef }: SkuModallProps) {
  const arr = useSelector((state: RootState) => state.PurchaseSlices.splitPostPurcahseDetail)
  const arr2 = useSelector((state: RootState) => state.PurchaseSlices.splitpurchaseOrderDetails)
  const [colaps, setColaps] = useState<boolean>(false)
  const [error, sendRequest] = useApiFetch()
  const [checkedAll, setCheckedAll] = useState<boolean>(false)
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([])
  const [availableQyt, setAvailableQyt] = useState<number | null>(null)

  const dispatch = useDispatch()

  const [head, setHead] = useState<TableHeader[]>([
    { title: "", slector: "", Wid: 0 },

    { title: "Part", slector: "", customComp: SiplitLot, Wid: 150 },

    {
      title: "Allocated Qty",
      slector: "QUANTITY",
      Wid: 120,
      customComp: SiplitAlocated,
    },

    {
      title: "Split",
      slector: "Split",
      Wid: 120,
      customComp: splitPurchaseSplit,
    },
  ])
  const apiUrlDetails = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrderDetails`
  const available = arr.reduce((acc, curr) => acc + curr.QUANTITY, 0)
  const newAvailableQuantity = arr?.length > 1 ? arr2[0]?.QUANTITY - available : arr2[0]?.QUANTITY
  useEffect(() => {
    // Check if updatedAvailableQuantity is less than 0, if yes, set it to 0
    if (newAvailableQuantity < 0) {
      setAvailableQyt(arr2[0]?.QUANTITY)
    } else {
      setAvailableQyt(newAvailableQuantity)
      dispatch(setAvailableQuantity(newAvailableQuantity))
    }
  }, [arr, arr2])

  const payloadDetails = {
    data: arr,
    action: "InventoryWeb",
    method: "PostPurchaseOrderDetails",
    username: "admin",
    type: "rpc",
    tid: "144",
  }
  // const token = localStorage.getItem('tokenSession')
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null

  const colapsfunc = () => {}

  if (!isOpen) {
    return null
  }
  const getProdectDetailResR = (data: any) => {
    if (data) {
      // dispatch(setRefresh(true)) pending,.. not defined
    }
  }
  const onSubmit = () => {
    const lotNumbers = arr?.map((item) => item?.LOT_NUMBER)

    if (arr2[0]?.QUANTITY == available && availableQyt == 0) {
      if (arr && arr.length > 0 && !arr.some((item) => !item.LOT_NUMBER)) {
        sendRequest(apiUrlDetails, "POST", payloadDetails, getProdectDetailResR, token)
        onClose()
      } else {
        alert("Please select or enter valid Lot Numbers.")
      }
    } else if (arr2[0]?.QUANTITY != available) {
      alert("Available Quantity must be equal to order Quantity")
    } else {
      alert("Please check the conditions and fill out all required fields.")
    }
  }

  const selectedRow = (index: number, data: any) => {}

  const checked = (rowI: number, rowData: any) => {
    return checkedItems.some((item) => item.rowI === rowI && item.rowData === rowData)
  }

  // const handleCheckboxChange = (rowI, rowData, data) => {
  //   if (rowData == "all" && checkedAll == false) {
  //     setCheckedAll(true)
  //     const data = arr?.Result?.map((SData, i) => {
  //       let obj = {}
  //       obj = { rowI: i, rowData: SData }
  //       return obj
  //     })

  //     setCheckedItems(arr)
  //   } else if (rowData == "all" && checkedAll == true) {
  //     setCheckedAll(false)
  //     setCheckedItems([])
  //   } else {
  //     if (checked(rowI, rowData)) {
  //       // Remove the item if it's already checked
  //       setCheckedItems(checkedItems.filter((item) => item.rowI !== rowI && item.rowData !== rowData))
  //     } else {
  //       // Add the item if it's not checked
  //       setCheckedItems([...checkedItems, { rowI, rowData }])
  //     }
  //   }
  // }

  const handleCheckboxChange = (rowI: number, rowData: any, data: any) => {
    if (rowData === "all" && !checkedAll) {
      setCheckedAll(true)
      const newCheckedItems = arr.map((SData, i) => ({ rowI: i, rowData: SData }))
      setCheckedItems(newCheckedItems)
    } else if (rowData === "all" && checkedAll) {
      setCheckedAll(false)
      setCheckedItems([])
    } else {
      if (checked(rowI, rowData)) {
        setCheckedItems(checkedItems.filter((item) => !(item.rowI === rowI && item.rowData === rowData)))
      } else {
        setCheckedItems([...checkedItems, { rowI, rowData }])
      }
    }
  }

  const onCloseMode = () => {
    // const newArr = []
    const newArr = {
      purID: "",
      puorder: "",
      par_id: "",
      cost: 0,
    }
    dispatch(setNewsplit(newArr))
    dispatch(setSplitPostPurchaseDetail(newArr))
    dispatch(setSplitPostPurchaseDetais(newArr))
    onClose()
  }

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-gray-50 bg-opacity-50 opacity-100 outline-none backdrop-blur-sm backdrop-filter focus:outline-none">
      <div className="relative mx-auto my-6 h-auto w-[90vw] rounded-lg border border-gray-200">
        <div className="rounded-md bg-white p-4 shadow-lg">
          {/* hedder for modal */}
          <div className="flex items-start justify-between border-b-[1px] border-gray-300">
            <h3 className="poppins text-[24px] leading-[30px] text-customblack">{heading}</h3>
            <div className="mb-2 flex items-center justify-between">
              <button
                // bg-[#6DB4B3] custom modal apply green
                // bg-[#007f9b] monday green
                className="mr-2 rounded-[4px] border border-gray-200 bg-customgreen p-2 text-sm text-white hover:bg-btnHoverGreen"
                onClick={onSubmit}
              >
                Apply
              </button>
              <button className="flex-col rounded-md text-gray-600 hover:bg-customGray" onClick={onCloseMode}>
                <RxCross1 className="p-2 text-4xl" />
              </button>
            </div>
          </div>
          {/* body of modal */}
          <div className="h-[40vh] overflow-auto">
            <GridTable
              head={head}
              row={arr2}
              setHead={setHead}
              // setSubHead={setSubHead}
              // subHead={subHead}
              // GridTitle="Active"
              MoreOpt={SplitMoreOption}
              onCloseMode={onCloseMode}
              // MoreOption={MoreOption}
              GridColor="green-400"
              GridColaps={false}
              colaps={colaps}
              setColaps={setColaps}
              colapsfunc={colapsfunc}
              addButton={false}
              // GriddFooterAdd={PurchaseGriddAdd}
              checkBoxShow={false}
              selectedRow={selectedRow}
              countName=""
              GriddFooterAdd={() => {}}
              isChecked={checked}
              handleCheckboxChange={handleCheckboxChange}
              setEdite={()=>{}}
               hActive 
               setHActive={()=>{}}
               setSubHead={()=>{}} GridTitle={()=>{}} SubGriddFooterAdd={()=>{}} MoreOption={()=>{}}
            />
          </div>
          <div className="ml-10 flex max-w-[170px] flex-col gap-2">
            <div className="flex items-center justify-between">
              <p className="m-0 font-medium">Order Quantity :</p>
              <span>{arr2[0]?.QUANTITY}</span>
            </div>
            <div className="flex items-center justify-between">
              <p className="m-0 font-medium">Available Quantity :</p>
              <span>{availableQyt}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SkuModall
