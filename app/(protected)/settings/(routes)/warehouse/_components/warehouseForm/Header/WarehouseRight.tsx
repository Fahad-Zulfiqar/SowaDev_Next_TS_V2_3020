import React, { useEffect, useState } from "react"
import { FaCircleInfo } from "react-icons/fa6"
import UseInput from "../../../../../../../../components/misc/pureComponents/textinput/InputHook"
import UseSelect from "../../../../../../../../components/misc/pureComponents/textinput/UseSelect"
import ToggleSwitch from "../../../../../../../../components/misc/pureComponents/textinput/toggleswitch/ToggleSwitch"
import { useSelector } from "react-redux"
import { Administration } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant"
import useApiFetch from "../../../../../../../../customHook/useApiFetch"
import { RootState } from "../../../../../../../../redux/store"
import { ApiResponse } from "../../../../../../../../types/dashboard/ApiResponse"
import EditableLabel from "../../../../../../../../components/misc/globalComponents/label/EditableLabel"

interface ProvinceOption {
  STATE_PROVINCE: string
  [key: string]: any
}

interface WarehouseRightProps {
  isError: boolean
  active: boolean
  setActive: React.Dispatch<React.SetStateAction<boolean>>
  province: string
  setProvince: React.Dispatch<React.SetStateAction<string>>
  city: string
  setCity: React.Dispatch<React.SetStateAction<string>>
  country: string
  setCountry: React.Dispatch<React.SetStateAction<string>>
  branch: string | null
  setBranch: React.Dispatch<React.SetStateAction<string>>
  branchName: string
  setBranchName: React.Dispatch<React.SetStateAction<string>>
  countryName: string
  setCountryName: React.Dispatch<React.SetStateAction<string>>
}

interface LabelTexts {
  active: string
  branch: string
  city: string
  country: string
  province: string
}

const WarehouseRight: React.FC<WarehouseRightProps> = ({
  isError,
  active,
  setActive,
  province,
  setProvince,
  city,
  setCity,
  country,
  setCountry,
  branch,
  setBranch,
  branchName,
  setBranchName,
  countryName,
  setCountryName,
}) => {
  const branchList = useSelector((state: RootState) => state.warehouseSlice.branch)
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [provinceStateList, setProvinceStateList] = useState<ProvinceOption[]>([])
  const [error, sendRequest] = useApiFetch()

  const handleActive = (e: React.ChangeEvent<HTMLInputElement>) => {
    setActive(e.target.checked)
  }
  const handleCity = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCity(e.target.value)
  }

  const handleCountry = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value
    const selectedOption = countryList.find((option) => option.id === selectedId)
    setCountry(selectedOption?.id || "")
    setCountryName(selectedOption?.label || "")
  }

  const [labelTexts, setLabelTexts] = useState<LabelTexts>({
    active: "Active",
    branch: "Branch",
    city: "City",
    country: "Country",
    province: "Province",
  })

  const handleBranch = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = +e.target.value
    const selectedOption: any = branchList.find((option: any) => option.LOC_ID === selectedId)
    setBranch(selectedOption?.LOC_ID || null)
    setBranchName(selectedOption?.CODE || "")
  }
  const handleProvinceState = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setProvince(e.target.value)
  }
  const countryList = [
    { id: "CA", label: "Canada" },
    { id: "US", label: "United States" },
  ]
  const Token = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null

  const handleProvince = (data: ApiResponse) => {
    setProvinceStateList(data?.Result)
  }
  const payloadProvince = {
    data: {
      COUNTRY_CODE: country,
    },
    action: "Administration",
    method: "GetStatesProvincesOfCountry",
    username: "admin",
    type: "rpc",
    tid: "144",
  }
  useEffect(() => {
    // console.log("country id payload", payloadProvince);

    sendRequest(Administration.GetStatesProvincesOfCountry, "POST", payloadProvince, handleProvince, Token)
  }, [country, Token])
  return (
    <div className="h-full w-full rounded-[6px] border border-customgreen bg-[#E1EFF2] px-12 py-12 tablet:w-full">
      <div className="mb-[58px] grid grid-cols-[150px_auto] items-center">
        <div className="flex flex-wrap items-center justify-between">
          <div className="grid grid-cols-[130px_auto]">
            {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
              Active
            </label> */}
            <EditableLabel
              value={labelTexts.active}
              onChange={(newText) => setLabelTexts({ ...labelTexts, active: newText })}
              initiallyRequired={true}
              onRequiredChange={(isRequired) => {}}
              hideInputWhenInactive={true}
              inputSectionId="warehouseActiveSection"
              initiallyActive={true}
            />
            <div id="warehouseActiveSection">
              <ToggleSwitch id="active" checked={active} onChange={handleActive} disabled={false} />
            </div>
          </div>
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Branch
        </label> */}
        <EditableLabel
          value={labelTexts.branch}
          onChange={(newText) => setLabelTexts({ ...labelTexts, branch: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="warehouseBranchSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="warehouseBranchSection">
          <UseSelect
            options={branchList}
            optionKeyId="LOC_ID"
            optionKeyValue="CODE"
            value={branch?.toString() || ""}
            onChange={handleBranch}
            placeholder="Please Select"
            // id
            // onBlur
            disabled
            required
          />
          {!branch && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Branch </span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          City<span className="text-red-500"> *</span>
        </label> */}
        <EditableLabel
          value={labelTexts.city}
          onChange={(newText) => setLabelTexts({ ...labelTexts, city: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="warehouseCitySection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="warehouseCitySection">
          <UseInput
            type="text"
            value={city}
            onChange={handleCity}
            // id
            // onClick
            // disabled
            // isRequired
            // onBlur
            // name
            // inputClassName
            // checked
            // step
          />

          {!city && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter City </span>
            </div>
          )}
        </div>
      </div>

      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Country
        </label> */}
        <EditableLabel
          value={labelTexts.country}
          onChange={(newText) => setLabelTexts({ ...labelTexts, country: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="warehouseCountrySection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="warehouseCountrySection">
          <UseSelect
            options={countryList}
            optionKeyId="id"
            optionKeyValue="label"
            value={country}
            onChange={handleCountry}
            placeholder="Please Select"
            // id
            // onBlur
            disabled
            required
          />
          {!country && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Country </span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Province
        </label> */}
        <EditableLabel
          value={labelTexts.province}
          onChange={(newText) => setLabelTexts({ ...labelTexts, province: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="warehouseProvinceSection"
          initiallyActive={true}
        />
        <div id="warehouseProvinceSection">
          <UseSelect
            options={provinceStateList}
            optionKeyId="STATE_PROVINCE"
            optionKeyValue="STATE_PROVINCE"
            value={province}
            onChange={handleProvinceState}
            placeholder="Please Select"
            // id
            // onBlur
            disabled
            required
          />
          {!province && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Province </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default WarehouseRight
