import React, { useState, useRef, useEffect } from "react"
import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown"
import { useSelector } from "react-redux"
import OptionSelector from "./OptionSelector"
import { FcCalendar } from "react-icons/fc"
import DatePicker from "../../../../../../../components/misc/pureComponents/textinput/newDatePicker/DatePicker"
import { RootState } from "../../../../../../../redux/store"
import { PurchaseFilterProps, StatusOption } from "../../types/PurchaseGlobal"



const PurchaseFilter: React.FC<PurchaseFilterProps> = ({ filterState, setFilterState, reset, setReset }) => {
  const [statusArr, setStatusArr] = useState<StatusOption[]>([
    { option: "Completed" },
    { option: "Ready for Receiving" },
    { option: "Partially Received" },
    { option: "Initiated" },
    { option: "Issued to Vendor" },
  ])
  const [isDate, setIsDate] = useState<string>("")
  const [isDatePicker, setIsDatePicker] = useState<boolean>(false)

  const [isDate2, setIsDate2] = useState<string>("")
  const [isDatePicker2, setIsDatePicker2] = useState<boolean>(false)
  // const [filterState , setFilterState] = useState()
  const skuList = useSelector((state: RootState) => state.PurchaseSlices.skuList)
  const purchaseMainGrid = useSelector((state: RootState) => state.PurchaseSlices.purchaseMainGrid)
  const checkUpdatelist = useSelector((state: RootState) => state.PurchaseSlices.VenderList)
  const dropdownRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (reset == true) {
      const newState = {
        ...filterState,
        sku: "",
        Po: "",
        St: "",
        Sp: "",
        Df: "",
        Dt: "",
        SPI: "",
      }
      setFilterState(newState)
      setReset(false)
    }
  }, [reset])

  const setChange = (value: string) => {
    const newState = { ...filterState, sku: value }
    setFilterState(newState)
  }

  const setChangeP = (value: string) => {
    const newState = { ...filterState, Po: value }
    setFilterState(newState)
  }

  const setChangeSt = (value: string) => {
    const newState = { ...filterState, St: value }
    setFilterState(newState)
  }

  const setChangeSp = (value:any) => {
    let venId = ""
    checkUpdatelist.forEach((item) => {
      if (item.SUPPLIER == value) {
        venId = item.VEN_ID
      }
    })
    const newState = { ...filterState, Sp: venId, SPI: value }
    setFilterState(newState)
  }

  const handleOnFocus = () => {}

  const handleOnBlur = () => {}

  const onDateAdd = () => {
    setIsDatePicker(!isDatePicker)
  }

  const onDateChange = (date: string) => {
    setIsDate(date)
    const newState = { ...filterState, Df: date }
    setFilterState(newState)
  }

  const onDateAdd2 = () => {
    setIsDatePicker2(!isDatePicker2)
  }

  const onDateChange2 = (date: string) => {
    setIsDate2(date)
    const newState = { ...filterState, Dt: date }
    setFilterState(newState)
  }

  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="hover:bg-slate-10 mt-2 flex items-center justify-between border border-[#d0d4e4] text-customblack">
        <OptionSelector
          list={skuList}
          onChangeFun={setChange}
          selectedItem={filterState?.sku}
          listName="Select SKU"
          propertyName={"PAR_CODE"}
        />
      </div>

      <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] text-customblack hover:bg-slate-100">
        <OptionSelector
          list={statusArr}
          onChangeFun={setChangeSt}
          selectedItem={filterState?.St}
          listName="Select status"
          propertyName={"option"}
        />
      </div>

      <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] text-customblack hover:bg-slate-100">
        <OptionSelector
          list={purchaseMainGrid}
          onChangeFun={setChangeP}
          selectedItem={filterState?.Po}
          listName="Select order number"
          propertyName={"PO_NUMBER"}
        />
      </div>

      <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] text-customblack hover:bg-slate-100">
        <OptionSelector
          list={checkUpdatelist}
          onChangeFun={setChangeSp}
          selectedItem={filterState?.SPI}
          listName="Select Vendor"
          propertyName={"SUPPLIER"}
        />
      </div>
      <div className="flex justify-between gap-2">
        <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] text-customblack hover:bg-slate-100">
          <div id="date" className="h-full border-0 px-2 text-customblack" onClick={onDateAdd}>
            <div className="flex h-full w-full items-center justify-between gap-4">
              <span>{isDate ? isDate : "Order date from"}</span>
              <FcCalendar />
            </div>
          </div>
          {isDatePicker && (
            <div className="absolute z-[100]">
              <DatePicker onDateChange={onDateChange} setIsDatePicker={setIsDatePicker} setPastYears={0} />
            </div>
          )}
        </div>
        <div className="mt-2 flex items-center justify-between overflow-hidden border border-[#d0d4e4] text-customblack hover:bg-slate-100">
          <div id="date" className="h-full border-0 px-2 text-customblack" onClick={onDateAdd2}>
            <div className="flex h-full w-full items-center justify-between gap-4">
              <span>{isDate2 ? isDate2 : "Order date to"}</span>
              <FcCalendar />
            </div>
          </div>
          {isDatePicker2 && (
            <div className="absolute z-[100]">
              <DatePicker onDateChange={onDateChange2} setIsDatePicker={setIsDatePicker2} setPastYears={0} />
            </div>
          )}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
        <Dropdown
          options={checkUpdatelist}
          optionKey1="SUPPLIER"
          optionKey2="VEN_ID"
          onSelectedOptionChanged={setChangeSp}
          placeholder="select Warehouse"
          inputClassName="focus:outline-none w-[350px] hover:bg-transparent  py-2 
            hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
          dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
          customFocusKey=""
          isDisabled={false}
          onClearInputValue={false}
          onHandleFocus={handleOnFocus}
          onDefaultInput=""
          onHandleBlur={handleOnBlur}
          ref={dropdownRef}
        />
      </div>

      <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
        <Dropdown
          options={checkUpdatelist}
          optionKey1="SUPPLIER"
          optionKey2="VEN_ID"
          onSelectedOptionChanged={setChangeSp}
          placeholder="select Receiving Number"
          inputClassName="focus:outline-none w-[350px] hover:bg-transparent  py-2 
            hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
          dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
          customFocusKey=""
          isDisabled={false}
          onClearInputValue={false}
          onHandleFocus={handleOnFocus}
          onDefaultInput=""
          onHandleBlur={handleOnBlur}
          ref={dropdownRef}
        />
      </div>

      <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
        <Dropdown
          options={checkUpdatelist}
          optionKey1="SUPPLIER"
          optionKey2="VEN_ID"
          onSelectedOptionChanged={setChangeSp}
          placeholder="select Stock Number"
          inputClassName="focus:outline-none w-[350px] hover:bg-transparent  py-2 
            hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
          dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
          customFocusKey=""
          isDisabled={false}
          onClearInputValue={false}
          onHandleFocus={handleOnFocus}
          onDefaultInput=""
          onHandleBlur={handleOnBlur}
          ref={dropdownRef}
        />
      </div>
      <div className="flex justify-between gap-2">
        <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
          <Dropdown
            options={checkUpdatelist}
            optionKey1="SUPPLIER"
            optionKey2="VEN_ID"
            onSelectedOptionChanged={setChangeSp}
            placeholder="select Created by"
            inputClassName="focus:outline-none w-[150px] hover:bg-transparent  py-2 
            hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
            dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
            customFocusKey=""
            isDisabled={false}
            onClearInputValue={false}
            onHandleFocus={handleOnFocus}
            onDefaultInput=""
            onHandleBlur={handleOnBlur}
            ref={dropdownRef}
          />
        </div>
        <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
          <Dropdown
            options={checkUpdatelist}
            optionKey1="SUPPLIER"
            optionKey2="VEN_ID"
            onSelectedOptionChanged={setChangeSp}
            placeholder="select Updated by"
            inputClassName="focus:outline-none w-[150px] hover:bg-transparent  py-2 
            hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
            dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
            customFocusKey=""
            isDisabled={false}
            onClearInputValue={false}
            onHandleFocus={handleOnFocus}
            onDefaultInput=""
            onHandleBlur={handleOnBlur}
            ref={dropdownRef}
          />
        </div>
      </div>

      <div className="flex justify-between gap-2">
        <div className="mt-2 flex items-center justify-between overflow-hidden border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
          <Dropdown
            options={checkUpdatelist}
            optionKey1="SUPPLIER"
            optionKey2="VEN_ID"
            onSelectedOptionChanged={setChangeSp}
            placeholder=" Product lines from"
            inputClassName="focus:outline-none w-[150px] hover:bg-transparent  py-2 
            hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
            dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
            customFocusKey=""
            isDisabled={false}
            onClearInputValue={false}
            onHandleFocus={handleOnFocus}
            onDefaultInput=""
            onHandleBlur={handleOnBlur}
            ref={dropdownRef}
          />
        </div>
        <div className="mt-2 flex items-center justify-between overflow-hidden border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
          <Dropdown
            options={checkUpdatelist}
            optionKey1="SUPPLIER"
            optionKey2="VEN_ID"
            onSelectedOptionChanged={setChangeSp}
            placeholder=" Product lines to"
            inputClassName="focus:outline-none w-[150px] hover:bg-transparent  py-2 
            hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
            dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
            customFocusKey=""
            isDisabled={false}
            onClearInputValue={false}
            onHandleFocus={handleOnFocus}
            onDefaultInput=""
            onHandleBlur={handleOnBlur}
            ref={dropdownRef}
          />
        </div>
      </div>
    </div>
  )
}

export default PurchaseFilter
