import React, { useEffect, useState } from "react"
import { FaCircleInfo } from "react-icons/fa6"
import UseInput from "../../../../../../../../components/misc/pureComponents/textinput/InputHook"
import UseSelect from "../../../../../../../../components/misc/pureComponents/textinput/UseSelect"
import TextArea from "../../../../../../../../components/misc/pureComponents/textinput/TextArea"
import { ItemMaster } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant"
import useApiFetch from "../../../../../../../../customHook/useApiFetch"
import { ApiResponse } from "../../../../../../../../types/dashboard/ApiResponse"
import EditableLabel from "../../../../../../../../components/misc/globalComponents/label/EditableLabel"

interface WarehouseLeftProps {
  warCode: string
  setWarCode: React.Dispatch<React.SetStateAction<string>>
  desc: string
  setDesc: React.Dispatch<React.SetStateAction<string>>
  address1: string
  setAddress1: React.Dispatch<React.SetStateAction<string>>
  notes: string
  setNotes: React.Dispatch<React.SetStateAction<string>>
  isError: boolean
  postal: string
  setPostal: React.Dispatch<React.SetStateAction<string>>
}

interface LabelTexts {
  code: string
  description: string
  address: string
  postalCode: string
  notes: string
}

const WarehouseLeft: React.FC<WarehouseLeftProps> = ({
  warCode,
  setWarCode,
  desc,
  setDesc,
  address1,
  setAddress1,
  notes,
  setNotes,
  isError,
  postal,
  setPostal,
}) => {
  const [validation, setValidation] = useState<boolean>(true)
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [error, sendRequest] = useApiFetch()

  const [labelTexts, setLabelTexts] = useState<LabelTexts>({
    code: "Code",
    description: "Description",
    address: "Address",
    postalCode: "Postal Code",
    notes: "Notes",
  })

  useEffect(() => {
    const Token = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null
    setAccessToken(Token)
  }, [])
  const handleCode = (e: React.ChangeEvent<HTMLInputElement>) => {
    setWarCode(e.target.value)

    const payloadUniqueCust = {
      data: {
        CODE: e.target.value.toString(),
        TYPE: "WAREHOUSE_NAME",
      },
      method: "GetCodeUniqueValidation",
      tid: "144",
      type: "rpc",
      username: "admin",
    }
    sendRequest(ItemMaster.GetCodeUniqueValidation, "POST", payloadUniqueCust, getCustCode, accessToken)
  }
  const getCustCode = (data: ApiResponse) => {
    if (data?.Result[0].VALIDATION_RESULT === "TRUE") {
      setValidation(true)
    } else {
      setValidation(false)
    }
  }

  const handleAddress1 = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddress1(e.target.value)
  }

  const handleDesc = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDesc(e.target.value)
  }

  const handleNotes = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value)
  }
  const handlePostalCode = (e: React.ChangeEvent<HTMLInputElement>) => {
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

  return (
    <div className="mx-auto h-full w-full rounded-[6px] border border-customgreen bg-[#E1EFF2] px-20 py-10 tablet:w-full">
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Code <span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.code}
          onChange={(newText) => setLabelTexts({ ...labelTexts, code: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="warehouseCodeSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="warehouseCodeSection">
          <UseInput
            type="text"
            isRequired={true}
            value={warCode}
            onChange={handleCode}
            // disabled={!!CusteditDetForm?.CUSTOMER_CODE}
            placeholder=" Warehouse Code"
            id=""
          />
          {!warCode && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Warehouse Code </span>
            </div>
          )}
          {!validation && warCode && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Warehouse Code Already Exist</span>
            </div>
          )}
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
          inputSectionId="warehouseAddress1Section"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="warehouseAddress1Section">
          <UseInput
            type="text"
            value={address1}
            placeholder=" Warehouse Address "
            isRequired={true}
            onChange={handleAddress1}
            id=""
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
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Description<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.description}
          onChange={(newText) => setLabelTexts({ ...labelTexts, description: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="warehouseDescriptionSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="warehouseDescriptionSection">
          <UseInput
            type="text"
            value={desc}
            placeholder=" Warehouse Description "
            isRequired={true}
            onChange={handleDesc}
            id=""
          />
          {!desc && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Description </span>
            </div>
          )}
        </div>
      </div>

      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Postal/Zip Code<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.postalCode}
          onChange={(newText) => setLabelTexts({ ...labelTexts, postalCode: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="warehousePortalZipSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="warehousePortalZipSection">
          <UseInput
            type="text"
            isRequired={true}
            value={postal}
            onChange={handlePostalCode}
            placeholder="Postal/Zip Code "
            id=""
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
          Notes
        </label> */}
        <EditableLabel
          value={labelTexts.notes}
          onChange={(newText) => setLabelTexts({ ...labelTexts, notes: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="warehouseNotesSection"
          initiallyActive={true}
        />
        <div id="warehouseNotesSection">
          <TextArea value={notes} placeHolder="Comments" onChange={handleNotes} isDisabled isRequired />
        </div>
      </div>
    </div>
  )
}
export default WarehouseLeft
