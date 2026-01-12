import React, { useEffect, useState } from "react"
import UseInput from "../../../../../../../../components/misc/pureComponents/textinput/InputHook"
import UseSelect from "../../../../../../../../components/misc/pureComponents/textinput/UseSelect"
import TextArea from "../../../../../../../../components/misc/pureComponents/textinput/TextArea"
import {
  Administration,
  ItemMaster,
} from "../../../../../../../../components/misc/pureComponents/constants/apiConstant"
import useApiFetch from "../../../../../../../../customHook/useApiFetch"
import { FaCircleInfo } from "react-icons/fa6"
import { useSelector } from "react-redux"
import { RootState } from "../../../../../../../../redux/store"
import EditableLabel from "../../../../../../../../components/misc/globalComponents/label/EditableLabel"

interface VendorLeftFormProps {
  venCode: string
  setVenCode: (val: string) => void
  venName: string
  setVenName: (val: string) => void
  venEmail1: string
  setVenEmail1: (val: string) => void
  venAddress1: string
  setVenAddress1: (val: string) => void
  venPhone: string
  setVenPhone: (val: string) => void
  venCity: string
  setVenCity: (val: string) => void
  venCountry: string
  setVenCountry: (val: string) => void
  venCountryName: string
  setVenCountryName: (val: string) => void
  venProvince: string
  setVenProvince: (val: string) => void
  venNotes: string
  setVenNotes: (val: string) => void
  venDesc: string
  setVenDesc: (val: string) => void
  venPostal: string
  setVenPostal: (val: string) => void
  isError: boolean
  setIsError: (val: boolean) => void
}

interface Province {
  STATE_PROVINCE: string
}

interface CountryOption {
  id: string
  label: string
}

interface LabelTexts {
  code: string
  businessName: string
  description: string
  businessNumber: string
  apEmail: string
  apPhone: string
  apFax: string
  addressLine1: string
  addressLine2: string
  city: string
  country: string
  province: string
  postalCode: string
  fob: string
  registrationDate: string
  notes: string
}

const VendorLeftForm: React.FC<VendorLeftFormProps> = ({
  venCode,
  setVenCode,
  venName,
  setVenName,
  venEmail1,
  setVenEmail1,
  venAddress1,
  setVenAddress1,
  venPhone,
  setVenPhone,
  venCity,
  setVenCity,
  venCountry,
  setVenCountry,
  venCountryName,
  setVenCountryName,
  venProvince,
  setVenProvince,
  venNotes,
  setVenNotes,
  venDesc,
  setVenDesc,
  venPostal,
  setVenPostal,
  isError,
  setIsError,
}) => {
  const [error, sendRequest] = useApiFetch()
  const [accessToken, setAccessToken] = useState<string>("")
  const [checkEmail, setCheckEmail] = useState<boolean>(false)
  const [validation, setValidation] = useState<boolean>(true)
  const [provinceStateList, setProvinceStateList] = useState<Province[]>([])

  const [labelTexts, setLabelTexts] = useState<LabelTexts>({
    code: "Code",
    businessName: "Business Name",
    description: "Description",
    businessNumber: "Business#",
    apEmail: "AP Email",
    apPhone: "AP Phone",
    apFax: "AP Fax",
    addressLine1: "Address Line1",
    addressLine2: "Address Line2",
    city: "City/Town",
    country: "Country",
    province: "Province",
    postalCode: "Postal Code",
    fob: "FOB",
    registrationDate: "Registration Date",
    notes: "Notes",
  })

  const venEditDetForm = useSelector((state: RootState) => state.supplierSlice.venEditDetForm)

  const countryList: CountryOption[] = [
    { id: "CA", label: "Canada" },
    { id: "US", label: "United States" },
  ]

  const Token = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null

  const handleCode = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVenCode(e.target.value)

    const payloadUniqueCust = {
      data: {
        CODE: e.target.value.toString(),
        TYPE: "SUPPLIER_CODE",
      },
      method: "GetCodeUniqueValidation",
      tid: "144",
      type: "rpc",
      username: "admin",
    }

    sendRequest(ItemMaster.GetCodeUniqueValidation, "POST", payloadUniqueCust, getCustCode, accessToken)
  }

  const getCustCode = (data: any) => {
    if (data?.Result[0]?.VALIDATION_RESULT === "TRUE") {
      setValidation(true)
    } else {
      setValidation(false)
    }
  }

  const handleName = (e: React.ChangeEvent<HTMLInputElement>) => setVenName(e.target.value)

  const handleDesc = (e: React.ChangeEvent<HTMLInputElement>) => setVenDesc(e.target.value)

  const handleEmail = (e: React.ChangeEvent<HTMLInputElement>) => setVenEmail1(e.target.value)

  const handleBlurEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    setCheckEmail(!emailRegex.test(venEmail1))
  }

  const handlePhone = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVenPhone(
      e.target.value
        .replace(/\D/g, "")
        .replace(/^(\d)/, "($1")
        .replace(/^(\(\d{3})(\d)/, "$1)-$2")
        .replace(/(\d{3})(\d{1,5})/, "$1-$2")
        .replace(/(-\d{4})\d+?$/, "$1")
    )
  }

  const handleAddress1 = (e: React.ChangeEvent<HTMLInputElement>) => setVenAddress1(e.target.value)

  const handleCity = (e: React.ChangeEvent<HTMLInputElement>) => setVenCity(e.target.value)

  const handleProvinceState = (e: React.ChangeEvent<HTMLSelectElement>) => setVenProvince(e.target.value)

  const handleCountry = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value
    const selectedOption = countryList.find((option) => option.id === selectedId)
    setVenCountry(selectedOption?.id || "")
    setVenCountryName(selectedOption?.label || "")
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

    setVenPostal(formattedCode)
  }

  const handleNotes = (e: React.ChangeEvent<HTMLTextAreaElement>) => setVenNotes(e.target.value)

  const handleProvince = (data: any) => {
    setProvinceStateList(data?.Result || [])
  }

  const payloadProvince = {
    data: {
      COUNTRY_CODE: venCountry,
    },
    action: "Administration",
    method: "GetStatesProvincesOfCountry",
    username: "admin",
    type: "rpc",
    tid: "144",
  }

  useEffect(() => {
    if (venCountry && Token) {
      sendRequest(Administration.GetStatesProvincesOfCountry, "POST", payloadProvince, handleProvince, Token)
    }
  }, [venCountry, Token])

  return (
    <div className="mx-auto h-full w-full rounded-[6px] border border-customgreen bg-[#E1EFF2] px-20 py-10 tablet:w-full">
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Code<span className="text-red-500">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.code}
          onChange={(newText) => setLabelTexts({ ...labelTexts, code: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="vendorCodeSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="vendorCodeSection">
          <UseInput
            type="text"
            value={venCode}
            onChange={handleCode as unknown as () => void}
            disabled={!!venEditDetForm?.SUPPLIER_CODE}
            id={undefined}
            onClick={undefined}
            isRequired={undefined}
            onBlur={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined}
          />
          {!validation && venCode && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Vendor Code Already Exist</span>
            </div>
          )}
          {!venCode && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Code </span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="businessName">
          Business Name<span className="text-red-500">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.businessName}
          onChange={(newText) => setLabelTexts({ ...labelTexts, businessName: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="vendorBusinessSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="vendorBusinessSection">
          <UseInput
            type="text"
            value={venName}
            onChange={handleName as unknown as () => void}
            id={undefined}
            onClick={undefined}
            disabled={undefined}
            isRequired={undefined}
            onBlur={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined}
          />
          {!venName && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Name </span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="businessName">
          Description
        </label> */}
        <EditableLabel
          value={labelTexts.description}
          onChange={(newText) => setLabelTexts({ ...labelTexts, description: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="vendorDescriptionSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="vendorDescriptionSection">
          <UseInput
            type="text"
            value={venDesc}
            onChange={handleDesc as unknown as () => void}
            id={undefined}
            onClick={undefined}
            disabled={undefined}
            isRequired={undefined}
            onBlur={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined}
          />
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="businessNumber">
          Business#
        </label> */}

        <EditableLabel
          value={labelTexts.businessNumber}
          onChange={(newText) => setLabelTexts({ ...labelTexts, businessNumber: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="vendorBusinessNumberSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="vendorBusinessNumberSection">
          <UseInput
            type="text"
            id={undefined}
            onClick={undefined}
            disabled={undefined}
            isRequired={undefined}
            value={undefined}
            onBlur={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined} //value={value}
            //onChange={handleInputChange}
          />
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <EditableLabel
          value={labelTexts.businessNumber}
          onChange={(newText) => setLabelTexts({ ...labelTexts, businessNumber: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="vendorBusinessNumberSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="vendorBusinessNumberSection">
          <UseInput
            type="text"
            value={venEmail1}
            onChange={handleEmail as unknown as () => void}
            onBlur={handleBlurEmail}
            id={undefined}
            onClick={undefined}
            disabled={undefined}
            isRequired={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined}
          />
          {!venEmail1 && isError && (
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
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="apPhone">
          AP Phone<span className="text-red-500">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.apPhone}
          onChange={(newText) => setLabelTexts({ ...labelTexts, apPhone: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="vendorApPhoneSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="vendorApPhoneSection">
          <UseInput
            type="text"
            value={venPhone}
            onChange={handlePhone as unknown as () => void}
            id={undefined}
            onClick={undefined}
            disabled={undefined}
            isRequired={undefined}
            onBlur={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined}
          />
          {!venPhone && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Phone </span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="apFax">
          AP Fax
        </label> */}
        <EditableLabel
          value={labelTexts.apFax}
          onChange={(newText) => setLabelTexts({ ...labelTexts, apFax: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="vendorApFaxSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="vendorApFaxSection">
          <UseInput
            type="text"
            id={undefined}
            onClick={undefined}
            disabled={undefined}
            isRequired={undefined}
            value={undefined}
            onBlur={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined} //value={value}
            //onChange={handleInputChange}
          />
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="addressLine1">
          Address Line1<span className="text-red-500">*</span>
        </label>
        <div className="flex flex-col">
          <UseInput
            type="text"
            value={venAddress1}
            onChange={handleAddress1 as unknown as () => void}
            id={undefined}
            onClick={undefined}
            disabled={undefined}
            isRequired={undefined}
            onBlur={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined}
          />
          {!venAddress1 && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Address </span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="addressLine2">
          Address Line2
        </label>

        <UseInput
          type="text"
          id={undefined}
          onClick={undefined}
          disabled={undefined}
          isRequired={undefined}
          value={undefined}
          onBlur={undefined}
          name={undefined}
          inputClassName={undefined}
          checked={undefined}
          step={undefined} //value={value}
          //onChange={handleInputChange}
        />
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="city">
          City/Town<span className="text-red-500">*</span>
        </label>
        <div className="flex flex-col">
          <UseInput
            type="text"
            value={venCity}
            onChange={handleCity as unknown as () => void}
            id={undefined}
            onClick={undefined}
            disabled={undefined}
            isRequired={undefined}
            onBlur={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined}
          />
          {!venCity && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter City </span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="country">
          Country<span className="text-red-500">*</span>
        </label>
        <div className="flex flex-col">
          <UseSelect
            options={countryList}
            optionKeyId="id"
            optionKeyValue="label"
            value={venCountry}
            onChange={handleCountry}
            placeholder="Please Select"
            id={undefined}
            onBlur={undefined}
            disabled={undefined}
            required={undefined}
          />
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="province">
          Province<span className="text-red-500">*</span>
        </label>
        <div className="flex flex-col">
          <UseSelect
            options={provinceStateList}
            optionKeyId="STATE_PROVINCE"
            optionKeyValue="STATE_PROVINCE"
            value={venProvince}
            onChange={handleProvinceState}
            placeholder="Please Select"
            id={undefined}
            onBlur={undefined}
            disabled={undefined}
            required={undefined}
          />
          {!venProvince && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Province </span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="postalCode">
          Postal Code<span className="text-red-500">*</span>
        </label>
        <div className="flex flex-col">
          <UseInput
            type="text"
            value={venPostal}
            onChange={handlePostalCode as unknown as () => void}
            id={undefined}
            onClick={undefined}
            disabled={undefined}
            isRequired={undefined}
            onBlur={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined}
          />
          {!venPostal && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Postal Code</span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="fob">
          FOB
        </label>

        <UseInput
          type="text"
          id={undefined}
          onClick={undefined}
          disabled={undefined}
          isRequired={undefined}
          value={undefined}
          onBlur={undefined}
          name={undefined}
          inputClassName={undefined}
          checked={undefined}
          step={undefined} //value={value}
          //onChange={handleInputChange}
        />
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="registrationDate">
          Registration Date
        </label>

        <UseInput
          type="text"
          id={undefined}
          onClick={undefined}
          disabled={undefined}
          isRequired={undefined}
          value={undefined}
          onBlur={undefined}
          name={undefined}
          inputClassName={undefined}
          checked={undefined}
          step={undefined} //value={value}
          //onChange={handleInputChange}
        />
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Notes
        </label>
        <TextArea
          //  type="text"
          value={venNotes}
          onChange={handleNotes}
          placeHolder={undefined}
          isDisabled={undefined}
          isRequired={undefined}
          onBlur={undefined}
          fieldname={undefined}
          inputClassName={undefined}
        />
      </div>
    </div>
  )
}

export default VendorLeftForm

// import React, { useEffect, useState } from "react";
// import UseInput from "../../../../../../../../components/misc/pureComponents/textinput/InputHook";
// import UseSelect from "../../../../../../../../components/misc/pureComponents/textinput/UseSelect";
// import TextArea from "../../../../../../../../components/misc/pureComponents/textinput/TextArea";
// import {
//   Administration,
//   ItemMaster,
// } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant";
// import useApiFetch from "../../../../../../../../customHook/useApiFetch";
// import { FaCircleInfo } from "react-icons/fa6";
// import { useSelector } from "react-redux";

// const VendorLeftForm = ({
//   venCode,
//   setVenCode,
//   venName,
//   setVenName,
//   venEmail1,
//   setVenEmail1,
//   venAddress1,
//   setVenAddress1,
//   venPhone,
//   setVenPhone,
//   venCity,
//   setVenCity,
//   venCountry,
//   setVenCountry,
//   venCountryName,
//   setVenCountryName,
//   venProvince,
//   setVenProvince,
//   venNotes,
//   setVenNotes,
//   venDesc,
//   setVenDesc,
//   venPostal,
//   setVenPostal,
//   isError,
//   setIsError,
// }) => {
//   let [error, sendRequest] = useApiFetch();
//   const [accessToken, setAccessToken] = useState("");
//   const [checkEmail, setCheckEmail] = useState(false);
//   const [validation, setValidation] = useState(true);
//   const [provinceStateList, setProvinceStateList] = useState([]);

//   const venEditDetForm = useSelector(
//     (state) => state.supplierSlice.venEditDetForm
//   );
//   const handleCode = (e) => {
//     setVenCode(e.target.value);

//     const payloadUniqueCust = {
//       data: {
//         CODE: e.target.value.toString(),
//         TYPE: "SUPPLIER_CODE",
//       },
//       method: "GetCodeUniqueValidation",
//       tid: "144",
//       type: "rpc",
//       username: "admin",
//     };
//     sendRequest(
//       ItemMaster.GetCodeUniqueValidation,
//       "POST",
//       payloadUniqueCust,
//       getCustCode,
//       accessToken
//     );
//   };
//   const getCustCode = (data) => {
//     if (data?.Result[0].VALIDATION_RESULT === "TRUE") {
//       setValidation(true);
//     } else {
//       setValidation(false);
//     }
//   };
//   const handleName = (e) => {
//     setVenName(e.target.value);
//   };
//   const handleDesc = (e) => {
//     setVenDesc(e.target.value);
//   };

//   const handleEmail = (e) => {
//     setVenEmail1(e.target.value);
//   };
//   const handleBlurEmail = () => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailRegex.test(venEmail1)) {
//       setCheckEmail(true);
//       setVenEmail1(venEmail1);
//     } else {
//       setCheckEmail(false);
//     }
//   };
//   const handlePhone = (e) => {
//     setVenPhone(
//       e.target.value
//         .replace(/\D/g, "")
//         .replace(/^(\d)/, "($1")
//         .replace(/^(\(\d{3})(\d)/, "$1)-$2")
//         .replace(/(\d{3})(\d{1,5})/, "$1-$2")
//         .replace(/(-\d{4})\d+?$/, "$1")
//     );
//   };
//   const handleAddress1 = (e) => {
//     setVenAddress1(e.target.value);
//   };
//   const handleCity = (e) => {
//     setVenCity(e.target.value);
//   };
//   const handleProvinceState = (e) => {
//     setVenProvince(e.target.value);
//   };
//   const handleCountry = (e) => {
//     const selectedId = e.target.value;
//     const selectedOption = countryList.find(
//       (option) => option.id === selectedId
//     );
//     setVenCountry(selectedOption?.id);
//     setVenCountryName(selectedOption?.label);
//   };

//   const handlePostalCode = (e) => {
//     let pCode = e.target.value;
//     let formattedCode = pCode;
//     if (/[a-zA-Z]/.test(pCode)) {
//       formattedCode = pCode.toUpperCase();

//       if (formattedCode.length > 7) {
//         formattedCode = formattedCode.slice(0, 7);
//       }

//       if (formattedCode.length > 3 && formattedCode.charAt(3) !== " ") {
//         formattedCode =
//           formattedCode.slice(0, 3) + " " + formattedCode.slice(3);
//       }
//     } else if (/^\d+$/.test(pCode)) {
//       formattedCode = pCode.slice(0, 5);
//     }
//     setVenPostal(formattedCode);
//   };
//   const handleNotes = (e) => {
//     setVenNotes(e.target.value);
//   };
//   const countryList = [
//     { id: "CA", label: "Canada" },
//     { id: "US", label: "United States" },
//   ];
//   const Token =
//     typeof localStorage !== "undefined"
//       ? localStorage.getItem("tokenSession")
//       : null;

//   const handleProvince = (data) => {
//     setProvinceStateList(data?.Result);
//   };
//   const payloadProvince = {
//     data: {
//       COUNTRY_CODE: venCountry,
//     },
//     action: "Administration",
//     method: "GetStatesProvincesOfCountry",
//     username: "admin",
//     type: "rpc",
//     tid: "144",
//   };
//   useEffect(() => {
//     // console.log("country id payload", payloadProvince);

//     sendRequest(
//       Administration.GetStatesProvincesOfCountry,
//       "POST",
//       payloadProvince,
//       handleProvince,
//       Token
//     );
//   }, [venCountry, Token]);

//   return (
//     <div className="w-full h-full mx-auto bg-[#E1EFF2] rounded-[6px] border-customgreen border py-10 px-20 tablet:w-full">
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//           Code<span className="text-red-500">*</span>
//         </label>
//         <div className="flex flex-col">
//           <UseInput
//             type="text"
//             value={venCode}
//             onChange={handleCode}
//             disabled={!!venEditDetForm?.SUPPLIER_CODE}
//           />
//           {!validation && venCode && (
//             <div className="items-center flex gap-2  text-[14px] relative text-customblack">
//               <FaCircleInfo />
//               <span className="text-red-500 ">Vendor Code Already Exist</span>
//             </div>
//           )}
//           {!venCode && isError && (
//             <div className="items-center flex gap-2  text-[14px] relative text-customblack">
//               <FaCircleInfo />
//               <span className="text-red-500 ">Please Enter Code </span>
//             </div>
//           )}
//         </div>
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label
//           className="p-[8px] font-[500] text-[14px]"
//           htmlFor="businessName"
//         >
//           Business Name<span className="text-red-500">*</span>
//         </label>
//         <div className="flex flex-col">
//           <UseInput type="text" value={venName} onChange={handleName} />
//           {!venName && isError && (
//             <div className="items-center flex gap-2  text-[14px] relative text-customblack">
//               <FaCircleInfo />
//               <span className="text-red-500 ">Please Enter Name </span>
//             </div>
//           )}
//         </div>
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label
//           className="p-[8px] font-[500] text-[14px]"
//           htmlFor="businessName"
//         >
//           Description
//         </label>
//         <div className="flex flex-col">
//           <UseInput type="text" value={venDesc} onChange={handleDesc} />
//         </div>
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label
//           className="p-[8px] font-[500] text-[14px]"
//           htmlFor="businessNumber"
//         >
//           Business#
//         </label>

//         <UseInput
//           type="text"
//           //value={value}
//           //onChange={handleInputChange}
//         />
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="apEmail">
//           AP Email<span className="text-red-500">*</span>
//         </label>
//         <div className="flex flex-col">
//           <UseInput
//             type="text"
//             value={venEmail1}
//             onChange={handleEmail}
//             onBlur={handleBlurEmail}
//           />
//           {!venEmail1 && isError && (
//             <div className="items-center flex gap-2  text-[14px] relative text-customblack">
//               <FaCircleInfo />
//               <span className="text-red-500 ">Please Enter Email </span>
//             </div>
//           )}
//           {checkEmail && (
//             <div className="items-center flex gap-2 text-[14px] relative text-customblack">
//               <FaCircleInfo />
//               <span className="text-red-500">Invalid Email Format</span>
//             </div>
//           )}
//         </div>
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="apPhone">
//           AP Phone<span className="text-red-500">*</span>
//         </label>
//         <div className="flex flex-col">
//           <UseInput type="text" value={venPhone} onChange={handlePhone} />
//           {!venPhone && isError && (
//             <div className="items-center flex gap-2  text-[14px] relative text-customblack">
//               <FaCircleInfo />
//               <span className="text-red-500 ">Please Enter Phone </span>
//             </div>
//           )}
//         </div>
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="apFax">
//           AP Fax
//         </label>
//         <UseInput
//           type="text"
//           //value={value}
//           //onChange={handleInputChange}
//         />
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label
//           className="p-[8px] font-[500] text-[14px]"
//           htmlFor="addressLine1"
//         >
//           Address Line1<span className="text-red-500">*</span>
//         </label>
//         <div className="flex flex-col">
//           <UseInput type="text" value={venAddress1} onChange={handleAddress1} />
//           {!venAddress1 && isError && (
//             <div className="items-center flex gap-2  text-[14px] relative text-customblack">
//               <FaCircleInfo />
//               <span className="text-red-500 ">Please Enter Address </span>
//             </div>
//           )}
//         </div>
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label
//           className="p-[8px] font-[500] text-[14px]"
//           htmlFor="addressLine2"
//         >
//           Address Line2
//         </label>

//         <UseInput
//           type="text"
//           //value={value}
//           //onChange={handleInputChange}
//         />
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="city">
//           City/Town<span className="text-red-500">*</span>
//         </label>
//         <div className="flex flex-col">
//           <UseInput type="text" value={venCity} onChange={handleCity} />
//           {!venCity && isError && (
//             <div className="items-center flex gap-2  text-[14px] relative text-customblack">
//               <FaCircleInfo />
//               <span className="text-red-500 ">Please Enter City </span>
//             </div>
//           )}
//         </div>
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="country">
//           Country<span className="text-red-500">*</span>
//         </label>
//         <div className="flex flex-col">
//           <UseSelect
//             options={countryList}
//             optionKeyId="id"
//             optionKeyValue="label"
//             value={venCountry}
//             onChange={handleCountry}
//             placeholder="Please Select"
//           />
//         </div>
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="province">
//           Province<span className="text-red-500">*</span>
//         </label>
//         <div className="flex flex-col">
//           <UseSelect
//             options={provinceStateList}
//             optionKeyId="STATE_PROVINCE"
//             optionKeyValue="STATE_PROVINCE"
//             value={venProvince}
//             onChange={handleProvinceState}
//             placeholder="Please Select"
//           />
//           {!venProvince && isError && (
//             <div className="items-center flex gap-2  text-[14px] relative text-customblack">
//               <FaCircleInfo />
//               <span className="text-red-500 ">Please Enter Province </span>
//             </div>
//           )}
//         </div>
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="postalCode">
//           Postal Code<span className="text-red-500">*</span>
//         </label>
//         <div className="flex flex-col">
//           <UseInput type="text" value={venPostal} onChange={handlePostalCode} />
//           {!venPostal && isError && (
//             <div className="items-center flex gap-2  text-[14px] relative text-customblack">
//               <FaCircleInfo />
//               <span className="text-red-500 ">Please Enter Postal Code</span>
//             </div>
//           )}
//         </div>
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="fob">
//           FOB
//         </label>

//         <UseInput
//           type="text"
//           //value={value}
//           //onChange={handleInputChange}
//         />
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label
//           className="p-[8px] font-[500] text-[14px]"
//           htmlFor="registrationDate"
//         >
//           Registration Date
//         </label>

//         <UseInput
//           type="text"
//           //value={value}
//           //onChange={handleInputChange}
//         />
//       </div>
//       <div className="grid grid-cols-[170px_auto] mb-[12px]">
//         <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
//           Notes
//         </label>
//         <TextArea type="text" value={venNotes} onChange={handleNotes} />
//       </div>
//     </div>
//   );
// };

// export default VendorLeftForm;
