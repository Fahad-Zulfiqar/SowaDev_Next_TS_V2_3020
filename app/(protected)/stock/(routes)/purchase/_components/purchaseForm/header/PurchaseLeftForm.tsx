import React, { useState } from "react"
import { FaLessThanEqual } from "react-icons/fa6"
import { FiEdit2 } from "react-icons/fi"
import { IoAddSharp } from "react-icons/io5"
// import VenderDropdown from './VenderDropdown'
import { useSelector } from "react-redux"
import DatePicker from "../../../../../../../../components/misc/pureComponents/textinput/newDatePicker/DatePicker"
import { FcCalendar } from "react-icons/fc"
import { RootState } from "../../../../../../../../redux/store"
import { PurchaseDetailsType } from "../../../types/PurchaseForm"
import EditableLabel from "../../../../../../../../components/misc/globalComponents/label/EditableLabel"


interface LabelTexts {
  reqDate: string
}

const PurchaseLeftForm: React.FC = () => {
  const PurchaseDetails: PurchaseDetailsType = useSelector(
    (state: RootState) => state.PurchaseSlices.purchaseOrderDetails
  )
  const [isDate, setIsDate] = useState<string>("")
  const [isDatePicker, setIsDatePicker] = useState<boolean>(false)

  
  const [labelTexts, setLabelTexts] = useState<LabelTexts>({
    reqDate: "Req Date"
  })

  const onDateChange = (date: string) => {
    setIsDate(date)
  }

  const onDateAdd = () => {
    setIsDatePicker(!isDatePicker)
  }

  return (
    <div className="flex h-full w-full flex-col items-start gap-10 rounded-[6px] border border-customgreen bg-[#e1eff2] px-6 py-3 shadow-md shadow-blue-50 md:flex-row">
      <div className="flex w-full flex-col gap-3 md:w-1/2">
        <div className="flex w-full items-center rounded-[4px] border-8 border-customgreen bg-white">
          <select className="bg-red w-full border-b border-b-gray-300 shadow-sm outline-none" disabled={false}>
            <option className="ml-2 text-customblack" value="volvo">
              RFQ
            </option>
            {/* <option value="saab">Saab</option>
            <option value="mercedes">Mercedes</option>
            <option value="audi">Audi</option> */}
          </select>

          <div className="flex items-center gap-2">
            <div className="ml-3 items-center justify-center gap-2">
              <IoAddSharp className="rounded-[4px] p-1 text-[26px] text-customblack hover:bg-customLightGray" />
            </div>
            <div className="h-[24px] w-[1px] bg-customGray"></div>
            <div className="items-center justify-center gap-2">
              <FiEdit2 className="rounded-[4px] p-1 text-[23px] text-customblack hover:bg-customLightGray" />
            </div>
          </div>
        </div>
        <div className="flex w-full items-center bg-white pr-2">
          <div className="mr-1 h-[34px] w-[3px] bg-green-400" />
          <select
            className="w-full overflow-hidden overflow-ellipsis whitespace-nowrap border-b border-b-gray-300 bg-white py-1 pr-4 text-[14px] shadow-sm outline-none"
            name="whereHouse"
            id="whereHouse"
          >
            <option className="text-[14px] text-customblack" value="volvo">
              {PurchaseDetails?.SUPPLIER}
            </option>
            {/* <option value="saab">Saab</option>
          <option value="mercedes">Mercedes</option>
          <option value="audi">Audi</option> */}
          </select>

          <div className="ml-auto flex items-center gap-2">
            <div className="items-center justify-center gap-2">
              <IoAddSharp className="rounded-[4px] p-1 text-[26px] text-customblack hover:bg-customLightGray" />
            </div>
            <div className="h-[24px] w-[1px] bg-customGray"></div>
            <div className="items-center justify-center gap-2">
              <FiEdit2 className="rounded-[4px] p-1 text-[23px] text-customblack hover:bg-customLightGray" />
            </div>
          </div>
        </div>
        <div className="ml-2 text-[14px] font-[100] text-customIcon">
          <p> {PurchaseDetails?.ADDRESS_1}</p>
          <p>+1 {PurchaseDetails?.PHONE_1}</p>
          <p> {PurchaseDetails?.EMAIL}</p>
          <div className="mt-3">
            <p>Payment Term: cash</p>
            <p>Payment Mode: cash</p>
          </div>
        </div>
      </div>

      <div className="mt-[2px] flex w-full flex-col gap-3 md:w-1/2">
        <div className="flex w-full items-center justify-between bg-white pr-2">
          <div className="flex items-center">
            <div className="mr-1 h-[34px] w-[4px] bg-green-400"></div>
            <select
              className="w-full overflow-hidden overflow-ellipsis whitespace-nowrap border-b border-b-gray-300 bg-white py-1 pr-4 text-[14px] shadow-sm outline-none"
              name="whereHouse"
              id="whereHouse"
              disabled={true}
            >
              <option className="text-[14px] text-customblack" value="volvo">
                {PurchaseDetails?.WAREHOUSE}
              </option>
              {/* <option value="saab">Saab</option>
          <option value="mercedes">Mercedes</option>
          <option value="audi">Audi</option> */}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <div className="items-center justify-center gap-2">
              <IoAddSharp className="rounded-[4px] p-1 text-[26px] text-customblack hover:bg-customLightGray" />
            </div>
            <div className="h-[24px] w-[1px] bg-customGray"></div>
            <div className="items-center justify-center gap-2">
              <FiEdit2 className="rounded-[4px] p-1 text-[23px] text-customblack hover:bg-customLightGray" />
            </div>
          </div>
        </div>

        <div className="mt-[5px] flex w-full items-center bg-white pr-2">
          <div className="mr-1 h-[34px] w-[4px] bg-green-400"></div>

          <select
            className="w-full border-b border-b-gray-300 bg-white py-1 pr-4 text-[14px] shadow-sm outline-none"
            name="whereHouse"
            id="whereHouse"
            disabled={true}
          >
            <option className="text-customblack" value="volvo">
              {" "}
              {PurchaseDetails?.PREPARED_BY}
            </option>
            {/* <option value="saab">Saab</option>
          <option value="mercedes">Mercedes</option>
          <option value="audi">Audi</option> */}
          </select>

          <div className="flex items-center gap-2">
            <div className="ml-3 items-center justify-center gap-2">
              <IoAddSharp className="rounded-[4px] p-1 text-[26px] text-customblack hover:bg-customLightGray" />
            </div>
            <div className="h-[24px] w-[1px] bg-customGray"></div>
            <div className="items-center justify-center gap-2">
              <FiEdit2 className="rounded-[4px] p-1 text-[23px] text-customblack hover:bg-customLightGray" />
            </div>
          </div>
        </div>

        <div className="ml-2 text-[14px] font-light text-customIcon md:w-[151px]">
          {PurchaseDetails?.WAREHOUSE_ADDRESS}
        </div>
        <div className="ml-2 mt-[3px] flex items-center gap-2">
          {/* <p className="text-[14px] text-customblack">Req Date</p> */}
          <EditableLabel
            value={labelTexts.reqDate}
            onChange={(newText) => setLabelTexts({ ...labelTexts, reqDate: newText })}
            showAsterisk={false}
            className="text-[14px] text-customblack"
          />
          <div className="relative z-50">
            <div>
              <div
                id="date"
                className="block w-[150px] rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900"
                onClick={onDateAdd}
              >
                <div className="flex w-full items-center justify-between">
                  <span>{isDate ? isDate : "MM/DD/YYYY"}</span>
                  <FcCalendar />
                </div>
              </div>
            </div>

            {isDatePicker && (
              <div className="absolute">
                <DatePicker onDateChange={onDateChange} setIsDatePicker={setIsDatePicker} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default PurchaseLeftForm
