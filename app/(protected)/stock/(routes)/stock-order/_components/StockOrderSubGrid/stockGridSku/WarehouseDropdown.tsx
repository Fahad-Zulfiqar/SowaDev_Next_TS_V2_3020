"use client"
import React, { useState } from "react"
import Dropdown from "../../../../../../../../components/misc/pureComponents/dropdown/Dropdown"
import { useDispatch, useSelector } from "react-redux"
import useApiFetch from "../../../../../../../../customHook/useApiFetch"
import { setLocations, setSelectedWarid, updateSubGridData, updateWarehouseLoc } from "../../../redux/stockSlice"
import { RootState } from "../../../../../../../../redux/store"
// import { WareHouseOption } from "../../../../../../../../types/stock/StockState";

interface WareHouseOption {
  WAREHOUSE: string
  WAR_ID: number
  value?: string
  label?: string
}

const WarehouseDropdown = () => {
  let [error, sendRequest] = useApiFetch()
  const dispatch = useDispatch()
  const checkUpdatelist = useSelector((state: RootState) => state.stockSlices.wareHouse)
  const [selectedOption, setSelectedOption] = useState<WareHouseOption | null>(null)
  const stockOrderFormDataId = useSelector((state: RootState) => state.stockSlices.stockOrderFormDataId)

  const warehouseLocationApi = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}Administration/GetWarehouseLocationList`
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null
  // 2190
  const handleOnFocus = () => {
    // // ('log focus');
  }
  const handleOnBlur = () => {
    // // ('log blur');
  }
  const getLocations = (res: { CODE: string; Result: { Results: any[] } }) => {
    if (res?.CODE === "SUCCESS") {
      let secOptions: string[] = []
      let rowOptions: string[] = []
      let binOptions: string[] = []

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

      const customSort = (a: string, b: string) => {
        if (a === "OS") return 1 // "OS" goes to the end
        if (b === "OS") return -1 // "OS" goes to the end

        const aNumber = typeof a === "string" ? parseFloat(a) : a
        const bNumber = typeof b === "string" ? parseFloat(b) : b

        // Check if either of the values is NaN after parsing
        if (isNaN(aNumber) || isNaN(bNumber)) {
          // If they are not valid numbers, sort alphabetically
          return a.toString().localeCompare(b.toString())
        }

        // Sort numbers in ascending order
        return aNumber - bNumber
      }

      secOptions = secOptions.sort(customSort)
      rowOptions = rowOptions.sort(customSort)
      binOptions = binOptions.sort(customSort)
      dispatch(setLocations({ sec: secOptions, row: rowOptions, bin: binOptions, loc: locList }))
      if (secOptions.length == 1) {
        dispatch(updateWarehouseLoc(secOptions[0]))
      }
      // dispatch(updateSubGridData({SOId: stockOrderFormDataId, locId: }))
    }
  }
  const handleSelectedOptionChange = (option: any) => {
    const warehouseLocationPayload = {
      action: "Administration",
      data: {
        ACTIVE_FLAG: "Y",
        SEARCH: "",
        ORDER: "LOCATION ASC",
        RNUM_FROM: "1",
        RNUM_TO: "100000",
        OFFSET: "",
        WAR_ID: option.WAR_ID,
      },
      method: "GetWarehouseLocationList",
      tid: "144",
      type: "rpc",
      username: "admin",
    }
    if (option.WAR_ID != 2190) {
      sendRequest(warehouseLocationApi, "POST", warehouseLocationPayload, getLocations, token)
    } else {
      dispatch(setLocations({ sec: [], row: [], bin: [] }))
    }
    setSelectedOption(option)
    dispatch(setSelectedWarid(option))
  }

  return (
    <div>
      <Dropdown
        options={checkUpdatelist}
        optionKey1="WAREHOUSE"
        optionKey2="WAR_ID"
        onSelectedOptionChanged={handleSelectedOptionChange}
        placeholder="+ Add Warehouse"
        inputClassName=" focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
        dropdownClassName=" bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
        // customFocusKey1="shiftKey"
        // customFocusKey2="Z"
        customFocusKey="w"
        isDisabled={false}
        onClearInputValue={false}
        onHandleFocus={handleOnFocus}
        onDefaultInput="NC-Main Inventory"
        // showValue=""
        onHandleBlur={handleOnBlur}
        isCreateOption={false}
        showValue={undefined}
        onNewOption={undefined}
        ref={undefined}
        onClearValue={undefined}
      />
    </div>
  )
}

export default WarehouseDropdown
