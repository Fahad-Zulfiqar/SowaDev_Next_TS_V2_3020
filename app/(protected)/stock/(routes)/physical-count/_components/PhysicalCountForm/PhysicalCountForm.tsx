import React, { useEffect, useState } from "react"
import GridTable from "../../../../../../../components/misc/pureComponents/GridTable/GridTable"
import MoreOption from "../../../../../../../components/misc/pureComponents/GridTable/MoreOption"
import { GoEye, GoHome } from "react-icons/go"
import { GrDocumentText } from "react-icons/gr"
import useApiFetch from "../../../../../../../customHook/useApiFetch"
import { useDispatch, useSelector } from "react-redux"
import LotNumber from "./LotNumber"
import PhysicalCountQTY from "./PhysicalCountQTY"
import PhysicalCountFormHeader from "./PhysicalCountFormHeader"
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
} from "../../redux/physicalCountSlice"
import moment from "moment"
import PCAdjustment from "./PCAdjustment"
import SecLocSelect from "./SecLocSelect"
import BinLocSelect from "./BinLocSelect"
import RowLocSelect from "./RowLocSelect"
import ItemSplit from "./ItemSplit"
import { RootState } from "../../../../../../../redux/store"

interface Tab {
  label: string
  icon: React.ReactNode | string
}

interface CheckedItem {
  rowI: number
  rowData: any
}
interface PCIndex {
  PHYCOU_ID: number | string
}

const PhysicalCountForm: React.FC = () => {
  const [data, setData] = useState()
  const [form, setForm] = useState()
  const [detail, setDetail] = useState([])
  const [colaps, setColaps] = useState(false)
  // const [physicalCountList, setPhysicalCountList] = useState();
  const [physicalCountList, setPhysicalCountList] = useState<any[]>([])
  // const [checkedItems, setCheckedItems] = useState([]);
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([])
  const [checkedAll, setCheckedAll] = useState(false)
  const [activeTab, setActiveTab] = useState(0)
  const dispatch = useDispatch()
  let [error, sendRequest] = useApiFetch()
  const PCIndex = useSelector((state: RootState) => state.physicalCount.PCIndex)
  let physicalCountForm = useSelector((state: RootState) => state.physicalCount.physicalCountForm[0])
  let physicalCountDetails = useSelector((state: RootState) => state.physicalCount.physicalCountDetails)

  const accessToken = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null

  const payload = {
    data: {
      PHYCOU_ID: `${(PCIndex as any)?.PHYCOU_ID}`,
      OFFSET: "+5.00",
    },
    action: "InventoryWeb",
    method: "GetPhysicalCount",
    type: "rpc",
    tid: "144",
    username: "admin",
  }

  const payloadDetail = {
    data: {
      PHYCOU_ID: `${(PCIndex as any)?.PHYCOU_ID}`,
      OFFSET: "+5:00",
      ORDER: "ORDER BY 1 DESC",
    },
    action: "InventoryWeb",
    method: "GetPhysicalCountDetails",
    type: "rpc",
    tid: "144",
    username: "admin",
  }

  const getLocations = (res: { CODE: string; Result: { Results: any[] } }) => {
    if (res?.CODE === "SUCCESS") {
      let secOptions: any[] = []
      let rowOptions: any[] = []
      let binOptions: any[] = []

      let locList = res?.Result?.Results.map((item) => {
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

      const customSort = (a: string | number, b: string | number) => {
        if (a === "OS") return 1 // "OS" goes to the end
        if (b === "OS") return -1 // "OS" goes to the end

        const numA = typeof a === "number" ? a : parseFloat(a)
        const numB = typeof b === "number" ? b : parseFloat(b)

        // Check for NaN and fallback to string comparison if needed
        if (isNaN(numA) || isNaN(numB)) {
          return a.toString().localeCompare(b.toString())
        }

        return numA - numB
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

  function getAllTask(data: any) {
    setForm(data.Result[0])
    dispatch(setPhysicalCountForm(data.Result))
    dispatch(setLoader(false))
    const warehouseLocationPayload = {
      action: "Administration",
      data: {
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
    sendRequest(Administration.GetWareHouseLocations, "POST", warehouseLocationPayload, getLocations, accessToken)
  }

  function getDetail(data: any) {
    setDetail(data.Result)
    dispatch(setPhysicalCountDetails(data.Result))
  }

  useEffect(() => {
    dispatch(setLoader(true))
    sendRequest(PhysicalCount.GetPhysicalCount, "POST", payload, getAllTask, accessToken)
    sendRequest(PhysicalCount.GetPhysicalCountDetails, "POST", payloadDetail, getDetail, accessToken)
  }, [])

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
      customComp: PhysicalCountQTY,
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
  const [hideOnhandQty, setHideOnhandQty] = useState(false)

  useEffect(() => {
    // Create a new array based on initialHead and hideOnhandQty
    const updatedHead = initialHead.map((column) => {
      if (column.slector === "ONHAND_QTY") {
        // If hideOnhandQty is true, omit the ONHAND_QTY column
        if (hideOnhandQty) {
          return { ...column, hidden: true } // Mark as hidden
        } else {
          return column // Show normally
        }
      }
      return column // Return other columns as they are
    })

    // Update the state with the modified head array
    setHead(updatedHead)
  }, [hideOnhandQty])

  const colapsfuncComp = () => {}
  const selectedRow = (index: number, data: any) => {
    // console.log('check slected row Data and index' , index , data);
  }
  const handleCheckboxChange = (rowI: any, rowData: any, data: any) => {
    if (rowData == "all" && checkedAll == false) {
      setCheckedAll(true)
      const arr = data?.Result?.map((SData: any, i: any) => {
        let obj = {}
        obj = { rowI: i, rowData: SData }

        return obj
      })

      setCheckedItems(arr)
    } else if (rowData == "all" && checkedAll == true) {
      setCheckedAll(false)
      setCheckedItems([])
    } else {
      if (checked(rowI, rowData)) {
        // Remove the item if it's already checked
        setCheckedItems(checkedItems.filter((item: any) => item.rowI !== rowI && item.rowData !== rowData))
      } else {
        // Add the item if it's not checked
        setCheckedItems([...checkedItems, { rowI, rowData }])
      }
    }
  }
  const checked = (rowI: number, rowData: any) => {
    return checkedItems.some((item) => item.rowI === rowI && item.rowData === rowData)
  }
  const handleTabClick = (warid: string, index: React.SetStateAction<number>) => {
    setActiveTab(index)
    // setWarId(warid);
    // setIsOpenS(false);
    // setCheckedItems([]);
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

  const listPayload = {
    data: {
      WAR_ID: physicalCountForm?.WAR_ID,
      NON_STOCK_FLAG: "",
    },
    action: "InventoryWeb",
    method: "GetAutoPCDetailList",
    username: "admin",
    type: "rpc",
    tid: "144",
  }

  const getList = (data: { CODE: string; Result: any[] }) => {
    if (data.CODE === "SUCCESS") {
      const physicalDetail = data.Result.map((items) => {
        return {
          ...items,
          PART_NUMBER: items.PART_CODE,
          ONHAND_QTY: items.OH_QTY,
          PHYCOU_ID: physicalCountForm.PHYCOU_ID,
        }
      })
      setPhysicalCountList(physicalDetail)
      dispatch(setPhysicalCountDetails(physicalDetail))
    }
  }

  const generateList = () => {
    sendRequest(PhysicalCount.GetAutoPCDetailList, "POST", listPayload, getList, accessToken)
  }

  const toggleOnhandQtyVisibility = () => {
    setHideOnhandQty(!hideOnhandQty)
    if (hideOnhandQty == true) {
      setHideOnhandQty(false)
      const checkCon = {
        oh: "N",
        ee: "N",
      }
      dispatch(updatePCEmpty(checkCon))
    } else {
      setHideOnhandQty(true)
      const checkCon = {
        oh: "Y",
        ee: "Y",
      }
      dispatch(updatePCEmpty(checkCon))
    }
  }

  return (
    <div className="flex h-[80vh] gap-2 overflow-hidden">
      <div className="flex flex-col rounded border border-gray-300 bg-white lg:w-9/12">
        <PhysicalCountFormHeader />
        <div className="overflow-scroll bg-white pr-2">
          <GridTable
            head={head}
            setHead={setHead}
            row={physicalCountList}
            colaps={colaps}
            setColaps={setColaps}
            colapsfunc={colapsfuncComp}
            GridTitle="Items"
            GridColor="#4ade80"
            addButton={false}
            selectedRow={selectedRow}
            MoreOpt={MoreOption}
            // MoreOption={MoreOption}
            isChecked={checked}
            checkBoxShow={false}
            moreOptShow={false}
            handleCheckboxChange={handleCheckboxChange}
            subHead={undefined}
            setSubHead={undefined}
            GridColaps={undefined}
            GriddFooterAdd={undefined}
            SubGriddFooterAdd={undefined}
            setEdite={undefined}
            hActive={undefined}
            setHActive={undefined}
            tableHRef={undefined}
            subActiveKey={undefined}
            subInActiveVal={undefined}
            subGridOpen={undefined}
            subRow={undefined}
            subAddButton={undefined}
            idKey={undefined}
            handleSubCheckboxChange={undefined}
            isSubChecked={undefined}
            Pagination={undefined}
            MoreOption={undefined}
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
              <h2 className="text-[24px] font-normal leading-[24px] text-customblack">
                {physicalCountForm?.PC_NUMBER}
              </h2>
              <p className="text-right text-[14px] font-normal leading-[24px] text-[#6b7280]">
                {moment(physicalCountForm?.PC_DATE).format("DD / MM / YYYY")}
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
          {physicalCountDetails.length == 0 && (
            <div
              onClick={generateList}
              className="mt-2 flex w-full items-center justify-center rounded-sm bg-[#2596be] py-1 text-gray-300"
            >
              Generate Physical Count
            </div>
          )}
          <div className="mt-2 flex flex-col">
            <span className="text-[14px] text-customblack">Status</span>
            <div className="mt-2 flex w-full items-center justify-center rounded-sm bg-[#28b44c] py-1 text-white">
              {physicalCountForm?.PC_STATUS}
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
                  value=""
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
              value={physicalCountForm?.NOTES}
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

export default PhysicalCountForm
