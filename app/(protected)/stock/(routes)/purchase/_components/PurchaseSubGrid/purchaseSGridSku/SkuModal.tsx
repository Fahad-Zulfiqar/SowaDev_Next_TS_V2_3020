"use client"
import React, { useState, useEffect } from "react"
import { useSelector, useDispatch } from "react-redux"
import { RxCross1 } from "react-icons/rx"
import GridTable from "../../../../../../../../components/misc/pureComponents/GridTable/GridTable"
import useApiFetch from "../../../../../../../../customHook/useApiFetch"
import {
  setAvailableQuantity,
  setNewsplit,
  setRefresh,
  setSplitPostPurchaseDetail,
  setSplitPostPurchaseDetais,
} from "../../../redux/Purchase.slice"
import SplitLot from "./SplitLot"
import SplitAlocated from "./SplitAlocated"
import SplitMoreOption from "./SplitMoreOption"
import SplitPurchaseSplit from "./SplitPurchaseSplit"

interface RowData {
  PURORD_ID: string
  PART_NUMBER: string
  PART_DESCRIPTION: string
  PURORDDET_ID?: string
  id?: string
  QUANTITY: number
  PAR_ID: number
  COST?: number
}

type CheckedRowData = RowData & {
  LOT_NUMBER?: string
  [key: string]: any
}

interface SkuModalProps {
  isOpen: boolean
  onClose: () => void
  heading: string
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
  cancelButtonRef: React.RefObject<HTMLButtonElement | null>
}

interface HeadItem {
  title: string
  slector: string
  Wid: number
  customComp?: React.ComponentType<any>
}

interface PurchaseDetail {
  PURORD_ID: string
  PART_NUMBER: string
  PART_DESCRIPTION: string
  PURORDDET_ID?: string
  id?: string
  QUANTITY: number
  PAR_ID: number
  COST?: number
  LOT_NUMBER?: string
  [key: string]: any
}

interface CheckedItem {
  rowI: number
  rowData: PurchaseDetail // This now matches RowData structure
}

interface RootState {
  PurchaseSlices: {
    splitPostPurcahseDetail: PurchaseDetail[]
    splitpurchaseOrderDetails: PurchaseDetail[]
  }
}

interface ApiPayload {
  data: any
  action: string
  method: string
  username: string
  type: string
  tid: string
}

interface PurchaseItem {
  LOT_NUMBER?: string
  QUANTITY: number
  // Add other properties that might exist in your items
}

interface PurchaseOrderPayload {
  purID: string
  puorder: string
  par_id: string
  cost: number
}

function SkuModal({ isOpen, onClose, heading, cancelButtonRef, setOpen }: SkuModalProps) {
  const arr = useSelector((state: RootState) => state.PurchaseSlices.splitPostPurcahseDetail)
  const arr2 = useSelector((state: RootState) => state.PurchaseSlices.splitpurchaseOrderDetails)
  const [colaps, setColaps] = useState<boolean>(false)
  let [error, sendRequest] = useApiFetch()
  const [checkedAll, setCheckedAll] = useState<boolean>(false)
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([])
  const [availableQyt, setAvailableQyt] = useState<number | null>(null)

  const dispatch = useDispatch()

  const [head, setHead] = useState<HeadItem[]>([
    { title: "", slector: "", Wid: 0 },

    { title: "Part", slector: "", customComp: SplitLot, Wid: 150 },

    {
      title: "Allocated Qty",
      slector: "QUANTITY",
      Wid: 120,
      customComp: SplitAlocated,
    },

    {
      title: "Split",
      slector: "Split",
      Wid: 120,
      customComp: SplitPurchaseSplit,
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
  }, [arr, arr2, availableQyt, dispatch])

  const payloadDetails: ApiPayload = {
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
    //console.log(data, 'dataa fetch')
    if (data) {
      dispatch(setRefresh(true))
    }
    // console.log('check response' , data);
  }
  const onSubmit = () => {
    // // review onSubmit if it misbehave... pending
    const lotNumbers = arr?.map((item) => item?.LOT_NUMBER)

    const emptyPayload: PurchaseOrderPayload = {
      purID: "",
      puorder: "",
      par_id: "",
      cost: 0,
    }

    if (arr2[0]?.QUANTITY == available && availableQyt == 0) {
      if (arr && arr.length > 0 && !arr.some((item) => !item.LOT_NUMBER)) {
        sendRequest(apiUrlDetails, "POST", payloadDetails, getProdectDetailResR, token)
        dispatch(setNewsplit({ ...emptyPayload }))
        dispatch(setSplitPostPurchaseDetail([]))
        dispatch(setSplitPostPurchaseDetais([]))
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

  const selectedRow = (index: number, data: any): void => {
    // // console.log('check slected row Data and index' , index , data);
  }

  const checked = (rowI: number, rowData: CheckedRowData): boolean => {
    return checkedItems.some((item) => item.rowI === rowI && JSON.stringify(item.rowData) === JSON.stringify(rowData))
  }

  const handleCheckboxChange = (rowI: number, rowData: RowData | "all", data: any): void => {
    if (rowData === "all") {
      if (!checkedAll) {
        setCheckedAll(true)
        const newCheckedItems =
          arr?.map((SData, i) => ({
            rowI: i,
            rowData: SData,
          })) || []
        setCheckedItems(newCheckedItems)
      } else {
        setCheckedAll(false)
        setCheckedItems([])
      }
    } else {
      if (checked(rowI, rowData)) {
        // Remove the item if it's already checked
        setCheckedItems(
          checkedItems.filter(
            (item) => !(item.rowI === rowI && JSON.stringify(item.rowData) === JSON.stringify(rowData))
          )
        )
      } else {
        // Add the item if it's not checked
        setCheckedItems([...checkedItems, { rowI, rowData }])
      }
    }
  }

  // const onCloseMode = () => {
  //   const newArr: PurchaseDetail[] = []        //pending for review
  //   dispatch(setNewsplit(newArr))
  //   dispatch(setSplitPostPurchaseDetail(newArr))
  //   dispatch(setSplitPostPurchaseDetais(newArr))
  //   onClose()
  // }

  const onCloseMode = () => {
    const emptyObject = {
      purID: "",
      puorder: "",
      par_id: "",
      cost: 0,
    }

    dispatch(setNewsplit(emptyObject))
    dispatch(setSplitPostPurchaseDetail([])) // These seem to expect arrays ---- pending for review
    dispatch(setSplitPostPurchaseDetais([]))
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
              selectedRow={selectedRow}
              isChecked={checked}
              handleCheckboxChange={handleCheckboxChange}
              countName="Product"
              GriddFooterAdd={()=>{}}
              hActive={false}
              setHActive={()=>{}}
              setEdite={()=>{}}
              setSubHead=""
              GridTitle=""
              SubGriddFooterAdd=""
              MoreOption={() => {}}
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

export default SkuModal
