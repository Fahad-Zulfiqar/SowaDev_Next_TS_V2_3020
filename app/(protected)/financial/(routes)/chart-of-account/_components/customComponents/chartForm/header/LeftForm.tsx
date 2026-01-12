import React, { useState, useEffect } from "react"
import UseInput from "../../../../../../../../../components/misc/pureComponents/textinput/InputHook"

import UseSelect from "../../../../../../../../../components/misc/pureComponents/textinput/UseSelect"
import useApiFetch from "../../../../../../../../../customHook/useApiFetch"
import { Inventory } from "../../../../../../../../../components/misc/pureComponents/constants/apiConstant"
import { useDispatch, useSelector } from "react-redux"
import { setAccountIDs, setNames, setName } from "../../../../_redux/chartSlice"
import { RootState } from "../../../../../../../../../redux/store"
import { number } from "zod"

interface GLGroup {
  GLACCGRO_ID: number
  CODE: string
  GROUP_TYPE: string
  // Add other properties if they exist in your data
}

interface varifiedCodeProps {
  verifiedCode : {
    ALLOW_ADMIN_OVERRIDE: string
  }
}

interface ChartleftFormProps {
  accountID: number | string
  setAccountid: (value: number | string ) => void
  name: string
  setName: (value: string) => void
  code: string
  setCode: (value: string) => void
  glGroup: string
  setGlgroup: (value: string) => void
  glGroupType: string
  setGlgroupType: (value: string) => void
  verifiedCode:any
 }
 
interface FormIndexType {
  GLACC_ID?: number
  CODE?: string
  ACCOUNT_NAME?: string
  ACTIVE_FLAG?: string
  ACCOUNT_NUMBER?: string
  GLACCGRO_ID?: number
  GLACC_CAT_ID?: number
  CURRENT_BUDGET?: number
  PROPOSED_BUDGET?: number
  DESCRIPTION?: string
}

const ChartleftForm: React.FC<ChartleftFormProps> = ({
  accountID,
  setAccountid,
  name,
  setName,
  code,
  setCode,
  glGroup,
  setGlgroup,
  glGroupType,
  setGlgroupType,
  verifiedCode
}) => {
  const dispatch = useDispatch()
  const [glGroupList, setGlgroupList] = useState<GLGroup[]>([])
  const [error, sendRequest] = useApiFetch()
  const chartFormData = useSelector((state: RootState) => state.ChartSlice.formIndex as FormIndexType | null) 

  const handleAccount = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value

    // Convert to decimal (float)
    const decimalValue = parseFloat(value)

    // Check if the value is a valid number
    if (!isNaN(decimalValue)) {
      setAccountid(decimalValue) // Set the state with the decimal value
      dispatch(setAccountIDs(decimalValue))
    } else {
      setAccountid("") // Optionally reset or set an error
    }
  }
  const handleCode = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCode(e.target.value)
  }
  const handleName = (e: React.ChangeEvent<HTMLInputElement>) => {
    // setName(e.target.value);
    setName(e.target.value)
    dispatch(setNames(e.target.value))
  }
  const handleGlgroup = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setGlgroup(e.target.value)
    let a = e.target.value
    const glType: any = glGroupList.find((item: GLGroup) => item.GLACCGRO_ID == Number(a))
    setGlgroupType(glType.GROUP_TYPE)
  }

  const handleGlgroupList = (data: { Result?: GLGroup[] }) => {
    if (data?.Result) {
      setGlgroupList(data.Result) 
       const filterData: any = data.Result?.find((item: GLGroup) => item.GLACCGRO_ID == chartFormData?.GLACCGRO_ID )
       setGlgroupType(filterData?.GROUP_TYPE)
    } else {
      console.error(" data is missing or malformed", data)
    }
  }
  const payloadGLgroupList = {
    data: {
      ORDER: "",
      RNUM_FROM: "1",
      RNUM_TO: "100",
      SEARCH: "",
      ACTIVE_FLAG: "Y",
    },
    action: "InventoryWeb",
    method: "GetGlAccountGroup",
    username: "admin",
    type: "rpc",
    tid: "144",
  }

  const Token = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null

  useEffect(() => {
    sendRequest(Inventory.GetGlAccountGroup, "POST", payloadGLgroupList, handleGlgroupList, Token)
  }, [])

  return (
    <div className="mx-auto h-full w-full rounded-[6px] border border-customgreen bg-[#E1EFF2] px-20 py-10 tablet:w-full">
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Account ID
        </label>
        <div className="flex flex-col">
          <UseInput
            type="text"
            isRequired={true}
            value={accountID}
            onChange={handleAccount}
            // disabled={!!CusteditDetForm?.CUSTOMER_CODE}
            placeholder="Account ID"
          />
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Name
        </label>
        <div className="flex flex-col">
          <UseInput
            type="text"
            isRequired={true}
            value={name}
            onChange={handleName}
            // disabled={!!CusteditDetForm?.CUSTOMER_CODE}
            placeholder="Name"
          />
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Code
        </label>
        <div className="flex flex-col">
          <UseInput
            type="text"
            isRequired={true}
            value={code}
            onChange={handleCode}
            disabled={chartFormData?.CODE &&   verifiedCode?.ALLOW_ADMIN_OVERRIDE != "Y" ? true : false}
            placeholder="Code"
          />
        </div>
      </div>

      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          GL Group
        </label>
        <div className="flex flex-col">
          <UseSelect
            options={glGroupList}
            optionKeyId={"GLACCGRO_ID"}
            optionKeyValue={"CODE"}
            // type="text"
            placeholder="Select"
            onChange={handleGlgroup}
            value={glGroup}
            // isRequired={true}
          />
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          GL Group Type
        </label>
        <div className="flex flex-col">
          <UseInput
            type="text"
            placeholder="GL Group Type"
            // onChange={handleGlgroupType}
            value={glGroupType}
            // optionKeyId={"GROUP_TYPE"}
            // isRequired={true}
            disabled={chartFormData?.CODE &&   verifiedCode?.ALLOW_ADMIN_OVERRIDE != "Y" ? true : false}
          />
        </div>
      </div>
    </div>
  )
}

export default ChartleftForm
