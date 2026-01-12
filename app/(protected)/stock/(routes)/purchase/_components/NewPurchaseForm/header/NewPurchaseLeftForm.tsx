import React, { useEffect, useState } from "react"
import { FiEdit2 } from "react-icons/fi"
import { IoAddSharp } from "react-icons/io5"
// import VenderDropdown from './VenderDropdown'
import { useSelector, useDispatch } from "react-redux"
import VenderDropdown from "./VenderDropdown"
import WarehouseDropdown from "./WarehouseDropdown"
import Moment from "react-moment"
import { clearVenderListFormData } from "../../../redux/Purchase.slice"
import DatePicker from "../../../../../../../../components/misc/pureComponents/textinput/newDatePicker/DatePicker"
import { FcCalendar } from "react-icons/fc"
import Dropdown from "../../../../../../../../components/misc/pureComponents/dropdown/Dropdown"
import { RootState } from "../../../../../../../../redux/store"
import { NewPurchaseLeftFormProps } from "../../../types/NewPurchaseForm"
import EditableLabel from "../../../../../../../../components/misc/globalComponents/label/EditableLabel"

interface LabelTexts {
  reqDate: string
}

const NewPurchaseLeftForm: React.FC<NewPurchaseLeftFormProps> = ({
  phone,
  email,
  address,
  waraddress,
  setAddress,
  setEmail,
  setPhone,
  setWarAddress,
}) => {
  const venderListData = useSelector((state: RootState) => state.PurchaseSlices.venderListData)
  const [isDate, setIsDate] = useState("")
  const [isDatePicker, setIsDatePicker] = useState(false)

  const [labelTexts, setLabelTexts] = useState<LabelTexts>({
    reqDate: "Req Date"
  })

  useEffect(() => {}, [venderListData])

  const onDateChange = (date: string) => {
    setIsDate(date)
  }

  const onDateAdd = () => {
    setIsDatePicker(!isDatePicker)
  }

  const handleOnFocus = () => {}
  const handleOnBlur = () => {}
  const handleSelectedOptionChange = (option: any) => {}



  return (
    <div className="flex h-full w-full flex-col items-start gap-10 rounded-[6px] border border-customgreen bg-[#e1eff2] px-6 py-3 shadow-md shadow-blue-50 md:flex-row">
      <div className="flex w-full flex-col gap-3 md:w-1/2">
        <div className="flex w-full items-center rounded-[4px] border-8 border-customgreen bg-white">
          <select
            className="w-full border-b border-b-gray-300 bg-white shadow-sm outline-none"
            name="whereHouse"
            id="whereHouse"
            disabled={true}
          >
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
          <VenderDropdown />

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
          {venderListData && venderListData?.email ? (
            <div>
              <p>{venderListData?.address}</p>
              <p>{venderListData?.phone}</p>
              <p>{venderListData?.email}</p>
              <div className="mt-3">
                <p>Payment Term: cash</p>
                <p>Payment Mode: cash</p>
              </div>
            </div>
          ) : (
            <p></p>
          )}
        </div>
      </div>

      <div className="mt-[2px] flex w-full flex-col gap-3 md:w-1/2">
        <div className="flex w-full items-center justify-between bg-white pr-2">
          <div className="flex items-center">
            <div className="mr-1 h-[34px] w-[4px] bg-green-400"></div>
            <WarehouseDropdown />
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

          <Dropdown
            options={[]}
            optionKey1="WAREHOUSE"
            optionKey2="WAR_ID"
            onSelectedOptionChanged={handleSelectedOptionChange}
            placeholder="+ Add Warehouse"
            inputClassName=" focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
            dropdownClassName=" bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
            // customFocusKey1="shiftKey"
            // customFocusKey2="Z"
            customFocusKey="u"
            isDisabled={false}
            onClearInputValue={false}
            onHandleFocus={handleOnFocus}
            onDefaultInput="Admin"
            // showValue=""
            onHandleBlur={handleOnBlur}
            isCreateOption={false}
            // forwardedRef={""}
            // onNewOption=""
          />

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

        <div className="ml-2 text-[14px] font-light text-customIcon">
          {!waraddress ? (
            <div className="flex flex-col">
              <p>6227 Boundary Road,</p>
              <p>South Glengarry, ON K6H 7R1</p>
            </div>
          ) : (
            <p className="md:w-[151px]">{waraddress}</p>
          )}
        </div>
        <div className="ml-2 mt-[3px] flex items-center gap-2">
          {/* <p className="text-[14px] text-customblack">Req Date</p> */}
          <EditableLabel
            value={labelTexts.reqDate}
            onChange={(newText) => setLabelTexts({ ...labelTexts, reqDate: newText })}
            showAsterisk={false}
            className="ml-2 text-[14px] text-customblack"
          />
          <div className="relative z-30">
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
                <DatePicker onDateChange={onDateChange} setIsDatePicker={setIsDatePicker} setPastYears={0} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default NewPurchaseLeftForm
