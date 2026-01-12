"use client"
import React, { useEffect, useRef, useState } from "react"
import { FaCheck } from "react-icons/fa6"
import { FcCancel } from "react-icons/fc"
import useApiFetch from "../../../../../../customHook/useApiFetch"
import DatePicker from "../../../../../../components/misc/pureComponents/textinput/newDatePicker/DatePicker"
import {
  setLotList,
  lotCreateToggle,
  splitLotCreateToggle,
  formSplitCreateToggle,
  onFormSplitLotCraete,
} from "../redux/Purchase.slice"
import { useDispatch } from "react-redux"
import { FcCalendar } from "react-icons/fc"
import Modal from "../../../../../../components/misc/pureComponents/modal/Modal"
import NewButton from "../../../../../../components/misc/pureComponents/buttons/NewButton"
import { ApiResponse } from "../../../../dashboard/types/ApiResponse"
import {
  CreateLotProps,
  PurchaseLotListPayload,
  LotUniqueValidationPayload,
  CreateLotPayload,
} from "../types/CreateLot"

const CreateLot: React.FC<CreateLotProps> = ({ skuData, newLotNumber }) => {
  const focRef = useRef<HTMLInputElement>(null)
  const [lotName, setLotName] = useState<string>("")
  const [isDate, setIsDate] = useState<string>("")
  const [isDatePicker, setIsDatePicker] = useState<boolean>(false)
  const [lotValidation, setLotValidation] = useState<boolean>(false)
  const [eMessage, setEMessage] = useState<string>("")
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false)
  let [error, sendRequest] = useApiFetch()

  const apiUniLotName = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/GetCodeUniqueValidation`
  const apiCreateLot = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostLotDetail`
  const apiUrlLot = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/GetPurchaseLotList`
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null

  const dispatch = useDispatch()
  const getLotStatus = (data: any) => {
    if (data?.Result[0].VALIDATION_RESULT === "TRUE") {
      setLotValidation(true)
    } else {
      setLotValidation(false)
    }
  }

  const payloadLot: PurchaseLotListPayload = {
    data: {
      PURORD_ID: skuData?.PURORD_ID,
    },
    action: "InventoryWeb",
    method: "GetPurchaseLotList",
    type: "rpc",
    tid: "144",
  }

  //   useEffect(() => {}, [lotName]);

  const onChangeLotName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLotName(e.target.value)
    const payloadUniqLot: LotUniqueValidationPayload = {
      data: {
        TYPE: "PARLOT",
        CODE: e.target.value,
      },
      action: "InventoryWeb",
      method: "GetCodeUniqueValidation",
      username: "admin",
      type: "rpc",
      tid: "144",
    }
    sendRequest(apiUniLotName, "POST", payloadUniqLot, getLotStatus, token)
  }

  const onDateChange = (date: string) => {
    setIsDate(date)
  }

  const onDateAdd = () => {
    setIsDatePicker(!isDatePicker)
  }

  const getAllLot = (res: ApiResponse) => {
    if (res.CODE == "SUCCESS") {
      dispatch(setLotList(res.Result))
      const lotData = {
        data: res.Result,
        newLot: lotName,
      }
      newLotNumber(lotData)
      setLotName("")
      setIsDate("")
      setIsDatePicker(false)
      setLotValidation(false)
      dispatch(lotCreateToggle(false))
      dispatch(splitLotCreateToggle(false))
      dispatch(formSplitCreateToggle(false))
      dispatch(onFormSplitLotCraete(false))
    }
  }

  const getCreateLot = (res: ApiResponse) => {
    if (res.CODE == "SUCCESS") {
      sendRequest(apiUrlLot, "POST", payloadLot, getAllLot, token)
    }
  }

  const createNewLot = () => {
    if (lotName && lotValidation && isDate) {
      const lotPayload: CreateLotPayload = {
        data: {
          INVPARLOT_ID: "",
          EXPIRY_DATE: isDate,
          PAR_ID: skuData?.PAR_ID,
          LOT_NUMBER: lotName,
          LOT_BARCODE: lotName,
        },
        action: "InventoryWeb",
        method: "PostLotDetail",
        username: "admin",
        type: "rpc",
        tid: "144",
      }
      sendRequest(apiCreateLot, "POST", lotPayload, getCreateLot, token)
    } else if (!isDate) {
      setEMessage("Date Missing")
      setIsErrorMessage(true)
    } else if (!lotValidation && lotName != "") {
      setEMessage("Lot Name Not Valid")
      setIsErrorMessage(true)
    } else if (lotName == "") {
      setEMessage("Lot Name Missing")
      setIsErrorMessage(true)
    }
  }

  return (
    <div className="flex flex-col">
      <div className="mt-2">
        <NewButton label="New" handleClick={createNewLot} />
      </div>
      {/* <button
        disabled={!lotName || !lotValidation || !isDate}
        onClick={createNewLot}
        type="button"
        className="text-white bg-blue-700 hover:bg-blue-800  font-medium rounded-lg text-sm px-5 py-1 h-[41px] "
      >
        Create Lot
      </button> */}

      <div className="mt-5 flex w-full items-start gap-4">
        <div className="flex flex-col items-start justify-start">
          <label htmlFor="sku" className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
            SKU
          </label>
          <input
            id="sku"
            className="block w-[200px] rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500"
            type="text"
            value={skuData?.PART_NUMBER}
            disabled={true}
          />
        </div>
        <div className="flex flex-col items-start justify-start">
          <label htmlFor="lot" className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
            LOT#
          </label>
          <input
            id="lot"
            className={`border bg-gray-50 ${
              lotName != ""
                ? lotValidation
                  ? "border-gray-300 focus:border-gray-300"
                  : "border-red-500 focus:border-red-500"
                : "border-gray-300 focus:border-gray-300"
            } block w-[200px] rounded-lg p-2.5 text-sm text-gray-900 outline-none`}
            type="text"
            autoComplete="off"
            onChange={onChangeLotName}
            value={lotName}
            ref={focRef}
            required
          />{" "}
          {!lotValidation && lotName != "" && <span className="text-red-500">LOT already exists</span>}
          {/* {lotName != "" ? lotValidation ? <FaCheck /> : <FcCancel /> : ""} */}
        </div>
        <div className="relative w-[150px]">
          <div>
            <label htmlFor="date" className="mb-2 block text-sm font-medium text-gray-900 dark:text-white">
              DATE
            </label>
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
        {isEMessage && <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />}
      </div>
    </div>
  )
}

export default CreateLot
