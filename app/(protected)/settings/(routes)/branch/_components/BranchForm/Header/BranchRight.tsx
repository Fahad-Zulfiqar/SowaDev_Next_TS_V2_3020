import React, { useEffect, useState } from "react"

import UseInput from "../../../../../../../../components/misc/pureComponents/textinput/InputHook"
import ToggleSwitch from "../../../../../../../../components/misc/pureComponents/textinput/toggleswitch/ToggleSwitch"
import { Administration } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant"
import useApiFetch from "../../../../../../../../customHook/useApiFetch"
import UseSelect from "../../../../../../../../components/misc/pureComponents/textinput/UseSelect"
import { FaCircleInfo } from "react-icons/fa6"
import { BranchRightProps, ProvinceState } from "../../../types/BranchTypes"
import EditableLabel from "../../../../../../../../components/misc/globalComponents/label/EditableLabel"

interface LabelTexts {
  active: string
  address: string
  city: string
  postalCode: string
  country: string
  province: string
}

const BranchRight: React.FC<BranchRightProps> = ({
  country,
  setCountry,
  setCountryName,
  address1,
  setAddress1,
  address2,
  setAddress2,
  active,
  setActive,
  postal,
  setPostal,
  city,
  setCity,
  province,
  setProvince,
  isError,
  setIsError,
}) => {
  const [provinceStateList, setProvinceStateList] = useState<ProvinceState[]>([])

  let [error, sendRequest] = useApiFetch()

  const countryList = [
    { id: "CA", label: "Canada" },
    { id: "US", label: "United States" },
  ]
  const Token = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null

  const handleCountry = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value
    const selectedOption = countryList.find((option) => option.id === selectedId)
    setCountry(selectedOption?.id || "")
    setCountryName(selectedOption?.label || "")
  }
  const handleActive = (e: React.ChangeEvent<HTMLInputElement>) => {
    setActive(e.target.checked)
  }
  const handleCity = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCity(e.target.value)
  }

  const [labelTexts, setLabelTexts] = useState<LabelTexts>({
    active: "Active",
    address: "Address",
    city: "City",
    postalCode: "Postal Code",
    country: "Country",
    province: "Province",
  })

  // const handleBranchName = (e) => {
  //   setBranchName(e.target.value);
  // };
  // const handleBranchManager = (e) => {
  //   setBranchManager(e.target.value);
  // };
  const handleProvinceState = (e: React.ChangeEvent<HTMLSelectElement>) => {
    // lowercase = e.target.value.toLowercase();
    setProvince(e.target.value)
  }
  const handleProvince = (data: { Result: ProvinceState[] }) => {
    setProvinceStateList(data?.Result)
  }
  const handleAddress1 = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setAddress1(e.target.value)
  }
  const handleAddress2 = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setAddress2(e.target.value)
  }
  const handlePostalCode = (e: React.ChangeEvent<HTMLSelectElement>) => {
    let pCode = e.target.value
    let formattedCode = pCode
    if (/[a-zA-Z]/.test(pCode)) {
      formattedCode = pCode.toUpperCase()

      if (formattedCode.length > 7) {
        formattedCode = formattedCode.slice(0, 7)
      }

      if (formattedCode.length > 3 && formattedCode.charAt(3) !== " ") {
        formattedCode = formattedCode.slice(0, 3) + " " + formattedCode.slice(3)
      }
    } else if (/^\d+$/.test(pCode)) {
      formattedCode = pCode.slice(0, 5)
    }
    setPostal(formattedCode)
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
    <div className="mx-auto h-full w-full rounded-[6px] border border-customgreen bg-[#E1EFF2] px-20 py-10 tablet:w-full">
      <div className="mb-[58px] grid grid-cols-[150px_auto] items-center">
        <div></div>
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
              inputSectionId="branchActiveSection"
              initiallyActive={true}
              className="p-[8px] text-[14px] font-[500]"
            />
            <ToggleSwitch id="branchActiveSection" checked={active} onChange={handleActive} />
          </div>
        </div>
      </div>

      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Address<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.address}
          onChange={(newText) => setLabelTexts({ ...labelTexts, address: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="branchAddressSection"
          initiallyActive={true}
          className="p-[8px] text-[14px] font-[500]"
        />
        <div className="flex flex-col" id="branchAddressSection">
          <UseInput
            type="text"
            value={address1}
            placeholder=" Address Line 1"
            isRequired={true}
            onChange={() => handleAddress1}
          />
          {!address1 && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Address </span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="code"></label>
        <div className="flex flex-col">
          <UseInput
            type="text"
            value={address2}
            placeholder=" Address Line 2 "
            isRequired={true}
            onChange={() => handleAddress2}
          />
        </div>
      </div>

      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          City<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.city}
          onChange={(newText) => setLabelTexts({ ...labelTexts, city: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="branchCitySection"
          initiallyActive={true}
          className="p-[8px] text-[14px] font-[500]"
        />
        <div className="flex flex-col" id="branchCitySection">
          <UseInput type="text" isRequired={true} value={city} onChange={handleCity} placeholder="City" />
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
          Postal Code<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.postalCode}
          onChange={(newText) => setLabelTexts({ ...labelTexts, postalCode: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="branchPostalSection"
          initiallyActive={true}
          className="p-[8px] text-[14px] font-[500]"
        />
        <div className="flex flex-col" id="branchPostalSection">
          <UseInput
            type="text"
            isRequired={true}
            value={postal}
            onChange={() => handlePostalCode}
            placeholder="Postal/Zip Code "
          />
          {!postal && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Postal Code </span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Country<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.country}
          onChange={(newText) => setLabelTexts({ ...labelTexts, country: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="branchCountrySection"
          initiallyActive={true}
          className="p-[8px] text-[14px] font-[500]"
        />
        <div className="flex flex-col" id="branchCountrySection">
          <UseSelect
            options={countryList}
            optionKeyId="id"
            optionKeyValue="label"
            value={country}
            onChange={handleCountry}
            placeholder="Please Select"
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
          Province<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.province}
          onChange={(newText) => setLabelTexts({ ...labelTexts, province: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="branchProvinceSection"
          initiallyActive={true}
          className="p-[8px] text-[14px] font-[500]"
        />
        <div className="flex flex-col" id="branchProvinceSection">
          <UseSelect
            options={provinceStateList}
            optionKeyId="STATE_PROVINCE"
            optionKeyValue="STATE_PROVINCE"
            value={province}
            onChange={handleProvinceState}
            placeholder="Please Select"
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

export default BranchRight
