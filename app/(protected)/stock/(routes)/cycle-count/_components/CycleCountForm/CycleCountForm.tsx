// import React, { useEffect, useState } from "react"
// import GridTable from "../../../../../../../components/misc/pureComponents/GridTable/GridTable"
// import MoreOption from "../../../../../../../components/misc/pureComponents/GridTable/MoreOption"
// import { GoEye, GoHome } from "react-icons/go"
// import { GrDocumentText } from "react-icons/gr"
// import useApiFetch from "../../../../../../../customHook/useApiFetch"
// import { useDispatch, useSelector } from "react-redux"
// import LotNumber from "./LotNumber"
// import CycleCountQTY from "./CycleCountQTY"
// import PhysicalCountFormHeader from "./CycleCountFormHeader"
// import {
//   Administration,
//   PhysicalCount,
// } from "../../../../../../../components/misc/pureComponents/constants/apiConstant"
// // import {
// //   setLoader,
// //   setLocations,
// //   setPhysicalCountDetails,
// //   setPhysicalCountForm,
// //   updateNotes,
// //   updatePCEmpty,
// // } from "../../redux/CycleCountSlice";
// import {
//   setLoader,
//   setLocations,
//   setPhysicalCountDetails,
//   setPhysicalCountForm,
//   updateNotes,
//   updatePCEmpty,
// } from "../../redux/CycleCountSlice"
// import moment from "moment"
// import PCAdjustment from "./CycleCountAdjustment"
// import SecLocSelect from "./SecLocSelect"
// import BinLocSelect from "./BinLocSelect"
// import RowLocSelect from "./RowLocSelect"
// import ItemSplit from "./ItemSplit"
// import PhysicalCountForm from "./../../../physical-count/_components/PhysicalCountForm/PhysicalCountForm"

// // Define types for the component state and props
// interface CycleCountFormProps {}

// interface Payload {
//   data: {
//     PHYCOU_ID: string
//     OFFSET: string
//     ORDER?: string
//     ACTIVE_FLAG?: string
//     SEARCH?: string
//     RNUM_FROM?: string
//     RNUM_TO?: string
//     WAR_ID?: string
//   }
//   action: string
//   method: string
//   type: string
//   tid: string
//   username: string
// }

// interface ApiResponse {
//   CODE: string
//   Result: Array<{
//     PHYCOU_ID: string
//     WAR_ID: string
//     // Add other properties based on the actual structure of the Result items
//   }>
// }
// interface GridTableProps {
//   head: any
//   row: any
//   subHead?: any // Make this property optional
//   setHead: any
//   setSubHead?: any // Make this property optional
//   GridTitle: any
//   GridColor: any
//   GridColaps?: any // Make this property optional
//   colaps: any
//   setColaps: any
//   colapsfunc: any
//   addButton: any
//   GriddFooterAdd?: any // Make this property optional
//   SubGriddFooterAdd?: any // Make this property optional
//   // ... and so on
// }
// const CycleCountForm: React.FC<CycleCountFormProps> = () => {
//   return null
// }

// const getLocations = (res: any) => {
//   const dispatch = useDispatch()
//   const [error, sendRequest] = useApiFetch()
//   if (res?.CODE === "SUCCESS") {
//     let secOptions: string[] = []
//     let rowOptions: string[] = []
//     let binOptions: string[] = []

//     let locList = res?.Result?.Results.map((item: any) => {
//       let location = item.LOCATION
//       const hasAlphabets = /[A-Za-z]{2,}/.test(location)
//       if (location === "SOSROSBOS") {
//         location = "OS"
//       } else if (hasAlphabets) {
//         location = location.replace(/[SRB]/g, "")
//       }
//       if (!secOptions.includes(item?.SECTION)) {
//         secOptions.push(item?.SECTION)
//       }
//       if (!rowOptions.includes(item?.ROW)) {
//         rowOptions.push(item?.ROW)
//       }
//       if (!binOptions.includes(item?.BIN)) {
//         binOptions.push(item?.BIN)
//       }
//       return { ...item, value: item.LOCATION, label: location }
//     })

//     const customSort = (a: string, b: string) => {
//       if (a === "OS") return 1 // "OS" goes to the end
//       if (b === "OS") return -1 // "OS" goes to the end
//       return a.localeCompare(b) // Sort strings
//     }

//     secOptions = secOptions.sort(customSort)
//     rowOptions = rowOptions.sort(customSort)
//     binOptions = binOptions.sort(customSort)
//     dispatch(
//       setLocations({
//         sec: secOptions,
//         row: rowOptions,
//         bin: binOptions,
//         loc: locList,
//       })
//     )
//   }
// }

// const getAllTask = (data: ApiResponse) => {
//   const PCIndex = useSelector((state: any) => state.CycleCountSlice.PCIndex)

//   const payload: Payload = {
//     data: {
//       PHYCOU_ID: `${PCIndex?.PHYCOU_ID}`,
//       OFFSET: "+5.00",
//     },
//     action: "InventoryWeb",
//     method: "GetPhysicalCount",
//     type: "rpc",
//     tid: "144",
//     username: "admin",
//   }

//   const payloadDetail: Payload = {
//     data: {
//       PHYCOU_ID: `${PCIndex?.PHYCOU_ID}`,
//       OFFSET: "+5:00",
//       ORDER: "ORDER BY 1 DESC",
//     },
//     action: "InventoryWeb",
//     method: "GetPhysicalCountDetails",
//     type: "rpc",
//     tid: "144",
//     username: "admin",
//   }
//   const cycleCountForm = useSelector((state: any) => state.CycleCountSlice.CycleCountForm[0])
//   const physicalCountDetails = useSelector((state: any) => state.CycleCountSlice.physicalCountDetails)

//   const accessToken = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null
//   const dispatch = useDispatch()
//   const [error, sendRequest] = useApiFetch()
//   const [form, setForm] = useState<any>(null)
//   const [detail, setDetail] = useState<any[]>([])
//   const [colaps, setColaps] = useState<boolean>(false)
//   const [checkedItems, setCheckedItems] = useState<any[]>([])
//   const [checkedAll, setCheckedAll] = useState<boolean>(false)
//   const [activeTab, setActiveTab] = useState<number>(0)
//   if (data.CODE === "SUCCESS") {
//     setForm(data.Result[0])
//     dispatch(setPhysicalCountForm(data.Result))
//     dispatch(setLoader(false))
//     if (data.CODE === "SUCCESS") {
//       setForm(data.Result[0])
//       dispatch(setPhysicalCountForm(data.Result))
//       dispatch(setLoader(false))
//       const warehouseLocationPayload: Payload = {
//         action: "Administration",
//         data: {
//           PHYCOU_ID: data.Result[0].PHYCOU_ID,
//           ACTIVE_FLAG: "Y",
//           SEARCH: "",
//           ORDER: "LOCATION ASC",
//           RNUM_FROM: "1",
//           RNUM_TO: "100000",
//           OFFSET: "",
//           WAR_ID: data.Result[0].WAR_ID,
//         },
//         method: "GetWarehouseLocationList",
//         tid: "144",
//         type: "rpc",
//         username: "admin",
//       }
//       if (sendRequest && warehouseLocationPayload) {
//         sendRequest(
//           Administration.GetWareHouseLocations,
//           "POST",
//           warehouseLocationPayload as unknown as null | undefined,
//           getLocations,
//           accessToken as null | undefined
//         )
//       }
//       const getDetail = (data: ApiResponse) => {
//         if (data.CODE === "SUCCESS") {
//           setDetail(data.Result)
//           dispatch(setPhysicalCountDetails(data.Result))
//         }
//       }

//       useEffect(() => {
//         dispatch(setLoader(true))
//         if (sendRequest) {
//           sendRequest(
//             PhysicalCount.GetPhysicalCount,
//             "POST",
//             payload as unknown as null | undefined,
//             getAllTask,
//             accessToken as unknown as null | undefined
//           )
//           sendRequest(
//             PhysicalCount.GetPhysicalCountDetails,
//             "POST",
//             payloadDetail as unknown as null | undefined,
//             getDetail,
//             accessToken as unknown as null | undefined
//           )
//         }
//       }, [])
//       const initialHead = [
//         { title: "", slector: "", Wid: 0 },
//         { title: "Sec", slector: "SECTION", customComp: SecLocSelect, Wid: 40 },
//         { title: "Row", slector: "ROW_NUMBER", customComp: RowLocSelect, Wid: 40 },
//         { title: "Bin", slector: "BIN_NUMBER", customComp: BinLocSelect, Wid: 40 },
//         { title: "Item", slector: "PART_NUMBER", customComp: ItemSplit, Wid: 250 },
//         { title: "Product", slector: "SKU_MANUFACTURE", Wid: 20 },
//         { title: "OH QTY", slector: "ONHAND_QTY", Wid: 120 },
//         { title: "LOT", slector: "LOT_NUMBER", customComp: LotNumber, Wid: 120 },
//         {
//           title: "Count",
//           slector: "COUNT_QTY",
//           customComp: CycleCountQTY,
//           Wid: 120,
//         },
//         {
//           title: "Adjustment",
//           slector: "ADJUSTMENT",
//           customComp: PCAdjustment,
//           Wid: 120,
//         },
//       ]

//       const [head, setHead] = useState(initialHead)
//       const [hideOnhandQty, setHideOnhandQty] = useState<boolean>(cycleCountForm?.ONHAND_BLANK_FLAG === "Y")

//       useEffect(() => {
//         const updatedHead = initialHead.map((column) => {
//           if (column.slector === "ONHAND_QTY") {
//             return hideOnhandQty ? { ...column, hidden: true } : column
//           }
//           return column
//         })
//         setHead(updatedHead)
//       }, [hideOnhandQty])

//       const colapsfuncComp = () => {}
//       const selectedRow = (index: number, data: any) => {}
//       const handleCheckboxChange = (rowI: number, rowData: any) => {
//         if (rowData === "all" && !checkedAll) {
//           setCheckedAll(true)
//           const arr = data?.Result?.map((SData: any, i: number) => ({ rowI: i, rowData: SData }))
//           setCheckedItems(arr)
//         } else if (rowData === "all" && checkedAll) {
//           setCheckedAll(false)
//           setCheckedItems([])
//         } else {
//           if (checked(rowI, rowData)) {
//             setCheckedItems(checkedItems.filter((item) => item.rowI !== rowI && item.rowData !== rowData))
//           } else {
//             setCheckedItems([...checkedItems, { rowI, rowData }])
//           }
//         }
//       }

//       const checked = (rowI: number, rowData: any) => {
//         return checkedItems.some((item) => item.rowI === rowI && item.rowData === rowData)
//       }

//       const handleTabClick = (warid: string, index: number) => {
//         setActiveTab(index)
//       }

//       const tabs = [
//         {
//           label: "Overview",
//           icon: <GoHome />,
//         },
//         {
//           label: "History",
//           icon: "",
//         },
//       ]

//       const updateNote = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
//         dispatch(updateNotes(e.target.value))
//       }

//       const listPayload: Payload = {
//         data: {
//           PHYCOU_ID: cycleCountForm?.WAR_ID || "", // Ensure PHYCOU_ID is defined
//           OFFSET: "+5.00",
//           // Removed NON_STOCK_FLAG as it was not defined in the Payload interface
//         },
//         action: "InventoryWeb",
//         method: "GetAutoPCDetailList",
//         username: "admin",
//         type: "rpc",
//         tid: "144",
//       }

//       const getList = (data: any) => {
//         if (data.CODE === "SUCCESS") {
//           const physicalDetail = data.Result.map((items: any) => ({
//             ...items,
//             PART_NUMBER: items.PART_CODE,
//             ONHAND_QTY: items.OH_QTY,
//             PHYCOU_ID: cycleCountForm.PHYCOU_ID,
//           }))
//           dispatch(setPhysicalCountDetails(physicalDetail))
//         }
//       }

//       const generateList = () => {
//         if (sendRequest) {
//           const correctPropertyName = "GetFiscalYearList" // Replace with the correct property name
//           const correctPayload = null // Replace with the correct payload
//           const token = accessToken === null || accessToken === undefined ? undefined : null // Convert string to null

//           sendRequest(Administration[correctPropertyName], "POST", correctPayload, getList, token)
//         }
//       }
//       const toggleOnhandQtyVisibility = () => {
//         setHideOnhandQty(!hideOnhandQty)
//         const checkCon = {
//           oh: hideOnhandQty ? "N" : "Y",
//           ee: hideOnhandQty ? "N" : "Y",
//         }
//         dispatch(updatePCEmpty(checkCon))
//       }

//       return (
//         <div className="flex h-[80vh] gap-2 overflow-hidden">
//           <div className="flex flex-col rounded border border-gray-300 bg-white lg:w-9/12">
//             <PhysicalCountFormHeader />
//             <div className="h-[74vh] overflow-scroll bg-white pr-2">
//               <GridTable
//                 head={head}
//                 row={physicalCountDetails}
//                 subHead={null}
//                 setHead={null}
//                 setSubHead={null}
//                 GridTitle="Items"
//                 GridColor="#4ade80"
//                 GridColaps={false}
//                 colaps={false}
//                 setColaps={null}
//                 colapsfunc={null}
//                 addButton={false}
//                 GriddFooterAdd={null}
//                 SubGriddFooterAdd={null}
//                 selectedRow={selectedRow}
//                 MoreOpt={MoreOption}
//                 isChecked={checked}
//                 checkBoxShow={false}
//                 moreOptShow={false}
//                 handleCheckboxChange={handleCheckboxChange}
//                 subAddButton={false}
//                 idKey={null}
//                 handleSubCheckboxChange={null}
//                 isSubChecked={false}
//                 Pagination={null}
//                 countName={undefined}
//                 subActiveKey={null}
//                 subInActiveVal={null}
//                 subGridOpen={false}
//                 subRow={null}
//                 setEdite={null}
//                 hActive={false}
//                 setHActive={null}
//                 tableHRef={null}
//               />
//             </div>
//           </div>
//           <div className="rounded border border-gray-300 bg-white lg:w-1/4">
//             <div className="flex flex-col p-3">
//               <div className="flex items-center justify-between">
//                 <div className="flex">
//                   <div className="mr-1 flex h-8 items-center justify-center rounded-sm border border-gray-300 px-2">
//                     <span className="text-[14px] font-normal">Edit</span>
//                   </div>
//                   <div className="flex h-8 items-center justify-center rounded-sm border border-gray-300 px-2">
//                     <GoEye className="mr-2 text-[14px] font-normal" />
//                     <span className="text-[14px] font-normal">Preview</span>
//                   </div>
//                   <GrDocumentText size={32} />
//                 </div>
//                 <div className="flex flex-col justify-end">
//                   <h2 className="text-[24px] font-normal leading-[24px] text-customblack">
//                     {cycleCountForm?.PC_NUMBER}
//                   </h2>
//                   <p className="text-right text-[14px] font-normal leading-[24px] text-[#6b7280]">
//                     {moment(cycleCountForm?.PC_DATE).format("DD / MM / YYYY")}
//                   </p>
//                 </div>
//               </div>
//               <div className="mt-4 flex gap-1 font-normal">
//                 {tabs.map((tab, index) => (
//                   <React.Fragment key={index}>
//                     <div className={`${activeTab === index ? "border-b-[2px] border-b-customblue pb-[3px]" : ""}`}>
//                       <button
//                         className={`flex items-center ${
//                           activeTab === index
//                             ? "relative gap-2 rounded-[4px] p-[8px] text-[14px] text-customblack after:absolute after:right-[0px] after:h-[16px] after:border-r-[1px] after:border-solid after:border-[#d0d4e4] after:content-[''] hover:bg-customLightGray"
//                             : "relative gap-2 rounded-[4px] p-[8px] text-[14px] text-customblack after:absolute after:right-[0px] after:h-[16px] after:border-r-[1px] after:border-solid after:border-[#d0d4e4] after:content-[''] hover:bg-customLightGray"
//                         }`}
//                         onClick={() => handleTabClick(tab.label, index)}
//                       >
//                         {tab.icon}
//                         {tab.label}
//                       </button>
//                     </div>
//                   </React.Fragment>
//                 ))}
//               </div>
//               <div className="mt-2 w-full border border-gray-300" />
//               <div className="mt-2 flex flex-col">
//                 <span className="text-[14px] text-customblack">Status</span>
//                 <div className="mt-2 flex w-full items-center justify-center rounded-sm bg-[#28b44c] py-1 text-white">
//                   {cycleCountForm?.PC_STATUS}
//                 </div>
//               </div>
//               <div className="mt-2 flex flex-col">
//                 <span className="text-[14px] text-customblack">Priority</span>
//                 <div className="mt-2 flex h-7 w-full items-center justify-center rounded-sm bg-[#ffcc0c] py-1 text-white"></div>
//               </div>
//               <div className="flex justify-between">
//                 <div className="mt-6 flex flex-col justify-start">
//                   <div className="flex items-center">
//                     <input
//                       onClick={toggleOnhandQtyVisibility}
//                       id="checked-checkbox"
//                       type="checkbox"
//                       checked={hideOnhandQty}
//                       className="h-4 w-4 rounded border-gray-300 bg-gray-100 text-blue-600 focus:ring-blue-500"
//                     />
//                     <label htmlFor="checked-checkbox" className="ms-2 text-sm font-medium text-gray-900">
//                       Exclude Blank
//                     </label>
//                   </div>
//                   <div className="mt-6 flex items-center">
//                     <input
//                       id="default-checkbox"
//                       type="checkbox"
//                       value=""
//                       className="h-4 w-4 rounded border-gray-300 bg-gray-100 text-blue-600 focus:ring-blue-500"
//                     />
//                     <label htmlFor="default-checkbox" className="ms-2 text-sm font-medium text-gray-900">
//                       Blank Physical
//                     </label>
//                   </div>
//                 </div>
//                 <div className="mt-6 flex flex-col justify-start">
//                   <div className="flex items-center">
//                     <input
//                       id="default-checkbox"
//                       type="checkbox"
//                       value=""
//                       className="h-4 w-4 rounded border-gray-300 bg-gray-100 text-blue-600 focus:ring-blue-500"
//                     />
//                     <label htmlFor="default-checkbox" className="ms-2 text-sm font-medium text-gray-900">
//                       Exclude Empty Rows
//                     </label>
//                   </div>

//                   <div className="mt-6 flex items-center">
//                     <input
//                       id="default-checkbox"
//                       type="checkbox"
//                       value=""
//                       className="h-4 w-4 rounded border-gray-300 bg-gray-100 text-blue-600 focus:ring-blue-500"
//                     />
//                     <label htmlFor="default-checkbox" className="ms-2 text-sm font-medium text-gray-900">
//                       Include Expired
//                     </label>
//                   </div>
//                 </div>
//               </div>
//               <div className="mt-6 w-full border border-gray-300" />
//               <div className="mt-6">
//                 <textarea
//                   id="message"
//                   rows={4}
//                   className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
//                   placeholder="Notes"
//                   value={cycleCountForm?.NOTES}
//                   onChange={updateNote}
//                 />
//               </div>
//               <div className="mt-6 flex justify-between">
//                 <div className="border-b border-gray-300">Completed By</div>
//                 <div className="border-b border-gray-300">Completed By</div>
//               </div>
//               <div className="mt-6 flex justify-between">
//                 <div className="w-1/2">Signature</div>
//                 <div className="w-1/2">
//                   <textarea
//                     id="message"
//                     rows={2}
//                     className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )
//     }
//   }
// }
// export default CycleCountForm

import React, { useEffect, useState } from "react"
import GridTable from "../../../../../../../components/misc/pureComponents/GridTable/GridTable"
import MoreOption from "../../../../../../../components/misc/pureComponents/GridTable/MoreOption"
import { GoEye, GoHome } from "react-icons/go"
import { GrDocumentText } from "react-icons/gr"
import useApiFetch from "../../../../../../../customHook/useApiFetch"
import { useDispatch, useSelector } from "react-redux"
import LotNumber from "./LotNumber"
import CycleCountQTY from "./CycleCountQTY"
import PhysicalCountFormHeader from "./CycleCountFormHeader"
import {
  Administration,
  PhysicalCount,
} from "../../../../../../../components/misc/pureComponents/constants/apiConstant"
import {
  setLoader,
  setLocations,
  setPhysicalCountDetails,
  setPhysicalCountForm,
  updateNotes,
  updatePCEmpty,
} from "../../redux/CycleCountSlice"
import moment from "moment"
import PCAdjustment from "./CycleCountAdjustment"
import SecLocSelect from "./SecLocSelect"
import BinLocSelect from "./BinLocSelect"
import RowLocSelect from "./RowLocSelect"
import ItemSplit from "./ItemSplit"

// Define types for the component state and props
interface CycleCountFormProps {}

// Define the structure for CycleCountFormItem
interface CycleCountFormItem {
  PHYCOU_ID: string
  WAR_ID: string
  APPROVED_FLAG: string
  ASOF_DATE: string
  CYCLE_COUNT_FLAG: string
  DESCRIPTION: string
  LOCATION: string
  NOTES: string
  ONHAND_BLANK_FLAG: string
  PC_DATE: string
  PC_NUMBER: string
  PC_STATUS: string
  EXCLUDE_EMPTY: string
  FINILIZE_TYPE: string
  FINZ_FLAG: string
  FINZ_USE_ID: string
  INCLUDE_EXPIRED_FLAG: string
  LOCATION_BLANK_FLAG: string
  NON_STOCK_ITMES_FLAG: string
  USE_ID_APPROVED_BY: string
  USE_ID_ASSIGNED_TO: string
  USE_ID_PREPARED_BY: string
  VOID_FLAG: string
  VOID_NOTES: string
  [key: string]: any
}

interface Payload {
  data: {
    PHYCOU_ID: string
    OFFSET: string
    ORDER?: string
    ACTIVE_FLAG?: string
    SEARCH?: string
    RNUM_FROM?: string
    RNUM_TO?: string
    WAR_ID?: string
  }
  action: string
  method: string
  type: string
  tid: string
  username: string
}

interface ApiResponse {
  CODE: string
  Result: Array<any>
}

const CycleCountForm: React.FC<CycleCountFormProps> = () => {
  const dispatch = useDispatch()
  const [error, sendRequest] = useApiFetch()
  const cycleCountForm = useSelector((state: any) => state.CycleCountSlice.CycleCountForm[0] || {})
  const physicalCountDetails = useSelector((state: any) => state.CycleCountSlice.physicalCountDetails || [])
  const PCIndex = useSelector((state: any) => state.CycleCountSlice.PCIndex || {})

  const accessToken = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null
  const [form, setForm] = useState<CycleCountFormItem | null>(null)
  const [detail, setDetail] = useState<any[]>([])
  const [colaps, setColaps] = useState<boolean>(false)
  const [checkedItems, setCheckedItems] = useState<any[]>([])
  const [checkedAll, setCheckedAll] = useState<boolean>(false)
  const [activeTab, setActiveTab] = useState<number>(0)
  const [hideOnhandQty, setHideOnhandQty] = useState<boolean>(cycleCountForm?.ONHAND_BLANK_FLAG === "Y")

  const getLocations = (res: any) => {
    if (res?.CODE === "SUCCESS") {
      let secOptions: string[] = []
      let rowOptions: string[] = []
      let binOptions: string[] = []

      let locList = res?.Result?.Results.map((item: any) => {
        let location = item.LOCATION
        const hasAlphabets = /[A-Za-z]{2,}/.test(location)
        if (location === "SOSROSBOS") {
          location = "OS"
        } else if (hasAlphabets) {
          location = location.replace(/[SRB]/g, "")
        }
        if (!secOptions.includes(item?.SECTION)) {
          secOptions.push(item?.SECTION)
        }
        if (!rowOptions.includes(item?.ROW)) {
          rowOptions.push(item?.ROW)
        }
        if (!binOptions.includes(item?.BIN)) {
          binOptions.push(item?.BIN)
        }
        return { ...item, value: item.LOCATION, label: location }
      })

      const customSort = (a: string, b: string) => {
        if (a === "OS") return 1 // "OS" goes to the end
        if (b === "OS") return -1 // "OS" goes to the end
        return a.localeCompare(b) // Sort strings
      }

      secOptions = secOptions.sort(customSort)
      rowOptions = rowOptions.sort(customSort)
      binOptions = binOptions.sort(customSort)
      dispatch(
        setLocations({
          sec: secOptions,
          row: rowOptions,
          bin: binOptions,
          loc: locList,
        })
      )
    }
  }

  const getAllTask = (data: ApiResponse) => {
    if (data.CODE === "SUCCESS") {
      // Type assertion to ensure compatibility with CycleCountFormItem
      const typedResult = data.Result as CycleCountFormItem[]
      setForm(typedResult[0])
      dispatch(setPhysicalCountForm(typedResult))
      dispatch(setLoader(false))

      if (data.Result[0]) {
        const warehouseLocationPayload: Payload = {
          action: "Administration",
          data: {
            PHYCOU_ID: data.Result[0].PHYCOU_ID,
            ACTIVE_FLAG: "Y",
            SEARCH: "",
            ORDER: "LOCATION ASC",
            RNUM_FROM: "1",
            RNUM_TO: "100000",
            OFFSET: "",
            WAR_ID: data.Result[0].WAR_ID,
          },
          method: "GetWarehouseLocationList",
          tid: "144",
          type: "rpc",
          username: "admin",
        }

        if (sendRequest) {
          sendRequest(
            Administration.GetWareHouseLocations,
            "POST",
            warehouseLocationPayload,
            getLocations,
            accessToken || undefined
          )
        }
      }
    }
  }

  const getDetail = (data: ApiResponse) => {
    if (data.CODE === "SUCCESS") {
      setDetail(data.Result)
      dispatch(setPhysicalCountDetails(data.Result))
    }
  }

  useEffect(() => {
    dispatch(setLoader(true))

    if (sendRequest && PCIndex?.PHYCOU_ID) {
      const payload: Payload = {
        data: {
          PHYCOU_ID: PCIndex.PHYCOU_ID,
          OFFSET: "+5.00",
        },
        action: "InventoryWeb",
        method: "GetPhysicalCount",
        type: "rpc",
        tid: "144",
        username: "admin",
      }

      const payloadDetail: Payload = {
        data: {
          PHYCOU_ID: PCIndex.PHYCOU_ID,
          OFFSET: "+5:00",
          ORDER: "ORDER BY 1 DESC",
        },
        action: "InventoryWeb",
        method: "GetPhysicalCountDetails",
        type: "rpc",
        tid: "144",
        username: "admin",
      }

      sendRequest(PhysicalCount.GetPhysicalCount, "POST", payload, getAllTask, accessToken || undefined)

      sendRequest(PhysicalCount.GetPhysicalCountDetails, "POST", payloadDetail, getDetail, accessToken || undefined)
    }
  }, [PCIndex?.PHYCOU_ID, sendRequest, accessToken, dispatch])

  const initialHead = [
    { title: "", slector: "", Wid: 0 },
    { title: "Sec", slector: "SECTION", customComp: SecLocSelect, Wid: 40 },
    { title: "Row", slector: "ROW_NUMBER", customComp: RowLocSelect, Wid: 40 },
    { title: "Bin", slector: "BIN_NUMBER", customComp: BinLocSelect, Wid: 40 },
    { title: "Item", slector: "PART_NUMBER", customComp: ItemSplit, Wid: 250 },
    { title: "Product", slector: "SKU_MANUFACTURE", Wid: 20 },
    { title: "OH QTY", slector: "ONHAND_QTY", Wid: 120 },
    { title: "LOT", slector: "LOT_NUMBER", customComp: LotNumber, Wid: 120 },
    {
      title: "Count",
      slector: "COUNT_QTY",
      customComp: CycleCountQTY,
      Wid: 120,
    },
    {
      title: "Adjustment",
      slector: "ADJUSTMENT",
      customComp: PCAdjustment,
      Wid: 120,
    },
  ]

  const [head, setHead] = useState(initialHead)

  useEffect(() => {
    const updatedHead = initialHead.map((column) => {
      if (column.slector === "ONHAND_QTY") {
        return hideOnhandQty ? { ...column, hidden: true } : column
      }
      return column
    })
    setHead(updatedHead)
  }, [hideOnhandQty])

  const colapsfuncComp = () => {}
  const selectedRow = (index: number, data: any) => {}

  const handleCheckboxChange = (rowI: number, rowData: any) => {
    if (rowData === "all" && !checkedAll) {
      setCheckedAll(true)
      // Type assertion to ensure data.Result exists
      const resultData = physicalCountDetails || []
      const arr = resultData.map((SData: any, i: number) => ({ rowI: i, rowData: SData }))
      setCheckedItems(arr)
    } else if (rowData === "all" && checkedAll) {
      setCheckedAll(false)
      setCheckedItems([])
    } else {
      if (checked(rowI, rowData)) {
        setCheckedItems(checkedItems.filter((item) => item.rowI !== rowI && item.rowData !== rowData))
      } else {
        setCheckedItems([...checkedItems, { rowI, rowData }])
      }
    }
  }

  const checked = (rowI: number, rowData: any) => {
    return checkedItems.some((item) => item.rowI === rowI && item.rowData === rowData)
  }

  const handleTabClick = (warid: string, index: number) => {
    setActiveTab(index)
  }

  const tabs = [
    {
      label: "Overview",
      icon: <GoHome />,
    },
    {
      label: "History",
      icon: "",
    },
  ]

  const updateNote = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    dispatch(updateNotes(e.target.value))
  }

  const getList = (data: any) => {
    if (data.CODE === "SUCCESS") {
      const physicalDetail = data.Result.map((items: any) => ({
        ...items,
        PART_NUMBER: items.PART_CODE,
        ONHAND_QTY: items.OH_QTY,
        PHYCOU_ID: cycleCountForm.PHYCOU_ID,
      }))
      dispatch(setPhysicalCountDetails(physicalDetail))
    }
  }

  const generateList = () => {
    if (sendRequest && cycleCountForm?.WAR_ID) {
      const listPayload: Payload = {
        data: {
          PHYCOU_ID: cycleCountForm.WAR_ID,
          OFFSET: "+5.00",
        },
        action: "InventoryWeb",
        method: "GetAutoPCDetailList",
        username: "admin",
        type: "rpc",
        tid: "144",
      }

      sendRequest(PhysicalCount.GetAutoPCDetailList || "", "POST", listPayload, getList, accessToken || undefined)
    }
  }

  const toggleOnhandQtyVisibility = () => {
    setHideOnhandQty(!hideOnhandQty)
    const checkCon = {
      oh: hideOnhandQty ? "N" : "Y",
      ee: hideOnhandQty ? "N" : "Y",
    }
    dispatch(updatePCEmpty(checkCon))
  }

  return (
    <div className="flex h-[80vh] gap-2 overflow-hidden">
      <div className="flex flex-col rounded border border-gray-300 bg-white lg:w-9/12">
        <PhysicalCountFormHeader />
        <div className="h-[74vh] overflow-scroll bg-white pr-2">
          <GridTable
            head={head}
            row={physicalCountDetails}
            // subHead={null}
            setHead={null}
            setSubHead={null}
            GridTitle="Items"
            GridColor="#4ade80"
            GridColaps={false}
            colaps={false}
            setColaps={null}
            colapsfunc={null}
            addButton={false}
            GriddFooterAdd={null}
            SubGriddFooterAdd={null}
            selectedRow={selectedRow}
            MoreOpt={MoreOption}
            isChecked={checked}
            checkBoxShow={false}
            moreOptShow={false}
            handleCheckboxChange={handleCheckboxChange}
            subAddButton={false}
            // idKey={null}
            // handleSubCheckboxChange={null}
            isSubChecked={false}
            Pagination={null}
            countName={undefined}
            // subActiveKey={null}
            // subInActiveVal={null}
            subGridOpen={false}
            // subRow={null}
            // setEdite={null}
            hActive={false}
            // setHActive={null}
            tableHRef={null}
            MoreOption={() => {}}
          />
        </div>
      </div>
      <div className="rounded border border-gray-300 bg-white lg:w-1/4">
        <div className="flex flex-col p-3">
          <div className="flex items-center justify-between">
            <div className="flex">
              <div className="mr-1 flex h-8 items-center justify-center rounded-sm border border-gray-300 px-2">
                <span className="text-[14px] font-normal">Edit</span>
              </div>
              <div className="flex h-8 items-center justify-center rounded-sm border border-gray-300 px-2">
                <GoEye className="mr-2 text-[14px] font-normal" />
                <span className="text-[14px] font-normal">Preview</span>
              </div>
              <GrDocumentText size={32} />
            </div>
            <div className="flex flex-col justify-end">
              <h2 className="text-[24px] font-normal leading-[24px] text-customblack">{cycleCountForm?.PC_NUMBER}</h2>
              <p className="text-right text-[14px] font-normal leading-[24px] text-[#6b7280]">
                {cycleCountForm?.PC_DATE ? moment(cycleCountForm.PC_DATE).format("DD / MM / YYYY") : ""}
              </p>
            </div>
          </div>
          <div className="mt-4 flex gap-1 font-normal">
            {tabs.map((tab, index) => (
              <React.Fragment key={index}>
                <div className={`${activeTab === index ? "border-b-[2px] border-b-customblue pb-[3px]" : ""}`}>
                  <button
                    className={`flex items-center ${
                      activeTab === index
                        ? "relative gap-2 rounded-[4px] p-[8px] text-[14px] text-customblack after:absolute after:right-[0px] after:h-[16px] after:border-r-[1px] after:border-solid after:border-[#d0d4e4] after:content-[''] hover:bg-customLightGray"
                        : "relative gap-2 rounded-[4px] p-[8px] text-[14px] text-customblack after:absolute after:right-[0px] after:h-[16px] after:border-r-[1px] after:border-solid after:border-[#d0d4e4] after:content-[''] hover:bg-customLightGray"
                    }`}
                    onClick={() => handleTabClick(tab.label, index)}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                </div>
              </React.Fragment>
            ))}
          </div>
          <div className="mt-2 w-full border border-gray-300" />
          <div className="mt-2 flex flex-col">
            <span className="text-[14px] text-customblack">Status</span>
            <div className="mt-2 flex w-full items-center justify-center rounded-sm bg-[#28b44c] py-1 text-white">
              {cycleCountForm?.PC_STATUS}
            </div>
          </div>
          <div className="mt-2 flex flex-col">
            <span className="text-[14px] text-customblack">Priority</span>
            <div className="mt-2 flex h-7 w-full items-center justify-center rounded-sm bg-[#ffcc0c] py-1 text-white"></div>
          </div>
          <div className="flex justify-between">
            <div className="mt-6 flex flex-col justify-start">
              <div className="flex items-center">
                <input
                  onClick={toggleOnhandQtyVisibility}
                  id="checked-checkbox"
                  type="checkbox"
                  checked={hideOnhandQty}
                  className="h-4 w-4 rounded border-gray-300 bg-gray-100 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="checked-checkbox" className="ms-2 text-sm font-medium text-gray-900">
                  Exclude Blank
                </label>
              </div>
              <div className="mt-6 flex items-center">
                <input
                  id="default-checkbox"
                  type="checkbox"
                  value=""
                  className="h-4 w-4 rounded border-gray-300 bg-gray-100 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="default-checkbox" className="ms-2 text-sm font-medium text-gray-900">
                  Blank Physical
                </label>
              </div>
            </div>
            <div className="mt-6 flex flex-col justify-start">
              <div className="flex items-center">
                <input
                  id="default-checkbox"
                  type="checkbox"
                  value=""
                  className="h-4 w-4 rounded border-gray-300 bg-gray-100 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="default-checkbox" className="ms-2 text-sm font-medium text-gray-900">
                  Exclude Empty Rows
                </label>
              </div>

              <div className="mt-6 flex items-center">
                <input
                  id="default-checkbox"
                  type="checkbox"
                  value=""
                  className="h-4 w-4 rounded border-gray-300 bg-gray-100 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="default-checkbox" className="ms-2 text-sm font-medium text-gray-900">
                  Include Expired
                </label>
              </div>
            </div>
          </div>
          <div className="mt-6 w-full border border-gray-300" />
          <div className="mt-6">
            <textarea
              id="message"
              rows={4}
              className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
              placeholder="Notes"
              value={cycleCountForm?.NOTES || ""}
              onChange={updateNote}
            />
          </div>
          <div className="mt-6 flex justify-between">
            <div className="border-b border-gray-300">Completed By</div>
            <div className="border-b border-gray-300">Completed By</div>
          </div>
          <div className="mt-6 flex justify-between">
            <div className="w-1/2">Signature</div>
            <div className="w-1/2">
              <textarea
                id="message"
                rows={2}
                className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CycleCountForm
