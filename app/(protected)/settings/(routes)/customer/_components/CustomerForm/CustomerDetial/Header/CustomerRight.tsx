import React, { useEffect, useRef, useState } from "react"

import UseInput from "../../../../../../../../../components/misc/pureComponents/textinput/InputHook"
import UseSelect from "../../../../../../../../../components/misc/pureComponents/textinput/UseSelect"
import ToggleSwitch from "../../../../../../../../../components/misc/pureComponents/textinput/toggleswitch/ToggleSwitch"
import RadioButton from "../../../../../../../../../components/misc/pureComponents/textinput/radioButton/RadioButton"
import CheckBox from "../../../../../../../../../components/misc/pureComponents/textinput/checkbox/CheckBox"
import { useDispatch, useSelector } from "react-redux"
import { FaCircleInfo, FaPencil } from "react-icons/fa6"
import Dropdown, { OptionType } from "../../../../../../../../../components/misc/pureComponents/dropdown/Dropdown"
import RightDrawer from "../../../../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer"
import { jsPDF } from "jspdf"
import "jspdf-autotable"
import { GrHomeRounded } from "react-icons/gr"
import CustNcGrid from "../../customComponent/CustNcGrid"
import CustBoltonGrid from "../../customComponent/CustBoltonGrid"
import useApiFetch from "../../../../../../../../../customHook/useApiFetch"
import { Administration } from "../../../../../../../../../components/misc/pureComponents/constants/apiConstant"
import {
  setAccessFlag,
  setClearPartPricePayload,
  setNewPartPriceId,
  setPartPriceOverrideList,
  setPartPricePayload,
} from "../../../../_redux/customerSlice"
import { FaEye, FaFileExport } from "react-icons/fa"
import InputModal from "../../../../../../../../../components/misc/pureComponents/modal/InputModal"
import { AiOutlineClose } from "react-icons/ai"
import Loading from "../../../../../../../../../components/misc/loader/loading"
import { RootState } from "../../../../../../../../../redux/store"
import EditableLabel from "../../../../../../../../../components/misc/globalComponents/label/EditableLabel"
// import EditableLabel from "../../../../../../../stock/(routes)/product-master/_components/EditableLabel"
// import Image from "next/image";

declare module "jspdf" {
  interface jsPDF {
    autoTable: (options: any) => void
  }
}

interface LabelTexts {
  active: string
  prepay: string
  mass: string
  sps: string
  nonSps: string
  sameAddress: string
  orderAck: string
  partnerId: string
  email2: string
  phone2: string
  billAddr1: string
  billAddr2: string
  billCity: string
  billCountry: string
  billProvince: string
  billPostalCode: string
  groupDiscount: string
  manualPriceList: string
  manualPrice: string
  discountGroup: string
  addDiscValue: string
  valuePercent: string
}

interface CustomerRightProps {
  partnerId: string
  setPartnerId: (value: string) => void
  active: boolean
  setActive: (value: boolean) => void
  odrAck: boolean
  setOdrAck: (value: boolean) => void
  customerType: string
  setCustomerType: (value: string) => void
  sameAddress: boolean
  setSameAddress: (value: boolean) => void
  billCity: string
  setBillCity: (value: string) => void
  billCountry: string
  setBillCountry: (value: string) => void
  billCouID: number
  setBillCouID: (value: number) => void
  couID: number
  address1: string
  address2: string
  city: string
  country: string
  postalCode: string
  province: string
  billaddress1: string
  setBillAddress1: (value: string) => void
  billaddress2: string
  setBillAddress2: (value: string) => void
  billPostalCode: string
  setBillPostalCode: (value: string) => void
  email2: string
  setEmail2: (value: string) => void
  phone2: string
  setPhone2: (value: string) => void
  SPS: string
  setSPS: (value: string) => void
  grpDisc: string
  setGrpDisc: (value: string) => void
  discGId: number
  setDiscGId: (value: number) => void
  discValue: string
  setDiscValue: (value: string) => void
  discPercent: string
  setDiscPercent: (value: string) => void
  discAddValue: string
  setDiscAddValue: (value: string) => void
  billprovince: string
  setBillProvince: (value: string) => void
  partPriceList: string
  setPartPriceList: (value: string) => void
  partPriceCode: string
  setPartPriceCode: (value: string) => void
  isError: boolean
  setIsError: (value: boolean) => void
}

const CustomerRight: React.FC<CustomerRightProps> = ({
  partnerId,
  setPartnerId,
  active,
  setActive,
  odrAck,
  setOdrAck,
  customerType,
  setCustomerType,
  sameAddress,
  setSameAddress,
  billCity,
  setBillCity,
  billCountry,
  setBillCountry,
  billCouID,
  setBillCouID,
  couID,
  address1,
  address2,
  city,
  country,
  postalCode,
  province,
  billaddress1,
  setBillAddress1,
  billaddress2,
  setBillAddress2,
  billPostalCode,
  setBillPostalCode,
  email2,
  setEmail2,
  phone2,
  setPhone2,
  SPS,
  setSPS,
  grpDisc,
  setGrpDisc,
  discGId,
  setDiscGId,
  discValue,
  setDiscValue,
  discPercent,
  setDiscPercent,
  discAddValue,
  setDiscAddValue,
  billprovince,
  setBillProvince,
  partPriceList,
  setPartPriceList,
  partPriceCode,
  setPartPriceCode,
  isError,
  setIsError,
}) => {
  const [checkEmail, setCheckEmail] = useState(false)
  // const [filterProvinceList, setFilterProvinceList] = useState([]);
  const [filterProvinceList, setFilterProvinceList] = useState<any[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [accessAdmin, setAccessAdmin] = useState("")
  const [isDrawer, setIsDrawer] = useState(false)
  const [newOption, setNewOption] = useState("")
  const [loading, setLoading] = useState(false)
  const [getPartPriceList, setGetPartPriceList] = useState([])
  const [error, sendRequest] = useApiFetch()

  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null
  const countryList = useSelector((state: RootState) => state.customerSlice.countryList)
  const provinceList = useSelector((state: RootState) => state.customerSlice.province)
  const discountG = useSelector((state: RootState) => state.customerSlice.discount)
  const PartPriceList = useSelector((state: RootState) => state.customerSlice.PartPriceList)
  const CusteditDetForm = useSelector((state: RootState) => state.customerSlice.CusteditDetForm)
  const partPricePayload = useSelector((state: RootState) => state.customerSlice.partPricePayload)
  const partPriceOverrideList = useSelector((state: RootState) => state.customerSlice.partPriceOverrideList)
  const dispatch = useDispatch()

  const [labelTexts, setLabelTexts] = useState<LabelTexts>({
    active: "Active",
    prepay: "Prepay",
    mass: "Mass",
    sps: "SPS",
    nonSps: "Non SPS",
    sameAddress: "Billing same as customer address",
    orderAck: "Order Acknowledgment Required?",
    partnerId: "Partner ID",
    email2: "Email 2",
    phone2: "Phone 2",
    billAddr1: "Bill Addr 1",
    billAddr2: "Bill Addr 2",
    billCity: "City/Town",
    billCountry: "Country",
    billProvince: "Province/State",
    billPostalCode: "Postal/Zip Code",
    groupDiscount: "Group Discount",
    manualPriceList: "Manual Price List",
    manualPrice: "Manual Price",
    discountGroup: "Discount Group",
    addDiscValue: "Add. Disc Value ($)",
    valuePercent: "Value(%)",
  })

  useEffect(() => {
    const filteredProvinces = provinceList.filter((province) => province.COUNTRY_NAME === billCountry)

    setFilterProvinceList(filteredProvinces)
  }, [billCountry])

  const handleOpenDrawer = () => {
    setIsDrawer(true)
  }
  const handleCloseDrawer = (Payload: string) => {
    setIsDrawer(false)
    dispatch(setAccessFlag(Payload))
    dispatch(setNewPartPriceId(Payload))
  }

  const tabs = [
    {
      label: "NC",
      content: <CustNcGrid />,
    },
    {
      label: "Bolton",
      content: <CustBoltonGrid />,
    },
  ]
  const handleActive = (event: { target: { checked: boolean } }) => {
    setActive(event.target.checked)
  }
  const handleCustTypeChange = (event: { target: { value: string } }) => {
    setCustomerType(event.target.value)
  }
  const handleSPS = (event: { target: { value: string } }) => {
    setSPS(event.target.value)
  }
  const handleSameAddress = (e: { target: { checked: boolean } }) => {
    setSameAddress(e.target.checked)
  }
  const handleOdrAck = (e: { target: { checked: boolean } }) => {
    setOdrAck(e.target.checked)
  }
  const handlePartner = (e: { target: { value: string } }) => {
    setPartnerId(e.target.value)
  }
  const handleEmail2 = (e: { target: { value: string } }) => {
    setEmail2(e.target.value)
  }

  const handleBlurEmail = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(email2)) {
      setCheckEmail(true)
      setEmail2(email2)
    } else {
      setCheckEmail(false)
    }
  }
  const handlephone2 = (e: { target: { value: string } }) => {
    setPhone2(
      e.target.value
        .replace(/\D/g, "")
        .replace(/^(\d)/, "($1")
        .replace(/^(\(\d{3})(\d)/, "$1)-$2")
        .replace(/(\d{3})(\d{1,5})/, "$1-$2")
        .replace(/(-\d{4})\d+?$/, "$1")
    )
  }
  const handleBillAdd1 = (e: { target: { value: string } }) => {
    setBillAddress1(e.target.value)
  }
  const handleBillAdd2 = (e: { target: { value: string } }) => {
    setBillAddress2(e.target.value)
  }
  const handeBillCity = (e: { target: { value: string } }) => {
    setBillCity(e.target.value)
  }
  const handeBillCountry = (e: { target: { value: string | number } }) => {
    // setBillCountry(e.target.value);
    const selectedId = +e.target.value
    const selectedOption = countryList.find((option) => option.COU_ID === selectedId)
    setBillCouID(selectedOption.COU_ID)
    setBillCountry(selectedOption?.COUNTRY_NAME)
  }
  const handleBillPostalCode = (e: { target: { value: any } }) => {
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
    setBillPostalCode(formattedCode)
  }
  const handleBillProvince = (e: { target: { value: string } }) => {
    setBillProvince(e.target.value)
  }
  const handleGrpDisc = (event: { target: { value: string } }) => {
    setGrpDisc(event.target.value)
  }

  // const handlePartPriceList = (option: { PARPRICLIST_ID: string; CODE: string }) => {
  //   setPartPriceList(option?.PARPRICLIST_ID)
  //   setPartPriceCode(option?.CODE)
  // }

  const handlePartPriceList = (option: any) => {
    setPartPriceList(option?.PARPRICLIST_ID);
    setPartPriceCode(option?.CODE);
  };


  const handleOnBlur = () => {}
  const handleOnFocus = () => {}

  const handlePartPriceOverride = (data: { Result: any[] | ((prevState: never[]) => never[]) }) => {
    setLoading(false)
    dispatch(setPartPriceOverrideList((data as any)?.Result))
    setGetPartPriceList((data as any)?.Result)
  }
  const payloadPartPriceOverride = {
    data: {
      PARPRICLIST_ID: partPriceList,
    },
    action: "Administration",
    method: "GetPartPriceOverride",
    username: "admin",
    type: "rpc",
    tid: "144",
  }
  const handleViewPartPrice = () => {
    if (partPriceList) {
      sendRequest(Administration.GetPartPriceOverride, "POST", payloadPartPriceOverride, handlePartPriceOverride, token)

      handleOpenDrawer()
      setLoading(true)
    }
  }
  const handleEditPartPrice = () => {
    setIsModalOpen(true)
  }
  const overridePayload = {
    data: {
      ADMIN_PASSWORD: accessAdmin,
    },
    action: "Administration",
    method: "GetAdminAccess",
    username: "admin",
  }
  const handleVerifyCodeResData = (data: { CODE: string; Result: string[] }) => {
    // console.log("checking access admin flag", data?.Result);
    if (data?.CODE === "SUCCESS") {
      dispatch(setAccessFlag(data?.Result[0]))
    }
  }
  const handleAccessAdmin = () => {
    if (accessAdmin == "12123") {
      sendRequest(Administration.GetAdminAccess, "POST", overridePayload, handleVerifyCodeResData, token)
      setIsModalOpen(false)
      setAccessAdmin("")
      handleViewPartPrice()
    }
  }

  const getpartpricelist = (data: { Result: string; CODE: string }) => {
    const payloadPartPriceOverride = {
      data: {
        PARPRICLIST_ID: data?.Result,
      },
      action: "Administration",
      method: "GetPartPriceOverride",
      username: "admin",
      type: "rpc",
      tid: "144",
    }
    setPartPriceList(data?.Result)
    if (data?.CODE === "SUCCESS") {
      sendRequest(Administration.GetPartPriceOverride, "POST", payloadPartPriceOverride, handlePartPriceOverride, token)
    }
  }
  const handleCreateNew = (newOption: string) => {
    setNewOption(newOption.toUpperCase())
    const payloadDetails = {
      data: {
        PARPRICLIST_ID: "",
        CODE: newOption,
        DESCRIPTION: "",
        ACTIVE_FLAG: "Y",
      },
      action: "Administration",
      method: "PostPartPriceList",
      username: "admin",
      type: "rpc",
      tid: "144",
    }

    sendRequest(Administration.PostPartPriceList, "POST", payloadDetails, getpartpricelist, token)
    dispatch(setNewPartPriceId(newOption))
    handleOpenDrawer()
  }

  const handlePostPartPriceOverride = (data: { CODE: string }, payload: any) => {
    if (data?.CODE == "SUCCESS") {
      dispatch(setClearPartPricePayload())
      handleCloseDrawer(payload)
    }
  }
  const handlePostPartPrice = () => {
    const payloadPostPartPriceOverride = {
      data: partPricePayload,
      action: "Administration",
      method: "PostPartPriceOverride",
      username: "admin",
      type: "rpc",
      tid: "144",
    }
    if (partPricePayload.length > 0) {
      sendRequest(
        Administration.PostPartPriceOverride,
        "POST",
        payloadPostPartPriceOverride,
        handlePostPartPriceOverride,
        token
      )
    }
  }
  const formatString = (value: string) => {
    return value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()
  }
  const handleReport = () => {
    // console.log("report clicked");

    const logoImg = new Image()
    logoImg.src = "/media/bg/nc-logo.png"
    const pdf = new jsPDF("p", "pt", "letter")

    const margins = {
      top: 40,
      bottom: 40,
      left: 40,
      right: 40,
    }
    const lineHeight = 20
    const linesPerItem = 5
    const itemHeight = lineHeight * linesPerItem

    logoImg.onload = () => {
      const logoImgWidth = 120
      const logoImgHeight = 100
      const logoImgX = margins.left
      const logoImgY = margins.top

      const canvas = document.createElement("canvas")
      canvas.width = logoImgWidth
      canvas.height = logoImgHeight
      const ctx = canvas.getContext("2d")
      ctx?.drawImage(logoImg, 0, 0, logoImgWidth, logoImgHeight)
      const logoImgData = canvas.toDataURL("image/png")

      pdf.addImage(logoImgData, "PNG", logoImgX, logoImgY, logoImgWidth, logoImgHeight)

      const heading = "\nNatural Calm Canada"
      const subHeading = "\n1455 16th Ave # 5, Richmond Hill\nL4B 4W5, ON\nONTARIO, Canada"
      const headingWidth = pdf.getStringUnitWidth(heading) * pdf.getFontSize()
      const headingX = pdf.internal.pageSize.width - margins.right - headingWidth
      const headingY = margins.top

      pdf.text(heading, headingX, headingY)

      pdf.setFontSize(10)
      pdf.text(subHeading, headingX, headingY + 20)

      pdf.setFontSize(14)
      pdf.setFont("bold")
      const title = `Customer Price List`

      const titleWidth = pdf.getStringUnitWidth(title) * pdf.getFontSize()
      const pageWidth = pdf.internal.pageSize.width
      const titleX = (pageWidth - titleWidth) / 2

      pdf.setFont("helvetica", "bold")

      pdf.text(title, titleX, 160)
      pdf.setFontSize(11)
      const subtitle = `${formatString(partPriceCode)}`
      const subtitleWidth = pdf.getStringUnitWidth(subtitle) * pdf.getFontSize()
      const subtitleX = (pageWidth - subtitleWidth) / 2
      const subtitleY = 180
      pdf.text(subtitle, subtitleX, subtitleY)

      pdf.setFont("helvetica", "normal")

      const tableData = partPriceOverrideList.map((item) => [
        item.SKU,
        item.SKU_DESCRIPTION,
        item.PURCHASE_GROUP === null ? "GROUP B" : item.PURCHASE_GROUP,
        item.MSRP,
        item.LIST_PRICE === null ? "" : item.LIST_PRICE,
      ])

      pdf.autoTable({
        head: [["SKU", "Description", "PG", "MSRP", "List Price"]],
        body: tableData,
        headStyles: {
          fillColor: "#ffffff",
          textColor: "#000000",
          fontStyle: "bold",
        },
        startY: 190,

        columnStyles: {
          1: { cellWidth: 200 },
          4: { cellWidth: 60 },
        },
      })

      const pdfDataUri = pdf.output("datauristring")

      const iframe = document.createElement("iframe")
      iframe.src = pdfDataUri
      iframe.width = "100%"
      iframe.height = "100%"
      iframe.style.position = "fixed"
      iframe.style.zIndex = "2000"
      iframe.style.top = "0"
      iframe.style.left = "0"
      iframe.style.right = "0"
      iframe.style.bottom = "0"

      const closeButton = document.createElement("button")

      closeButton.innerHTML = "x"
      closeButton.style.position = "fixed"
      closeButton.style.zIndex = "2001"
      closeButton.style.top = "100px"
      closeButton.style.right = "80px"
      closeButton.style.fontSize = "30px"
      closeButton.style.fontWeight = "600px"
      closeButton.style.padding = "5px"
      closeButton.style.border = "none"
      closeButton.style.cursor = "pointer"

      closeButton.style.color = "#fff"
      closeButton.addEventListener("click", () => {
        document.body.removeChild(iframe)
        document.body.removeChild(closeButton)
      })

      document.body.appendChild(iframe)
      document.body.appendChild(closeButton)

      iframe.addEventListener("load", () => {
        closeButton.style.display = "block"
      })
    }
  }
  const handleDiscG = (e: { target: { value: string | number } }) => {
    const selectedId = +e.target.value
    const selectedOption = discountG.find((option) => option.DISGRP_ID === selectedId)
    setDiscGId(selectedOption.DISGRP_ID)
    setDiscValue(selectedOption.DISCOUNT_PERCENTAGE)
  }
  const handleDiscAddValue = (e: { target: { value: string } }) => {
    setDiscAddValue(e.target.value)
  }
  const handleBlurDiscAddValue = (e: any) => {
    if (discAddValue) {
      const addValue = parseFloat(discAddValue).toFixed(2)
      setDiscAddValue(addValue)
    }
  }
  const handleDiscPercent = (e: { target: { value: string } }) => {
    setDiscPercent(e.target.value)
  }
  const handleBlurDiscPercent = (e: any) => {
    if (discPercent) {
      const addValue = parseFloat(discPercent).toFixed(2)
      setDiscPercent(addValue)
    }
  }
  return (
    <div className="mx-auto h-full w-full rounded-[6px] border border-customgreen bg-[#E1EFF2] px-20 py-10 tablet:w-full">
      {loading == true && <Loading />}

      <div className="mb-[12px] grid grid-cols-[150px_auto] items-center">
        <div></div>
        <div className="flex flex-wrap items-center justify-between">
          <div className="grid grid-cols-[130px_auto]">
            {/* <label className=" p-[8px] font-[500] text-[14px]" htmlFor="code">
              Active
            </label> */}
            <EditableLabel
              value={labelTexts.active}
              onChange={(newText) => setLabelTexts({ ...labelTexts, active: newText })}
              showAsterisk={false}
            />
            <ToggleSwitch
              id="active"
              checked={active}
              onChange={handleActive}
              fieldname={undefined}
              disabled={undefined}
            />
          </div>
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[150px_auto] items-center">
        <div></div>
        <div className="flex flex-wrap items-center justify-between">
          <div className="grid grid-cols-[130px_auto]">
            {/* <label className=" p-[8px] font-[500] text-[14px]" htmlFor="code">
              Prepay
            </label> */}
            <EditableLabel
              value={labelTexts.prepay}
              onChange={(newText) => setLabelTexts({ ...labelTexts, prepay: newText })}
              showAsterisk={false}
            />
            <RadioButton
              name="customerType"
              value="prepay"
              checked={customerType === "prepay"}
              onChange={handleCustTypeChange}
              disabled={undefined}
            />
          </div>
          <div className="grid grid-cols-[130px_auto] items-center">
            {/* <label
              className="w-[150px] p-[8px] font-[500] text-[14px]"
              htmlFor="code"
            >
              Mass
            </label> */}
            <EditableLabel
              value={labelTexts.mass}
              onChange={(newText) => setLabelTexts({ ...labelTexts, mass: newText })}
              showAsterisk={false}
            />
            <RadioButton
              name="customerType"
              value="mass"
              checked={customerType === "mass"}
              onChange={handleCustTypeChange}
              disabled={undefined}
            />
          </div>
          <div className="grid grid-cols-[130px_auto]"></div>
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[150px_auto] items-center">
        <div></div>
        <div className="flex flex-wrap items-center justify-between">
          <div className="grid grid-cols-[130px_auto]">
            {/* <label className=" p-[8px] font-[500] text-[14px]" htmlFor="code">
              SPS
            </label> */}
            <EditableLabel
              value={labelTexts.sps}
              onChange={(newText) => setLabelTexts({ ...labelTexts, sps: newText })}
              showAsterisk={false}
            />
            <RadioButton name="SPS" value="SPS" checked={SPS === "SPS"} onChange={handleSPS} disabled={undefined} />
          </div>
          <div className="grid grid-cols-[130px_auto] items-center">
            {/* <label
              className="w-[150px] p-[8px] font-[500] text-[14px]"
              htmlFor="code"
            >
              Non SPS
            </label> */}
            <EditableLabel
              value={labelTexts.nonSps}
              onChange={(newText) => setLabelTexts({ ...labelTexts, nonSps: newText })}
              showAsterisk={false}
            />
            <RadioButton
              name="NonSPS"
              value="NonSPS"
              checked={SPS === "NonSPS"}
              onChange={handleSPS}
              disabled={undefined}
            />
          </div>
          <div className="grid grid-cols-[130px_auto]"></div>
        </div>
      </div>
      <div className="mb-[12px] grid grid-cols-[155px_auto] items-center">
        <div></div>
        <div className="flex flex-wrap items-center justify-between">
          <div className="grid grid-cols-[130px_auto]">
            <CheckBox checked={sameAddress} onChange={handleSameAddress} value={undefined} disabled={undefined} />
            {/* <label className=" p-[8px] font-[500] text-[14px]" htmlFor="code">
              Billing same as customer address
            </label> */}
            <EditableLabel
              value={labelTexts.sameAddress}
              onChange={(newText) => setLabelTexts({ ...labelTexts, sameAddress: newText })}
              showAsterisk={false}
            />
          </div>
        </div>
      </div>
      {customerType === "mass" && (
        <div className="mb-[12px] grid grid-cols-[155px_auto] items-center">
          <div></div>
          <div className="flex flex-wrap items-center justify-between">
            <div className="grid grid-cols-[130px_auto]">
              <CheckBox
                onChange={handleOdrAck}
                checked={odrAck}
                disabled={CusteditDetForm.CUS_ID ? true : false}
                value={undefined}
              />
              {/* <label className=" p-[8px] font-[500] text-[14px]" htmlFor="code">
                Order Acknowledgment Required ?
              </label> */}
              <EditableLabel
                value={labelTexts.orderAck}
                onChange={(newText) => setLabelTexts({ ...labelTexts, orderAck: newText })}
                showAsterisk={false}
              />
            </div>
          </div>
        </div>
      )}

      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="Partner ID">
          Partner ID
        </label> */}
        <EditableLabel
          value={labelTexts.partnerId}
          onChange={(newText) => setLabelTexts({ ...labelTexts, partnerId: newText })}
          showAsterisk={false}
        />
        <UseInput
          type="text"
          placeholder="Partner ID"
          value={partnerId}
          onChange={handlePartner as unknown as () => void}
          disabled={SPS === "SPS" ? false : true}
          id={undefined}
          onClick={undefined}
          isRequired={undefined}
          onBlur={undefined}
          name={undefined}
          inputClassName={undefined}
          checked={undefined}
          step={undefined}
        />
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Email 2
        </label> */}
        <EditableLabel
          value={labelTexts.email2}
          onChange={(newText) => setLabelTexts({ ...labelTexts, email2: newText })}
          showAsterisk={false}
        />
        <div className="flex flex-col">
          <UseInput
            type="text"
            value={email2}
            placeholder=" Email 2"
            onChange={handleEmail2 as unknown as () => void as unknown as () => void}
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

          <div className="relative flex items-center gap-2 text-[14px] text-customblack">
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
        {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Phone 2
        </label> */}
        <EditableLabel
          value={labelTexts.phone2}
          onChange={(newText) => setLabelTexts({ ...labelTexts, phone2: newText })}
          showAsterisk={false}
        />
        <UseInput
          type="text"
          placeholder="Phone 2"
          value={phone2}
          onChange={handlephone2 as unknown as () => void}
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
        {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Bill Addr 1 <span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.billAddr1}
          onChange={(newText) => setLabelTexts({ ...labelTexts, billAddr1: newText })}
          showAsterisk={true}
        />
        <UseInput
          type="text"
          placeholder="Bill Address Line 1"
          value={sameAddress ? address1 : billaddress1}
          disabled={sameAddress ? true : false}
          onChange={handleBillAdd1 as unknown as () => void}
          id={undefined}
          onClick={undefined}
          isRequired={undefined}
          onBlur={undefined}
          name={undefined}
          inputClassName={undefined}
          checked={undefined}
          step={undefined}
        />
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Bill Addr 2
        </label> */}
        <EditableLabel
          value={labelTexts.billAddr2}
          onChange={(newText) => setLabelTexts({ ...labelTexts, billAddr2: newText })}
          showAsterisk={false}
        />
        <UseInput
          type="text"
          placeholder="Bill Address Line 2"
          value={sameAddress ? address2 : billaddress2}
          disabled={sameAddress ? true : false}
          onChange={handleBillAdd2 as unknown as () => void}
          id={undefined}
          onClick={undefined}
          isRequired={undefined}
          onBlur={undefined}
          name={undefined}
          inputClassName={undefined}
          checked={undefined}
          step={undefined}
        />
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          City/Town<span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.billCity}
          onChange={(newText) => setLabelTexts({ ...labelTexts, billCity: newText })}
          showAsterisk={true}
        />

        <UseInput
          type="text"
          placeholder="Bill City"
          value={sameAddress ? city : billCity}
          disabled={sameAddress ? true : false}
          onChange={handeBillCity as unknown as () => void}
          id={undefined}
          onClick={undefined}
          isRequired={undefined}
          onBlur={undefined}
          name={undefined}
          inputClassName={undefined}
          checked={undefined}
          step={undefined}
        />
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Country
        </label> */}
        <EditableLabel
          value={labelTexts.billCountry}
          onChange={(newText) => setLabelTexts({ ...labelTexts, billCountry: newText })}
          showAsterisk={false}
        />

        <UseSelect
          options={countryList}
          optionKeyId="COU_ID"
          optionKeyValue="COUNTRY_NAME"
          value={sameAddress ? couID : billCouID}
          disabled={sameAddress ? true : false}
          onChange={handeBillCountry}
          placeholder="Please Select"
          id={undefined}
          onBlur={undefined}
          required={undefined}
        />
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Province/State <span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.billProvince}
          onChange={(newText) => setLabelTexts({ ...labelTexts, billProvince: newText })}
          showAsterisk={true}
        />
        <UseSelect
          options={filterProvinceList}
          optionKeyId="PROSTA_ID"
          optionKeyValue="PROVIENCE_NAME"
          value={sameAddress ? province : billprovince}
          disabled={sameAddress ? true : false}
          onChange={handleBillProvince}
          placeholder="Please Select"
          id={undefined}
          onBlur={undefined}
          required={undefined}
        />
      </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Postal/Zip Code <span className="text-red-600">*</span>
        </label> */}
        <EditableLabel
          value={labelTexts.billPostalCode}
          onChange={(newText) => setLabelTexts({ ...labelTexts, billPostalCode: newText })}
          showAsterisk={true}
        />
        <UseInput
          type="text"
          placeholder="Postal/Zip code (billing)"
          value={sameAddress ? postalCode : billPostalCode}
          disabled={sameAddress ? true : false}
          onChange={handleBillPostalCode as unknown as () => void}
          id={undefined}
          onClick={undefined}
          isRequired={undefined}
          onBlur={undefined}
          name={undefined}
          inputClassName={undefined}
          checked={undefined}
          step={undefined}
        />
      </div>
      {customerType === "mass" && (
        <div className="mb-[12px] grid grid-cols-[170px_auto] items-center">
          <div></div>
          <div className="flex flex-wrap items-center justify-between">
            <div className="grid grid-cols-[150px_auto] items-center">
              {/* <label className=" p-[8px] font-[500] text-[14px]" htmlFor="code">
                Group Discount
              </label> */}
              <EditableLabel
                value={labelTexts.groupDiscount}
                onChange={(newText) => setLabelTexts({ ...labelTexts, groupDiscount: newText })}
                showAsterisk={false}
              />
              <RadioButton
                name="group"
                onChange={handleGrpDisc}
                value="group"
                checked={grpDisc === "group"}
                disabled={undefined}
              />
            </div>

            <div className="grid grid-cols-[150px_auto] items-center">
              {/* <label className=" p-[8px] font-[500] text-[14px]" htmlFor="code">
                Manual Price List
              </label> */}
              <EditableLabel
                value={labelTexts.manualPriceList}
                onChange={(newText) => setLabelTexts({ ...labelTexts, manualPriceList: newText })}
                showAsterisk={false}
              />
              <RadioButton
                name="manual"
                onChange={handleGrpDisc}
                value="manual"
                checked={grpDisc === "manual"}
                disabled={undefined}
              />
            </div>
            <div className="grid grid-cols-[150px_auto] items-center"></div>
          </div>
        </div>
      )}

      {grpDisc === "manual" && (
        <div className="mb-[12px] grid grid-cols-[auto_auto] gap-4">
          <div className="relative grid grid-cols-[170px_auto]">
            {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
              Manual Price
            </label> */}
            <EditableLabel
              value={labelTexts.manualPrice}
              onChange={(newText) => setLabelTexts({ ...labelTexts, manualPrice: newText })}
              showAsterisk={false}
            />
            <Dropdown
              options={PartPriceList}
              optionKey1="CODE"
              optionKey2="CODE"
              showValue={partPriceCode}
              onSelectedOptionChanged={handlePartPriceList}
              placeholder="Please Select"
              inputClassName="focus:outline-none  hover:bg-transparent 
              hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal py-[3px] text-left"
              dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
              customFocusKey="p"
              onClearInputValue={false}
              onHandleFocus={handleOnFocus}
              onDefaultInput={partPriceCode ? partPriceCode : ""}
              onHandleBlur={handleOnBlur}
              onNewOption={handleCreateNew}
              isCreateOption={true}
              isDisabled={false}
              ref={undefined}
              onClearValue={() => {}}
            />
          </div>
          <div className="relative grid grid-cols-[auto_auto_auto]">
            <FaEye className="ml-[40px] text-[25px] text-blue-600" onClick={handleViewPartPrice} />
            <FaPencil className="text-[25px] text-green-600" onClick={handleEditPartPrice} />
            <FaFileExport onClick={handleReport} className="text-[25px] text-yellow-600" />
          </div>
        </div>
      )}
      {grpDisc === "group" && (
        <div className="mb-[12px] grid grid-cols-[auto_auto] gap-4">
          <div className="relative grid grid-cols-[170px_auto]">
            {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
              Discount Group
            </label> */}
            <EditableLabel
              value={labelTexts.discountGroup}
              onChange={(newText) => setLabelTexts({ ...labelTexts, discountGroup: newText })}
              showAsterisk={false}
            />
            <UseSelect
              options={discountG}
              optionKeyId="DISGRP_ID"
              optionKeyValue="NAME"
              value={discGId}
              onChange={handleDiscG}
              placeholder="Please Select"
              id={undefined}
              onBlur={undefined}
              disabled={undefined}
              required={undefined}
            />
          </div>
          <div className="relative grid grid-cols-[70px_auto]">
            <label className="p-[8px] text-[14px] font-[500]" htmlFor="code"></label>
            <UseInput
              type="text"
              value={discValue}
              disabled={true}
              id={undefined}
              onClick={undefined}
              isRequired={undefined}
              onBlur={undefined}
              name={undefined}
              inputClassName={undefined}
              checked={undefined}
              step={undefined}
            />
          </div>
        </div>
      )}

      <div className="mb-[12px] grid grid-cols-[auto_auto] gap-4">
        {grpDisc === "group" && (
          <div className="relative grid grid-cols-[170px_auto]">
            {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
              Add. Disc Value ($)
            </label> */}
            <EditableLabel
              value={labelTexts.addDiscValue}
              onChange={(newText) => setLabelTexts({ ...labelTexts, addDiscValue: newText })}
              showAsterisk={false}
            />
            <UseInput
              type="text"
              value={discAddValue}
              onChange={handleDiscAddValue as unknown as () => void}
              onBlur={handleBlurDiscAddValue}
              id={undefined}
              onClick={undefined}
              disabled={undefined}
              isRequired={undefined}
              name={undefined}
              inputClassName={undefined}
              checked={undefined}
              step={undefined}
            />
          </div>
        )}
        {discAddValue && grpDisc === "group" && (
          <div className="relative grid grid-cols-[70px_auto]">
            {/* <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
              Value(%)
            </label> */}
            <EditableLabel
              value={labelTexts.valuePercent}
              onChange={(newText) => setLabelTexts({ ...labelTexts, valuePercent: newText })}
              showAsterisk={false}
            />
            <UseInput
              type="text"
              value={discPercent}
              onChange={handleDiscPercent as unknown as () => void}
              onBlur={handleBlurDiscPercent}
              id={undefined}
              onClick={undefined}
              disabled={undefined}
              isRequired={undefined}
              name={undefined}
              inputClassName={undefined}
              checked={undefined}
              step={undefined}
            />
          </div>
        )}
      </div>
      {isModalOpen && (
        <InputModal
          onClose={() => setIsModalOpen(false)}
          code={accessAdmin}
          setCode={setAccessAdmin}
          isError={isError}
          action={handleAccessAdmin}
          // isOpen={false}
        />
      )}
      <RightDrawer
        isOpen={isDrawer}
        onClose={handleCloseDrawer as unknown as () => void}
        heading={newOption || partPriceCode}
        tabs={tabs}
        handleApply={handlePostPartPrice}
        handleReport={handleReport}
        children={undefined}
      />
    </div>
  )
}

export default CustomerRight
