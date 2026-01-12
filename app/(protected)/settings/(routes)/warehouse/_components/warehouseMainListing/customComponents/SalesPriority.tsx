import React, { useEffect, useState } from "react"
import Dropdown from "../../../../../../../../components/misc/pureComponents/dropdown/Dropdown"
import { useDispatch, useSelector } from "react-redux"
import { setPriority, setUpdateSP } from "../../../_redux/warehouseSlice"
import useApiFetch from "../../../../../../../../customHook/useApiFetch"
import { Administration } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant"
import { RootState } from "../../../../../../../../redux/store"
import { ApiResponse } from "../../../../../../../../types/dashboard/ApiResponse"

interface WarehouseData {
  WAR_ID: string
  SALES_PRIORITY?: number
  [key: string]: any
}

interface DropdownOption {
  value: number
  label: number | string
}

interface PriorityData {
  id: string
  ind: number
  value: number
}

interface SalesPriorityProps {
  data?: number
  index: number
  rowData: WarehouseData
}

const SalesPriority: React.FC<SalesPriorityProps> = ({ data, index, rowData }) => {
  const [prOptions, setPrOptions] = useState([])
  let [error, sendRequest] = useApiFetch()

  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null
  const [updateSalePrior, setUpdateSalePrior] = useState<boolean>(false)
  const warehouseMainList = useSelector((state: RootState) => state.warehouseSlice.warehouseMainList)
  const payloadSP = {
    data: warehouseMainList,
    action: "InventoryWeb",
    method: "PostInvWarehousesPriority",
    username: "admin",
    type: "rpc",
    tid: "144",
  }
  const handleSP = (data: ApiResponse) => {
    if (data?.CODE === "SUCCESS") {
      dispatch(setUpdateSP(true))
    }
  }
  useEffect(() => {
    if (updateSalePrior) {
      sendRequest(Administration.PostInvWarehousesPriority, "POST", payloadSP, handleSP, token)
    }
  }, [updateSalePrior])
  useEffect(() => {
    let totalOptions = warehouseMainList.length
    let takenPrs = warehouseMainList.map((w: any) => w?.SALES_PRIORITY)
    let optionsArr: any = []
    for (let i = 1; i <= totalOptions; i++) {
      if (!takenPrs.includes(i)) {
        optionsArr.push({
          value: i,
          label: i,
        })
      }
    }
    setPrOptions(optionsArr)
  }, [warehouseMainList])

  const handleCreateNewOption = (newOption: string) => {
    console.log("checking new option on click parent", newOption)
  }
  const dispatch = useDispatch()
  const handleSelectedOptionChange = (option: any) => {
    const data = {
      id: rowData?.WAR_ID,
      ind: index,
      value: option?.value,
    }
    dispatch(setPriority(data))
    setUpdateSalePrior(true)
  }

  const handleOnFocus = () => {}
  const handleOnBlur = () => {}
  return (
    <div className="mx-6 flex items-center">
      <Dropdown
        options={prOptions}
        optionKey1="label"
        optionKey2="value"
        showValue=""
        onSelectedOptionChanged={handleSelectedOptionChange}
        onNewOption={handleCreateNewOption}
        placeholder="+ Please Select"
        inputClassName="w-[300px] focus:outline-customLightBlue hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal text-center"
        dropdownClassName="w-[200px] bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
        customFocusKey="m"
        // isDisabled={data ? false : true}
        onClearInputValue={false}
        onHandleFocus={handleOnFocus}
        onHandleBlur={handleOnBlur}
        onDefaultInput={data ? data.toString() : ""}
      />
    </div>
  )
}

export default SalesPriority
