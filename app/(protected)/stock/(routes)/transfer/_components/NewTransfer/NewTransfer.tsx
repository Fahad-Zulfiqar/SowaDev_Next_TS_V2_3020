import React, { useEffect, useState, ChangeEvent } from "react"
import GridTable from "../../../../../../../components/misc/pureComponents/GridTable/GridTable"
import { GoEye, GoHome } from "react-icons/go"
import { GrDocumentText } from "react-icons/gr"
import useApiFetch from "../../../../../../../customHook/useApiFetch"
import NewTransferHeader from "./NewTransferHeader"
import { useDispatch, useSelector } from "react-redux"
import {
  // setPhysicalCountDetails,
  updateNotes,
  updatePCEmpty,
} from "../../redux/TransferSlice"
import AddTransfer from "./AddTransfer"
import SecLocSelect from "../TransferForm/SecLocSelect"
import RowLocSelect from "../TransferForm/RowLocSelect"
import BinLocSelect from "../TransferForm/BinLocSelect"
import TransferQTY from "../TransferForm/TransferQTY"
import MoreOption from "./MoreOption"
// import WarehouseTo from "../TransferForm/WarehouseTo";
import WarehouseTo from "../TransferForm/WarehouseTo"
interface HeadItem {
  title: string
  slector: string
  Wid: number
  customComp?: React.ComponentType<any>
}

interface CheckedItem {
  rowI: number
  rowData: any
}

interface TransferFormState {
  NOTES?: string
}

interface RootState {
  TransferSlice: {
    TransferForm: TransferFormState
    transferDetails: any[]
  }
}

const NewTransfer: React.FC = () => {
  const [data, setData] = useState<any>()
  const [colaps, setColaps] = useState<boolean>(false)
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([])
  const [checkedAll, setCheckedAll] = useState<boolean>(false)
  const [notes, setNotes] = useState<string>("")
  const [activeTab, setActiveTab] = useState<number>(0)
  const [error, sendRequest] = useApiFetch()
  const dispatch = useDispatch()

  const TransferForm = useSelector((state: RootState) => state.TransferSlice.TransferForm)
  const transferDetails = useSelector((state: RootState) => state.TransferSlice.transferDetails)

  const updateNote = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const newNotes = e.target.value
    setNotes(newNotes)
    dispatch(updateNotes(newNotes))
  }

  const accessToken = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null

  const initialHead: HeadItem[] = [
    { title: "SKU", slector: "PART_CODE", Wid: 200 },
    { title: "Lot#", slector: "LOT_NUMBER", Wid: 120 },
    { title: "Sec", slector: "SECTION", Wid: 30 },
    { title: "Row", slector: "SHELF", Wid: 30 },
    { title: "Bin", slector: "BIN_NUMBER", Wid: 30 },
    { title: "Warehouse Frm", slector: "INVENTORY_FROM", Wid: 80 },
    { title: "OH QTY", slector: "OH_QTY", Wid: 40 },
    { title: "Avl QTY", slector: "AVL_QTY", Wid: 40 },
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
    { title: "OH QTY", slector: "OH_QTY", Wid: 40 },
    { title: "Avl QTY", slector: "AVL_QTY", Wid: 40 },
    {
      title: "Qty Transfer",
      slector: "QUANTITY",
      customComp: TransferQTY,
      Wid: 40,
    },
  ]

  const [head, setHead] = useState<HeadItem[]>(initialHead)
  const [hideOnhandQty, setHideOnhandQty] = useState<boolean>(false)

  const colapsfuncComp = () => {}
  const selectedRow = (index: number, data: any) => {}
  const handleCheckboxChange = (rowI: number, rowData: any) => {
    if (rowData === "all" && !checkedAll) {
      setCheckedAll(true)
      const arr = data?.Result?.map((SData: any, i: number) => ({
        rowI: i,
        rowData: SData,
      }))
      setCheckedItems(arr || [])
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

  const checked = (rowI: number, rowData: any): boolean => {
    return checkedItems.some((item) => item.rowI === rowI && item.rowData === rowData)
  }

  const tabs = [
    {
      label: "Overview",
      icon: <GoHome />,
    },
  ]

  return (
    <div className="flex h-[80vh] gap-2 overflow-hidden">
      <div className="flex flex-col rounded border border-gray-300 bg-white lg:w-9/12">
        <NewTransferHeader />
        <div className="h-[74vh] overflow-scroll bg-white pr-2">
          <GridTable
            head={head}
            row={transferDetails}
            subHead=""
            setHead={setHead}
            setSubHead={null}
            GridTitle="Items"
            GridColor="#4ade80"
            GridColaps={null}
            colaps={colaps}
            setColaps={setColaps}
            colapsfunc={colapsfuncComp}
            addButton={true}
            GriddFooterAdd={AddTransfer}
            SubGriddFooterAdd={null}
            selectedRow={selectedRow}
            isChecked={checked}
            handleCheckboxChange={handleCheckboxChange}
            MoreOpt={MoreOption}
            moreOptShow={true}
            checkBoxShow={false}
            Pagination={null}
            setEdite={() => {}}
            hActive={false}
            setHActive={() => {}}
            tableHRef={null}
            subActiveKey={""}
            subInActiveVal={""}
            subGridOpen={false}
            subRow={undefined}
            subAddButton={false}
            idKey=""
            countName="Product"
            handleSubCheckboxChange={() => {}} 
            isSubChecked={false}
            MoreOption={false}
          />{" "}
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
                    onClick={() => setActiveTab(index)}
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
              New
            </div>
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

export default NewTransfer
