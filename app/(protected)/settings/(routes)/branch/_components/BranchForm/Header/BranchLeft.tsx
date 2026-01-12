import React, { useEffect, useState } from "react"
import TextArea from "../../../../../../../../components/misc/pureComponents/textinput/TextArea"
import UseInput from "../../../../../../../../components/misc/pureComponents/textinput/InputHook"
import useApiFetch from "../../../../../../../../customHook/useApiFetch"
import { ItemMaster } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant"
import { FaCircleInfo } from "react-icons/fa6"
import { useSelector } from "react-redux"
import UseSelect from "../../../../../../../../components/misc/pureComponents/textinput/UseSelect"
import { RootState } from "../../../../../../../../redux/store"
import { BranchLeftProps } from "../../../types/BranchTypes"
import EditableLabel from "../../../../../../../../components/misc/globalComponents/label/EditableLabel"

interface LabelTexts {
  code: string
  branchName: string
  branchManager: string
  organization: string
  email: string
  phone: string
  notes: string
}

const BranchLeft: React.FC<BranchLeftProps> = ({
  locCode,
  setLocCode,
  branchName,
  setBranchName,
  branchManager,
  setBranchManager,
  tenId,
  setTenId,
  phone,
  setPhone,
  email,
  setEmail,
  notes,
  setNotes,
  isError,
  setIsError,
}) => {
  const [validation, setValidation] = useState<boolean>(true)
  const [error, sendRequest] = useApiFetch()
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [checkEmail, setCheckEmail] = useState<boolean>(false)

  const [labelTexts, setLabelTexts] = useState<LabelTexts>({
    code: "Code",
    branchName: "Branch Name",
    branchManager: "Branch Manager",
    email: "Email",
    organization: "Organization",
    phone: "Phone",
    notes: "Notes",
  })

  const organizationList = useSelector((state: RootState) => state.branchSlice.organization)
  const locEditDetForm = useSelector((state: RootState) => state.branchSlice.locEditDetForm)
  useEffect(() => {
    const Token = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null
    setAccessToken(Token)
  }, [])
  const handleCode = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocCode(e.target.value)

    const payloadUniqueCust = {
      data: {
        CODE: e.target.value.toString(),
        TYPE: "BRANCH_CODE",
      },
      method: "GetCodeUniqueValidation",
      tid: "144",
      type: "rpc",
      username: "admin",
    }
    sendRequest(ItemMaster.GetCodeUniqueValidation, "POST", payloadUniqueCust, getCustCode, accessToken)
  }
  const getCustCode = (data: { Result: Array<{ VALIDATION_RESULT: string }> }) => {
    if (data?.Result[0].VALIDATION_RESULT === "TRUE") {
      setValidation(true)
    } else {
      setValidation(false)
    }
  }

  const handleNotes = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value)
  }
  const handleBranchName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBranchName(e.target.value)
  }
  const handleBranchManager = (e: React.ChangeEvent<HTMLInputElement>) => {
    setBranchManager(e.target.value)
  }
  const handleEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
  }
  const handleBlurEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(email)) {
      setCheckEmail(true)
      setEmail(email)
    } else {
      setCheckEmail(false)
    }
  }
  const handlePhone = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(
      e.target.value
        .replace(/\D/g, "")
        .replace(/^(\d)/, "($1")
        .replace(/^(\(\d{3})(\d)/, "$1)-$2")
        .replace(/(\d{3})(\d{1,5})/, "$1-$2")
        .replace(/(-\d{4})\d+?$/, "$1")
    )
  }
  const handleOrganization = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTenId(e.target.value)
  }

  return (
    <div className="mx-auto h-full w-full rounded-[6px] border border-customgreen bg-[#E1EFF2] px-20 py-10 tablet:w-full">
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className=" p-[8px] font-[500] text-[14px]" htmlFor="code">
          Code <span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.code}
          onChange={(newText) => setLabelTexts({ ...labelTexts, code: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="branchCodeSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="branchCodeSection">
          <UseInput
            type="text"
            isRequired={true}
            value={locCode}
            onChange={handleCode}
            disabled={!!locEditDetForm?.CODE}
            placeholder=" Code"
          />
          {!locCode && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Location Code</span>
            </div>
          )}
          {!validation && locCode && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Location Code Already Exist</span>
            </div>
          )}
        </div>
      </div>

      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Branch Name<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.branchName}
          onChange={(newText) => setLabelTexts({ ...labelTexts, branchName: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="branchNameSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="branchNameSection">
          <UseInput
            type="text"
            value={branchName}
            placeholder=" Branch Name "
            isRequired={true}
            onChange={handleBranchName}
          />
          {!branchName && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Branch Name </span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Branch Manager<span className="text-red-600">*</span> 
        </label> */}
        <EditableLabel
          value={labelTexts.branchManager}
          onChange={(newText) => setLabelTexts({ ...labelTexts, branchManager: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="branchManagerSection"
          initiallyActive={true}
          className="p-[8px] text-[14px] font-[500]"
        />
        <div className="flex flex-col" id="branchManagerSection">
          <UseInput
            type="text"
            value={branchManager}
            placeholder=" Branch Manager Name "
            isRequired={true}
            onChange={handleBranchManager}
          />
          {!branchManager && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Branch Manager Name </span>
            </div>
          )}
        </div>
      </div>

      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Organization<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.organization}
          onChange={(newText) => setLabelTexts({ ...labelTexts, organization: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="branchOrganizationSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="branchOrganizationSection">
          <UseSelect
            options={organizationList}
            optionKeyId="TEN_ID"
            optionKeyValue="CORPORATE_NAME"
            value={tenId}
            onChange={() => handleOrganization}
            disabled={!!locEditDetForm?.TEN_ID}
            placeholder="Please Select"
          />
          {!tenId && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Organiztion </span>
            </div>
          )}
        </div>
      </div>

      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Email<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.email}
          onChange={(newText) => setLabelTexts({ ...labelTexts, email: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="branchEmailSection"
          initiallyActive={true}
        />
        <div className="flex flex-col">
          <UseInput
            type="text"
            isRequired={true}
            value={email}
            onChange={handleEmail}
            onBlur={handleBlurEmail}
            placeholder="Email "
          />
          {!email && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Email </span>
            </div>
          )}
          {checkEmail && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Invalid Email Format</span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Phone<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.phone}
          onChange={(newText) => setLabelTexts({ ...labelTexts, phone: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="branchPhoneSection"
          initiallyActive={true}
        />
        <div className="flex flex-col">
          <UseInput type="text" isRequired={true} value={phone} onChange={handlePhone} placeholder="Phone " />
          {!phone && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Phone </span>
            </div>
          )}
        </div>
      </div>

      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Notes
        </label> */}
        <EditableLabel
          value={labelTexts.notes}
          onChange={(newText) => setLabelTexts({ ...labelTexts, notes: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="branchNotesSection"
          initiallyActive={true}
        />
        <div id="branchNotesSection">
          <TextArea label="Comments" value={notes} placeHolder="Comments" onChange={handleNotes} />
        </div>
      </div>
    </div>
  )
}

export default BranchLeft
