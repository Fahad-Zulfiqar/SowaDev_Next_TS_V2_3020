import React, { useEffect, useState } from "react"

import { useSelector } from "react-redux"

import UseInput from "../../../../../../../../../components/misc/pureComponents/textinput/InputHook"
import UseSelect from "../../../../../../../../../components/misc/pureComponents/textinput/UseSelect"
import TextArea from "../../../../../../../../../components/misc/pureComponents/textinput/TextArea"
import { ItemMaster } from "../../../../../../../../../components/misc/pureComponents/constants/apiConstant"
import useApiFetch from "../../../../../../../../../customHook/useApiFetch"
import { FaCircleInfo } from "react-icons/fa6"
import DatePicker from "../../../../../../../../../components/misc/pureComponents/textinput/newDatePicker/DatePicker"
import { FcCalendar } from "react-icons/fc"
import { RootState } from "../../../../../../../../../redux/store"
import EditableLabel from "../../../../../../../../../components/misc/globalComponents/label/EditableLabel"

interface LabelTexts {
  code: string
  name: string
  email: string
  password: string
  phone: string
  shipAddr1: string
  shipAddr2: string
  cityTown: string
  country: string
  provinceState: string
  postalZip: string
  defaultInventory: string
  purchaseGroup: string
  approvalDate: string
  notes: string
}

interface CustomerLeftProps {
  password: string
  setPassword: (val: string) => void
  custCode: string
  setCustCode: (val: string) => void
  custName: string
  setCustName: (val: string) => void
  phone1: string
  setPhone1: (val: string) => void
  email1: string
  setEmail1: (val: string) => void
  address1: string
  setAddress1: (val: string) => void
  address2: string
  setAddress2: (val: string) => void
  postalCode: string
  setPostalCode: (val: string) => void
  province: string
  setProvince: (val: string) => void
  city: string
  setCity: (val: string) => void
  country: string
  setCountry: (val: string) => void
  notes: string
  setNotes: (val: string) => void
  warID: string
  setWarID: (val: string) => void
  date: string
  setDate: (val: string) => void
  purGroID: string
  setPurGroID: (val: string) => void
  isError: boolean
  couID: number
  setCouID: (val: number) => void
}

const Customerleft: React.FC<CustomerLeftProps> = ({
  password,
  setPassword,
  custCode,
  setCustCode,
  custName,
  setCustName,
  phone1,
  setPhone1,
  email1,
  setEmail1,
  address1,
  setAddress1,
  address2,
  setAddress2,
  postalCode,
  setPostalCode,
  province,
  setProvince,
  city,
  setCity,
  country,
  setCountry,
  notes,
  setNotes,
  warID,
  setWarID,
  date,
  setDate,
  purGroID,
  setPurGroID,
  isError,
  couID,
  setCouID,
}) => {
  const warehouseList = useSelector((state: RootState) => state.customerSlice.warehouse)
  const countryList = useSelector((state: RootState) => state.customerSlice.countryList)
  const purchaseG = useSelector((state: RootState) => state.customerSlice.purchaseGroup)
  const provinceList = useSelector((state: RootState) => state.customerSlice.province)
  const [filterProvinceList, setFilterProvinceList] = useState<any[]>([])

  useEffect(() => {
    const filteredProvinces = provinceList.filter((province) => province.COUNTRY_NAME === country)
    setFilterProvinceList(filteredProvinces)
  }, [country])

  const CusteditDetForm = useSelector((state: RootState) => state.customerSlice.CusteditDetForm)
  const [validation, setValidation] = useState<boolean>(true)
  const [checkEmail, setCheckEmail] = useState<boolean>(false)
  const [isDatePicker, setIsDatePicker] = useState<boolean>(false)

  const [error, sendRequest] = useApiFetch()

  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null

  const formatDate = (dateString: string) => {
    if (!dateString) return "MM/DD/YYYY"
    const date = new Date(dateString)
    const month = (date.getMonth() + 1).toString().padStart(2, "0")
    const day = date.getDate().toString().padStart(2, "0")
    const year = date.getFullYear()
    return `${month}-${day}-${year}`
  }

  const handleCode = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustCode(e.target.value)
    const payloadUniqueCust = {
      data: {
        CODE: e.target.value.toString(),
        TYPE: "CUSTOMER_CODE",
      },
      method: "GetCodeUniqueValidation",
      tid: "144",
      type: "rpc",
      username: "admin",
    }
    sendRequest(ItemMaster.GetCodeUniqueValidation, "POST", payloadUniqueCust, getCustCode, token)
  }

  const getCustCode = (data: any) => {
    if (data?.Result[0].VALIDATION_RESULT === "TRUE") {
      setValidation(true)
    } else {
      setValidation(false)
    }
  }

  const handleName = (e: React.ChangeEvent<HTMLInputElement>) => setCustName(e.target.value)
  const handleEmail = (e: React.ChangeEvent<HTMLInputElement>) => setEmail1(e.target.value)
  const handlePassword = (e: React.ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)

  const handleBlurEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email1)) {
      setCheckEmail(true)
      setEmail1(email1)
    } else {
      setCheckEmail(false)
    }
  }

  const handlePhone = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone1(
      e.target.value
        .replace(/\D/g, "")
        .replace(/^(\d)/, "($1")
        .replace(/^(\(\d{3})(\d)/, "$1)-$2")
        .replace(/(\d{3})(\d{1,5})/, "$1-$2")
        .replace(/(-\d{4})\d+?$/, "$1")
    )
  }

  const handleAddress1 = (e: React.ChangeEvent<HTMLInputElement>) => setAddress1(e.target.value)
  const handleAddress2 = (e: React.ChangeEvent<HTMLInputElement>) => setAddress2(e.target.value)
  const handleCity = (e: React.ChangeEvent<HTMLInputElement>) => setCity(e.target.value)

  const handleCountry = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = +e.target.value
    const selectedOption = countryList.find((option) => option.COU_ID === selectedId)
    if (selectedOption) {
      setCouID(selectedOption.COU_ID)
      setCountry(selectedOption.COUNTRY_NAME)
    }
  }

  const handleProvince = (e: React.ChangeEvent<HTMLSelectElement>) => setProvince(e.target.value)

  const handlePostalCode = (e: React.ChangeEvent<HTMLInputElement>) => {
    let pCode = e.target.value
    let formattedCode = pCode
    if (/[a-zA-Z]/.test(pCode)) {
      formattedCode = pCode.toUpperCase()
      if (formattedCode.length > 7) formattedCode = formattedCode.slice(0, 7)
      if (formattedCode.length > 3 && formattedCode.charAt(3) !== " ") {
        formattedCode = formattedCode.slice(0, 3) + " " + formattedCode.slice(3)
      }
    } else if (/^\d+$/.test(pCode)) {
      formattedCode = pCode.slice(0, 5)
    }
    setPostalCode(formattedCode)
  }

  const handleWarehouse = (e: React.ChangeEvent<HTMLSelectElement>) => setWarID(e.target.value)
  const handlePurchaseG = (e: React.ChangeEvent<HTMLSelectElement>) => setPurGroID(e.target.value)
  const handleNotes = (e: React.ChangeEvent<HTMLTextAreaElement>) => setNotes(e.target.value)
  const handleDateAdd = (date: string) => setDate(date)
  const onDateAdd = () => setIsDatePicker(!isDatePicker)

  const [labelTexts, setLabelTexts] = useState<LabelTexts>({
    code: "Code",
    name: "Name",
    email: "Email",
    password: "Password",
    phone: "Phone",
    shipAddr1: "Ship Addr 1",
    shipAddr2: "Ship Addr 2",
    cityTown: "City/Town",
    country: "Country",
    provinceState: "Province/State",
    postalZip: "Postal/Zip Code",
    defaultInventory: "Default Inventory",
    purchaseGroup: "Purchase Group",
    approvalDate: "Approval Date",
    notes: "Notes",
  })

  return (
    <div className="mx-auto h-full w-full rounded-[6px] border border-customgreen bg-[#E1EFF2] px-20 py-10 tablet:w-full">
      {/* <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <EditableLabel
          value={labelTexts.code}
          onChange={(newText) => setLabelTexts({ ...labelTexts, code: newText })}
          showAsterisk={true}
          hideInputWhenInactive={true}
          inputSectionId="customerCodeSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="customerCodeSection">
          <UseInput
            type="text"
            isRequired={true}
            value={custCode}
            onChange={handleCode}
            disabled={!!CusteditDetForm?.CUSTOMER_CODE}
            placeholder="Customer Code"
            id="customerCodeInput" 
          />
        </div>
      </div> */}

      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <EditableLabel
          value={labelTexts.code}
          onChange={(newText) => setLabelTexts({ ...labelTexts, code: newText })}
          initiallyRequired={true}
          onRequiredChange={(isRequired) => {}}
          hideInputWhenInactive={true}
          inputSectionId="customerCodeSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="customerCodeSection">
          <UseInput
            type="text"
            isRequired={true}
            value={custCode}
            onChange={handleCode}
            disabled={!!CusteditDetForm?.CUSTOMER_CODE}
            placeholder={labelTexts.code}
            id="customerCodeInput"
          />
        </div>
      </div>

      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Name <span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.name}
          onChange={(newText) => setLabelTexts({ ...labelTexts, name: newText })}
          showAsterisk={true}
          hideInputWhenInactive={true}
          inputSectionId="customerNameSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="customerNameSection">
          <UseInput
            type="text"
            placeholder="Name"
            onChange={handleName as unknown as () => void}
            value={custName}
            isRequired={true}
            id={undefined}
            onClick={undefined}
            disabled={undefined}
            onBlur={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined}
          />
          {!custName && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Name </span>
            </div>
          )}
        </div>
      </div>

      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Email<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.email}
          onChange={(newText) => setLabelTexts({ ...labelTexts, email: newText })}
          showAsterisk={true}
          hideInputWhenInactive={true}
          inputSectionId="customerEmailSection"
          initiallyActive={true}
        />
        <div className="flex flex-col" id="customerEmailSection">
          <UseInput
            type="email"
            value={email1}
            isRequired={true}
            onChange={handleEmail as unknown as () => void}
            onBlur={handleBlurEmail}
            placeholder=" Email"
            id={undefined}
            onClick={undefined}
            disabled={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined}
          />

          <div className="relative flex items-center gap-2 text-[14px] text-customblack">
            {!email1 && isError && (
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
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Password <span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.password}
          onChange={(newText) => setLabelTexts({ ...labelTexts, password: newText })}
          showAsterisk={true}
        />
        <div className="flex flex-col">
          <UseInput
            type="password"
            placeholder="Password"
            value={password}
            onChange={handlePassword as unknown as () => void}
            id={undefined}
            onClick={undefined}
            disabled={undefined}
            isRequired={undefined}
            onBlur={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined} // isRequired={true}
          />
          {/* {!phone1 && isError && (
            <div className="items-center flex gap-2  text-[14px] relative text-customblack">
              <FaCircleInfo />
              <span className="text-red-500 ">Please Enter Phone </span>
            </div>
          )} */}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Phone <span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.phone}
          onChange={(newText) => setLabelTexts({ ...labelTexts, phone: newText })}
          showAsterisk={true}
        />
        <div className="flex flex-col">
          <UseInput
            type="text"
            placeholder="Phone"
            value={phone1}
            onChange={handlePhone as unknown as () => void}
            isRequired={true}
            id={undefined}
            onClick={undefined}
            disabled={undefined}
            onBlur={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined}
          />
          {!phone1 && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Phone </span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Ship Addr 1<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.shipAddr1}
          onChange={(newText) => setLabelTexts({ ...labelTexts, shipAddr1: newText })}
          showAsterisk={true}
        />
        <div className="flex flex-col">
          <UseInput
            type="text"
            value={address1}
            placeholder=" Shipping Address Line 1"
            isRequired={true}
            onChange={handleAddress1 as unknown as () => void}
            id={undefined}
            onClick={undefined}
            disabled={undefined}
            onBlur={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined}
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
          Ship Addr 2
        </label> */}
        <EditableLabel
          value={labelTexts.shipAddr2}
          onChange={(newText) => setLabelTexts({ ...labelTexts, shipAddr2: newText })}
          showAsterisk={false}
        />
        <UseInput
          type="text"
          value={address2}
          placeholder=" Shipping Address Line 2"
          onChange={handleAddress2 as unknown as () => void}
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
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          City/Town <span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.cityTown}
          onChange={(newText) => setLabelTexts({ ...labelTexts, cityTown: newText })}
          showAsterisk={true}
        />
        <div className="flex flex-col">
          <UseInput
            type="text"
            isRequired={true}
            value={city}
            onChange={handleCity as unknown as () => void}
            placeholder="City/Town"
            id={undefined}
            onClick={undefined}
            disabled={undefined}
            onBlur={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined}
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
          showAsterisk={false}
        />
        <UseSelect
          options={countryList}
          optionKeyId="COU_ID"
          optionKeyValue="COUNTRY_NAME"
          value={couID}
          onChange={handleCountry}
          placeholder="Please Select"
          id={undefined}
          onBlur={undefined}
          disabled={undefined}
          required={undefined}
        />
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Province/State <span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.provinceState}
          onChange={(newText) => setLabelTexts({ ...labelTexts, provinceState: newText })}
          showAsterisk={true}
        />
        <div className="flex flex-col">
          <UseSelect
            options={filterProvinceList}
            optionKeyId="PROSTA_ID"
            optionKeyValue="PROVIENCE_NAME"
            value={province}
            onChange={handleProvince}
            placeholder="Please Select"
            id={undefined}
            onBlur={undefined}
            disabled={undefined}
            required={undefined}
          />
          {!province && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Select Province </span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Postal/Zip Code<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.postalZip}
          onChange={(newText) => setLabelTexts({ ...labelTexts, postalZip: newText })}
          showAsterisk={true}
        />
        <div className="flex flex-col">
          <UseInput
            type="text"
            isRequired={true}
            value={postalCode}
            onChange={handlePostalCode as unknown as () => void}
            placeholder="Postal/Zip Code (shipping)"
            id={undefined}
            onClick={undefined}
            disabled={undefined}
            onBlur={undefined}
            name={undefined}
            inputClassName={undefined}
            checked={undefined}
            step={undefined}
          />
          {!postalCode && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Postal Code </span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Default Inventory <span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.defaultInventory}
          onChange={(newText) => setLabelTexts({ ...labelTexts, defaultInventory: newText })}
          showAsterisk={true}
        />
        <div className="flex flex-col">
          <UseSelect
            options={warehouseList}
            optionKeyId="WAR_ID"
            optionKeyValue="WAREHOUSE"
            value={warID}
            required={true}
            onChange={handleWarehouse}
            placeholder="Please Select"
            id={undefined}
            onBlur={undefined}
            disabled={undefined}
          />
          {!warID && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Select Warehouse </span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Purchase Group <span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.purchaseGroup}
          onChange={(newText) => setLabelTexts({ ...labelTexts, purchaseGroup: newText })}
          showAsterisk={true}
        />
        <div className="flex flex-col">
          <UseSelect
            options={purchaseG}
            optionKeyId="PURGRO_ID"
            optionKeyValue="CODE"
            value={purGroID}
            onChange={handlePurchaseG}
            placeholder="Please Select"
            id={undefined}
            onBlur={undefined}
            disabled={undefined}
            required={undefined}
          />
          {!purGroID && isError && (
            <div className="relative flex items-center gap-2 text-[14px] text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Select Warehouse </span>
            </div>
          )}
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Approval Date
        </label> */}

        <EditableLabel
          value={labelTexts.approvalDate}
          onChange={(newText) => setLabelTexts({ ...labelTexts, approvalDate: newText })}
          showAsterisk={false}
        />

        <div className="relative flex flex-col">
          <div
            id="date"
            className="block w-full cursor-pointer bg-white p-2.5 text-sm text-customblack"
            onClick={onDateAdd}
          >
            <div className="flex items-center justify-between">
              <span>{date ? formatDate(date) : "MM/DD/YYYY"}</span>
              <FcCalendar className="cursor-pointer" />
            </div>
          </div>
          {isDatePicker && (
            <div className="absolute right-0 mt-9">
              <DatePicker onDateChange={handleDateAdd} setIsDatePicker={setIsDatePicker} setPastYears={0} />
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
          showAsterisk={false}
        />
        <TextArea
          // label="Comments"
          value={notes}
          // placeHolder="Comments"
          onChange={handleNotes}
          isDisabled={undefined}
          isRequired={undefined}
          onBlur={undefined}
          fieldname={undefined}
          inputClassName={undefined}
          label={undefined}
        />
      </div>
    </div>
  )
}
export default Customerleft

// const Customerleft = ({
//   password,
//   setPassword,
//   custCode,
//   setCustCode,
//   custName,
//   setCustName,
//   phone1,
//   setPhone1,
//   email1,
//   setEmail1,
//   address1,
//   setAddress1,
//   address2,
//   setAddress2,
//   postalCode,
//   setPostalCode,
//   province,
//   setProvince,
//   city,
//   setCity,
//   country,
//   setCountry,
//   notes,
//   setNotes,
//   warID,
//   setWarID,
//   date,
//   setDate,
//   purGroID,
//   setPurGroID,
//   isError,
//   couID,
//   setCouID,
// }) => {
//   const warehouseList = useSelector((state) => state.customerSlice.warehouse);
//   const countryList = useSelector((state) => state.customerSlice.countryList);
//   const purchaseG = useSelector((state) => state.customerSlice.purchaseGroup);
//   const provinceList = useSelector((state) => state.customerSlice.province);
//   const [filterProvinceList, setFilterProvinceList] = useState([]);

//   useEffect(() => {
//     const filteredProvinces = provinceList.filter(
//       (province) => province.COUNTRY_NAME === country
//     );
//     setFilterProvinceList(filteredProvinces);
//   }, [country]);

//   const CusteditDetForm = useSelector(
//     (state) => state.customerSlice.CusteditDetForm
//   );
//   const [validation, setValidation] = useState(true);
//   const [checkEmail, setCheckEmail] = useState(false);
//   const [isDatePicker, setIsDatePicker] = useState(false);

//   let [error, sendRequest] = useApiFetch();

//   const token =
//     typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

//   const formatDate = (dateString) => {
//     if (!dateString) return "MM/DD/YYYY";

//     const date = new Date(dateString);
//     const month = (date.getMonth() + 1).toString().padStart(2, "0");
//     const day = date.getDate().toString().padStart(2, "0");
//     const year = date.getFullYear();

//     return `${month}-${day}-${year}`;
//   };

//   const handleCode = (e) => {
//     setCustCode(e.target.value);

//     const payloadUniqueCust = {
//       data: {
//         CODE: e.target.value.toString(),
//         TYPE: "CUSTOMER_CODE",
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
//       token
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
//     setCustName(e.target.value);
//   };

//   const handleEmail = (e) => {
//     setEmail1(e.target.value);
//   };
//   const handlePassword = (e) => {
//     setPassword(e.target.value);
//   };
//   const handleBlurEmail = () => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     if (!emailRegex.test(email1)) {
//       setCheckEmail(true);
//       setEmail1(email1);
//     } else {
//       setCheckEmail(false);
//     }
//   };
//   const handlePhone = (e) => {
//     setPhone1(
//       e.target.value
//         .replace(/\D/g, "")
//         .replace(/^(\d)/, "($1")
//         .replace(/^(\(\d{3})(\d)/, "$1)-$2")
//         .replace(/(\d{3})(\d{1,5})/, "$1-$2")
//         .replace(/(-\d{4})\d+?$/, "$1")
//     );
//   };
//   const handleAddress1 = (e) => {
//     setAddress1(e.target.value);
//   };
//   const handleAddress2 = (e) => {
//     setAddress2(e.target.value);
//   };
//   const handleCity = (e) => {
//     setCity(e.target.value);
//   };
//   const handleCountry = (e) => {
//     // setCountry(e.target.value);
//     const selectedId = +e.target.value;
//     const selectedOption = countryList.find(
//       (option) => option.COU_ID === selectedId
//     );
//     setCouID(selectedOption.COU_ID);
//     setCountry(selectedOption?.COUNTRY_NAME);
//   };
//   const handleProvince = (e) => {
//     setProvince(e.target.value);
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
//     setPostalCode(formattedCode);
//   };

//   const handleWarehouse = (e) => {
//     setWarID(e.target.value);
//   };
//   const handlePurchaseG = (e) => {
//     setPurGroID(e.target.value);
//   };
//   const handleNotes = (e) => {
//     setNotes(e.target.value);
//   };
//   const handleDateAdd = (date) => {
//     setDate(date);
//   };
//   const onDateAdd = () => {
//     setIsDatePicker(!isDatePicker);
//   };
