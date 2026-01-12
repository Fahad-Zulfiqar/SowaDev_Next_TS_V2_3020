import React, { useEffect, useState, ChangeEvent } from "react"
import GridTable from "../../../../../../../components/misc/pureComponents/GridTable/GridTable"
import MoreOption from "../../../../../../../components/misc/pureComponents/GridTable/MoreOption"
import { GoEye, GoHome } from "react-icons/go"
import { GrDocumentText } from "react-icons/gr"
import useApiFetch from "../../../../../../../customHook/useApiFetch"
import { useDispatch, useSelector } from "react-redux"
import LotNumber from "./LotNumber"
import TransferQTY from "./TransferQTY"
import TransferFormHeader from "./TransferFormHeader"
import { Administration, Transfer } from "../../../../../../../components/misc/pureComponents/constants/apiConstant"
import { setLoader, setLocations, setTransferDetails, setTransferForm, updateNotes } from "../../redux/TransferSlice"
import moment from "moment"
import SecLocSelect from "./SecLocSelect"
import BinLocSelect from "./BinLocSelect"
import RowLocSelect from "./RowLocSelect"
// import WarehouseTo from "./WarehouseTo";
import WarehouseTo from "./WarehouseTo"
interface TransferDetail {
  war_id_to: string
  [key: string]: any
}

interface HeadColumn {
  title: string
  slector: string
  Wid: number
  customComp?: React.FC<any>
  hidden?: boolean
}

interface Tab {
  label: string
  icon: React.ReactNode
}

const TransferForm: React.FC = () => {
  const [form, setForm] = useState<any>(null)
  const [detail, setDetail] = useState<any[]>([])
  const [colaps, setColaps] = useState<boolean>(false)
  const [checkedItems, setCheckedItems] = useState<any[]>([])
  const [checkedAll, setCheckedAll] = useState<boolean>(false)
  const [activeTab, setActiveTab] = useState<number>(0)
  const dispatch = useDispatch()
  const [error, sendRequest] = useApiFetch()
  const PCIndex = useSelector((state: any) => state.TransferSlice.PCIndex)
  const TransferForm = useSelector((state: any) => state.TransferSlice.TransferForm[0])
  const transferDetails: TransferDetail[] = useSelector((state: any) => state.TransferSlice.transferDetails)

  const accessToken = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null

  const payload = {
    data: {
      INVTRA_ID: `${PCIndex?.INVTRA_ID}`,
      OFFSET: "+5.00",
    },
    action: "InventoryWeb",
    method: "GetRecieving",
    type: "rpc",
    tid: "144",
    username: "admin",
  }

  function getAllTask(data: any) {
    setForm(data.Result.Results)
    dispatch(setTransferForm(data.Result.Results))
    setDetail(data.Result.Table1)
    dispatch(setTransferDetails(data.Result.Table1))
  }

  useEffect(() => {
    transferDetails?.forEach((item, index) => {
      const warehouseLocationPayload = {
        action: "Administration",
        data: {
          ACTIVE_FLAG: "Y",
          SEARCH: "",
          ORDER: "LOCATION ASC",
          RNUM_FROM: "1",
          RNUM_TO: "100000",
          OFFSET: "",
          WAR_ID: item.war_id_to,
        },
        method: "GetWarehouseLocationList",
        tid: "144",
        type: "rpc",
        username: "admin",
      }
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

            return a.localeCompare(b, undefined, { numeric: true })
          }

          secOptions = secOptions.sort(customSort)
          rowOptions = rowOptions.sort(customSort)
          binOptions = binOptions.sort(customSort)

          const LocData = {
            ind: index,
            sec: secOptions,
            row: rowOptions,
            bin: binOptions,
            loc: locList,
          }

          dispatch(setLocations(LocData))
        }
      }
      sendRequest(Administration.GetWareHouseLocations, "POST", warehouseLocationPayload, getLocations, accessToken)
    })
  }, [transferDetails?.length])

  useEffect(() => {
    sendRequest(Transfer.GetInvTransfer, "POST", payload, getAllTask, accessToken)
  }, [])

  const initialHead: HeadColumn[] = [
    { title: "SKU", slector: "PART_CODE", Wid: 200 },
    { title: "Lot#", slector: "LOT_NUMBER", Wid: 120 },
    { title: "Sec", slector: "SHELF_FROM_LOC", Wid: 30 },
    { title: "Row", slector: "RACK_FROM_LOC", Wid: 30 },
    { title: "Bin", slector: "BIN_NUMBER_FROM_LOC", Wid: 30 },
    { title: "Warehouse Frm", slector: "INVENTORY_FROM", Wid: 80 },
    { title: "OH QTY", slector: "ONHAND_QTY_FROM", Wid: 40 },
    { title: "Avl QTY", slector: "AVL_QTY_FROM", Wid: 40 },
    {
      title: "Warehouse To",
      slector: "INVENTORY_TO",
      Wid: 80,
      customComp: WarehouseTo,
    },
    {
      title: "Sec",
      slector: "SHELF_TO_LOC",
      Wid: 40,
      customComp: SecLocSelect,
    },
    { title: "Row", slector: "RACK_TO_LOC", Wid: 40, customComp: RowLocSelect },
    {
      title: "Bin",
      slector: "BIN_NUMBER_TO_LOC",
      Wid: 40,
      customComp: BinLocSelect,
    },
    { title: "OH QTY", slector: "ONHAND_QTY_FROM", Wid: 40 },
    { title: "Avl QTY", slector: "AVL_QTY_FROM", Wid: 40 },
    {
      title: "Qty Transfer",
      slector: "QUANTITY",
      customComp: TransferQTY,
      Wid: 40,
    },
  ]

  const [head, setHead] = useState<HeadColumn[]>(initialHead)
  const [hideOnhandQty, setHideOnhandQty] = useState<boolean>(TransferForm?.ONHAND_BLANK_FLAG === "Y")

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
      const arr = detail.map((SData, i) => ({ rowI: i, rowData: SData }))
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

  const tabs: Tab[] = [
    {
      label: "Overview",
      icon: <GoHome />,
    },
    {
      label: "History",
      icon: null,
    },
  ]

  const updateNote = (e: ChangeEvent<HTMLTextAreaElement>) => {
    dispatch(updateNotes(e.target.value))
  }

  return (
    <div className="flex h-[80vh] gap-2 overflow-hidden">
      <div className="flex flex-col rounded border border-gray-300 bg-white lg:w-9/12">
        <TransferFormHeader />
        <div className="h-[74vh] overflow-scroll bg-white pr-2">
          <GridTable
            head={head}
            setHead={setHead}
            row={transferDetails}
            colaps={colaps}
            setColaps={setColaps}
            colapsfunc={colapsfuncComp}
            GridTitle="Items"
            GridColor="#4ade80"
            addButton={false}
            selectedRow={selectedRow}
            MoreOpt={MoreOption}
            isChecked={checked}
            moreOptShow={false}
            handleCheckboxChange={handleCheckboxChange}
            subHead=""
            setSubHead={() => {}}
            GridColaps={false}
            GriddFooterAdd={false}
            SubGriddFooterAdd={false}
            setEdite={() => {}}
            hActive={false}
            setHActive={() => {}}
            tableHRef={null}
            subActiveKey={undefined}
            subInActiveVal={undefined}
            subGridOpen={false}
            subRow={undefined}
            subAddButton={false}
            idKey={undefined}
            handleSubCheckboxChange={() => {}}
            isSubChecked={false}
            Pagination={null}
            countName=""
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
              <h2 className="text-[14px] font-bold leading-[24px] text-customblack">{TransferForm?.TRANSFER_NUMBER}</h2>
              <p className="text-right text-[14px] font-normal leading-[24px] text-[#6b7280]">
                {moment(TransferForm?.TRANSFER_DATE).format("DD / MM / YYYY")}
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
              {TransferForm?.TRANSFER_STATUS}
            </div>
          </div>
          <div className="mt-2 flex flex-col">
            <span className="text-[14px] text-customblack">Priority</span>
            <div className="mt-2 flex h-7 w-full items-center justify-center rounded-sm bg-[#ffcc0c] py-1 text-white">
              Medium
            </div>
          </div>
          <div className="mt-6 w-full border border-gray-300" />
          <div className="mt-6">
            <textarea
              id="message"
              rows={4}
              className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500"
              placeholder="Notes"
              value={TransferForm?.NOTES ?? ""}
              onChange={updateNote}
              disabled={TransferForm?.TRANSFER_STATUS === "Completed"}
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
                className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TransferForm
