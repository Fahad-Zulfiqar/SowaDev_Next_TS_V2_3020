"use client"
import React, { useState, useEffect, useMemo } from "react"

import ModalOpen from "../../../../../../../components/misc/pureComponents/GridTable/ModalOpen"

import InputTextEut from "../../../../../../../components/misc/pureComponents/textinput/InputTextEut"
import TextArea from "../../../../../../../components/misc/pureComponents/textinput/TextArea"
import Tooltip from "../../../../../../../components/misc/pureComponents/tooltip/Tooltip"

import { MdEdit } from "react-icons/md"
import { FaRegEye } from "react-icons/fa"
import { HiOutlineDocumentArrowDown } from "react-icons/hi2"
import TooltipStatus from "../PurchaseTooltipTemp"
import PurchaseGrid from "./purchaseGrid/PurchaseGrid"
import PurchaseFormHeader from "./header/PurchaseFormHeader"
import useApiFetch from "../../../../../../../customHook/useApiFetch"
import useKeyPress from "../../../../../../../customHook/useKeyPress"
import { useSelector, useDispatch } from "react-redux"
import Draggable from "react-draggable"
import VenderDetails from "./VenderDetails"
import {
  updatePurchaseNotes,
  closeModallForm,
  subGridset,
  setPurchaseDetails,
  setUpdatePurchaseDetail,
  setUpdatePurchaseOrder,
  setLotList,
  setProductOrederUpdate,
  setIssueStatus,
  setReadyForRStatus,
  setcloseModall,
  setRefresh,
  onHeadVis,
  setPScreenS,
  clearVenderListFormData,
} from "../../redux/Purchase.slice"
// import {setIssueStatus , setReadyForRStatus , setcloseModall , setRefresh} from '../redux/Purchase.slice'
import { IoIosArrowDown, IoIosArrowForward, IoIosArrowUp } from "react-icons/io"
import moment from "moment"
import PurchaseFormTotalDivT from "../PurchaseFormTotalDivTemp"
import PurchaseLeftForm from "./header/PurchaseLeftForm"
import PurchaseRightForm from "./header/PurchaseRightForm"
import { GoHome } from "react-icons/go"
import { ref } from "yup"
import RightDrawer from "../../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer"
import PurchaseFormEmail from "./PurchaseFormEmail"
import Modal from "../../../../../../../components/misc/pureComponents/modal/Modal"
import PdfModal from "../../../../../../../components/misc/pureComponents/modal/PdfModal"
import { RootState } from "../../../../../../../redux/store"
import { ApiResponse } from "../../../../../dashboard/types/ApiResponse"
import { PurchaseFormHeaderProps } from "../../types/PurchaseForm"
import { PurchaseOrderData } from "../../types/NewPurchaseForm"


const PurchaseForm: React.FC<PurchaseFormHeaderProps> = ({ pdfModal, setPdfModal, pdf, setPdf }) => {
  const [formData, setFormData] = useState<PurchaseOrderData | undefined>()
  const [item, setItem] = useState<string>("Working on it")
  const [itemPriority, setItemPriority] = useState<string>("High")
  const [error, sendRequest] = useApiFetch()
  const [inputValue, setInputValue] = useState<string>("")
  const [phone, setPhone] = useState<string>("")
  const [email, setEmail] = useState<string | undefined>()
  const [notes, setNotes] = useState<string | undefined>()
  const [zero, setZero] = useState<boolean>(false)
  const [lotZero, setLotZero] = useState<boolean>(false)
  const [formColaps, setFormColaps] = useState<boolean>(true)
  const [currTab, setCurrTab] = useState<string>("supplier")
  const [isHeader, setIsHeader] = useState<boolean>(true)
  const [isDrawer, setIsDrawer] = useState<boolean>(false)
  const [eMessage, setEMessage] = useState<string>("")
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false)

  const dispatch = useDispatch()
  const arr = useSelector((state: RootState) => state.PurchaseSlices.splitPostPurcahseDetail)
  const updatedPostData = useSelector((state: RootState) => state.PurchaseSlices.subGridState)
  const FormStatus = useSelector((state: RootState) => state.PurchaseSlices.FormStatus)
  const rowId = useSelector((state: RootState) => state.PurchaseSlices.formIndex)
  const checkItemsForR = useSelector((state: RootState) => state.PurchaseSlices.checkItemsForR)
  const data = useSelector((state: RootState) => state.PurchaseSlices.postPurchaseOrder)
  const dataDetails = useSelector((state: RootState) => state.PurchaseSlices.postPurchaseDetail)
  const dataDetail = useSelector((state: RootState) => state.PurchaseSlices.purchaseOrderDetails)
  const zeroVal = useSelector((state: RootState) => state.PurchaseSlices.postIssueZeroState)
  const ReceavingPo = useSelector((state: RootState) => state.PurchaseSlices.ReceavingPO)
  const headVis = useSelector((state: RootState) => state.PurchaseSlices.headVis)

  const payloadLot = {
    data: {
      PURORD_ID: rowId,
    },
    action: "InventoryWeb",
    method: "GetPurchaseLotList",
    type: "rpc",
    tid: "144",
  }

  const payload = {
    data: {
      PURORD_ID: rowId,
    },
    action: "InventoryWeb",
    method: "GetPurchaseOrder",
    type: "rpc",
    tid: "144",
    username: "admin",
  }
  const apiUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/GetPurchaseOrder`
  const apiUrlLot = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/GetPurchaseLotList`
  const apiUrlPOrder = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrder`
  const apiUrlDetails = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrderDetails`
  const apiUrlR = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostRecievingFromPO`
  const apiUrlKillScreenS = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}Inventory/PostKillScreenSessions`
  const apiUrlPEditScreenS = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}Inventory/PostEditScreenSessions`
  const apiUrlGSessionTO = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}Administration/GetSessionTimeout`
  const apiUrlGEditScreenS = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}Inventory/GetEditScreenSessions`
  // dataDetail.USER_ID_PREPARED_BY
  const purord_id = JSON.stringify(rowId)

  const payloadPEdit = {
    data: {
      EDISCRSES_ID: "",
      SOURCE_PK: purord_id,
      SOURCE_TABLE: "PURCHASE_ORDER",
      USE_ID: "2694",
      SOURCE_NO: dataDetail.PO_NUMBER,
    },
    action: "Inventory",
    method: "PostEditScreenSessions",
    username: "admin",
    type: "rpc",
    tid: "144",
  }
  const payloadGEdit = {
    data: {
      LOGGED_IN_USER_ID: "2694",
      SOURCE_PK: purord_id,
      SOURCE_TABLE: "PURCHASE_ORDER",
    },
    action: "Inventory",
    method: "GetEditScreenSessions",
    username: "admin",
    type: "rpc",
    tid: "144",
  }

  // const killSessionId = JSON.stringify(KillId.Result);
  const payloadKillScreenS = {
    data: {
      EDISCRSES_ID: "",
    },
    action: "Inventory",
    method: "PostKillScreenSessions",
    username: "admin",
    type: "rpc",
    tid: "144",
  }

  const postEditScreen = (data: ApiResponse) => {
    if (data.CODE == "SUCCESS") {
      dispatch(setPScreenS(data))
    }
  }
  const getEditScreen = () => {}
  const killAllTask = () => {}
  // const token = localStorage.getItem("tokenSession");

  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null

  // const accessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9zaWQiOiIyNjkzIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvbmFtZSI6ImFkbWluIiwiZXhwIjoxNzA5NDc0ODQwLCJpc3MiOiJwcmVjaXNldGVjLmNhIiwiYXVkIjoicHJlY2lzZXRlYy5jYSJ9._B2objEkiNbmbdcXdHjNtlqCq-RkzcCln65W9cBFQzY"

  function getAllTask(data: ApiResponse) {
    dispatch(subGridset(data.Result.INV_PURCHASE_ORDER_DETAILS_WV))
    dispatch(setPurchaseDetails(data.Result.INV_PURCHASE_ORDERS_WV[0]))
    setFormData(data.Result.INV_PURCHASE_ORDERS_WV[0])
    setInputValue(data.Result.INV_PURCHASE_ORDERS_WV[0]?.REFERENCE_NUMBER)
    setPhone(data.Result.INV_PURCHASE_ORDERS_WV[0]?.PHONE_1)
    setEmail(data.Result.INV_PURCHASE_ORDERS_WV[0]?.EMAIL)
    setNotes(data.Result.INV_PURCHASE_ORDERS_WV[0]?.NOTES)

    const getorderFilter = data.Result.INV_PURCHASE_ORDERS_WV.map((items: any) => {
      const {
        APPROVED_FLAG,
        COMPLETE_FLAG,
        ETA_DATE,
        FNZ_FLAG,
        FNZ_USE_ID,
        NOTES,
        PO_DATE,
        PREPARED_DATE,
        PURORD_ID,
        REFERENCE_NUMBER,
        TERMS_CONDITION,
        USE_ID_APRVD_BY,
        USE_ID_COMPT_BY,
        USE_ID_PREPARED_BY,
        VEN_ID,
        VOID_FLAG,
        VOID_NOTES,
        WAR_ID,
      } = items

      return {
        APPROVED_FLAG,
        COMPLETE_FLAG,
        ETA_DATE,
        FNZ_FLAG,
        FNZ_USE_ID,
        NOTES,
        PO_DATE,
        PREPARED_DATE,
        PURORD_ID,
        REFERENCE_NUMBER,
        TERMS_CONDITION,
        USE_ID_APRVD_BY,
        USE_ID_COMPT_BY,
        USE_ID_PREPARED_BY,
        VEN_ID,
        VOID_FLAG,
        VOID_NOTES,
        WAR_ID,
      }
    })

    const getFilter = data.Result.INV_PURCHASE_ORDER_DETAILS_WV.map((items: any) => {
      const {
        PURORDDET_ID,
        PURORD_ID,
        PAR_ID,
        // UOM_REORDER,
        DESCRIPTION,
        PART_DESCRIPTION,
        CATALOG_NUMBER,
        QUANTITY,
        DELETED_FLAG,
        WORORD_ID,
        COST,
        NET_COST,
        DISCOUNT,
        USE_ID,
        LOT_NUMBER,
        // EXPIRY_DATE,
        QUARANTINE_FLAG,
        READY_FOR_RECEIVING_FLAG,
        INVPARLOT_ID,
        VENDOR_QUANTITY,
        NON_STOCK_ITEM_FLAG,

        // NON_STOCK_ITEM_PURCHASE_ORDER_FLAG
      } = items

      return {
        PURORDDET_ID,
        PURORD_ID,

        PAR_ID,

        // UOM_REORDER,

        DESCRIPTION,
        PART_DESCRIPTION,
        CATALOG_NUMBER,

        QUANTITY,

        DELETED_FLAG,

        WORORD_ID,

        COST,
        NET_COST,
        DISCOUNT,
        USE_ID,

        LOT_NUMBER,

        // EXPIRY_DATE,

        QUARANTINE_FLAG,

        READY_FOR_RECEIVING_FLAG,

        INVPARLOT_ID,

        VENDOR_QUANTITY,

        NON_STOCK_ITEM_FLAG,
      }
    })
    dispatch(setUpdatePurchaseDetail(getFilter))
    dispatch(setUpdatePurchaseOrder(getorderFilter))

    // setErrorMessage(error)
  }

  const getAllLot = (data: ApiResponse) => {
    dispatch(setLotList(data.Result))
  }
  useEffect(() => {
    sendRequest(apiUrl, "POST", payload, getAllTask, token)

    sendRequest(apiUrlLot, "POST", payloadLot, getAllLot, token)
  }, [rowId])
  // // console.log('==== log item ====',item);
  //

  const getSlect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setItem(e.target.value)
  }

  const date = moment(formData?.PO_DATE).format("MMM Do ")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
  }

  const handleInputChangePhone = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhone(e.target.value)
  }

  const handleInputChangeNotes = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value)

    // dispatch(updatePurchaseNotes(e.target.value));
    //  // console.log(" purchase form W tab handle notes madiha detail")
  }

  useEffect(() => {
    const hasZeroCount = dataDetails.some((item) => parseInt(item.QUANTITY) === 0)
    const hasZeroLot = dataDetails.some((item) => item.LOT_NUMBER === null)

    setLotZero(hasZeroLot)
    setZero(hasZeroCount)
    // // console.log('// console if has zero' , hasZeroLot , hasZeroCount , dataDetails);
  }, [])

  const payloadPOrder = {
    data: data[0],
    action: "InventoryWeb",
    method: "PostPurchaseOrder",
    username: "admin",
    type: "rpc",
    tid: "144",
  }

  const [filteredData, setFilteredData] = useState([])

  const payloadDetails = {
    data: dataDetails,
    action: "InventoryWeb",
    method: "PostPurchaseOrderDetails",
    username: "admin",
    type: "rpc",
    tid: "144",
  }

  const payloadRPO = {
    data: ReceavingPo,
    action: "InventoryWeb",
    method: "PostRecievingByPO",
    username: "admin",
    type: "rpc",
    tid: "144",
  }

  // const token = localStorage.getItem('tokenSession')

  const getProdectDetailRes = (data: ApiResponse) => {
    dispatch(setRefresh(true))

    // // console.log('check response' , data);
  }

  const getAllTaskPOrder = (data: ApiResponse) => {
    if (data.CODE == "SUCCESS") {
      sendRequest(apiUrlDetails, "POST", payloadDetails, getProdectDetailRes, token)
      dispatch(setcloseModall(true))
    }
    dispatch(closeModallForm(null))
  }

  const getProdectDetailResPO = (data: ApiResponse) => {
    if (data.CODE == "SUCCESS") {
      dispatch(setRefresh(true))
    }
    // // console.log('check response' , data);
  }

  const getProdectDetailResR = (data: ApiResponse) => {
    // console.log("set reset chulling form ");

    if (data.CODE == "SUCCESS") {
      sendRequest(apiUrlR, "POST", payloadRPO, getProdectDetailResPO, token)
      dispatch(setcloseModall(true))
    }
    // // console.log('check response' , data);
  }

  const getAllTaskR = (data: ApiResponse) => {
    if (data.CODE == "SUCCESS") {
      sendRequest(apiUrlDetails, "POST", payloadDetails, getProdectDetailResR, token)
    }
    dispatch(closeModallForm(null))
    // // console.log('getAllTask' , data.CODE);
    // // console.log('set reset chulling order '  );

    // dispatch(setLotList(data.Result))
  }

  const postIssue = () => {
    if (zero == false) {
      dispatch(setIssueStatus())
    } else {
      alert("Quantity must be greater than 0")
    }
  }

  //   else{
  //     alert("Please select lot");
  //   }
  // }

  useEffect(() => {
    if (data[0]?.APPROVED_FLAG == "Y" && data[0]?.COMPLETE_FLAG == "N") {
      sendRequest(apiUrlPOrder, "POST", payloadPOrder, getAllTaskPOrder, token)
      // sendRequest(
      //     apiUrlKillScreenS,
      //     "POST",
      //     payloadKillScreenS,
      //     killAllTask,
      //     token
      //   );
    }
    // // console.log('check issue status2' , data[0]?.APPROVED_FLAG );
  }, [data])

  useEffect(() => {
    if (data[0]?.APPROVED_FLAG == "Y" && data[0]?.COMPLETE_FLAG == "Y") {
      sendRequest(apiUrlPOrder, "POST", payloadPOrder, getAllTaskR, token)
      // sendRequest(
      //   apiUrlKillScreenS,
      //   "POST",
      //   payloadKillScreenS,
      //   killAllTask,
      //   token
      // );
      // sendRequest(apiUrlDetails, 'POST', payloadDetails, getProdectDetailResR, token)
      // sendRequest(apiUrlR , 'POST', payloadRPO, getProdectDetailResPO, token)
      //  // console.log('check issue status2' , data[0] );
      // dispatch(setcloseModall(true))
      // // console.log('set reset chulling big '  );
    }

    // // console.log('check issue status3' , data[0] );
  }, [data])

  function currTabHandler(tab: string) {
    setCurrTab(tab)
  }

  const handleCloseDrawer = () => {
    setIsDrawer(false)
  }
  const allFieldsFilled = updatedPostData.every((item) => {
    return item.DESCRIPTION !== "" && item.QUANTITY > 0 && item.COST > 0 && item?.NET_COST
  })
  const allFieldsFilledDetail = dataDetails.every((item) => {
    return item.QUANTITY > 0 && item.COST > 0 && item?.NET_COST > 0
  })

  const handleSkipEmailIssuOrder = (val: any) => {
    if (updatedPostData?.length > 0) {
      if (zeroVal == false && allFieldsFilled && allFieldsFilledDetail) {
        dispatch(setIssueStatus())
        dispatch(clearVenderListFormData(null))
      } else {
        setEMessage("Product fields Must be filled.")
        setIsErrorMessage(true)
        setIsDrawer(false)
      }
    } else {
      setEMessage("Row data length must be greater than 0")
      setIsErrorMessage(true)
      setIsDrawer(false)
    }
  }
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "F4" && FormStatus == "Initiated") {
        handleSkipEmailIssuOrder(false)
      }
    }

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [handleSkipEmailIssuOrder])

  const tabs = [
    {
      label: "Email",
      content: (
        <PurchaseFormEmail
          setIsDrawer={setIsDrawer}
          isDrawer={isDrawer}
          handleSkipEmailIssuOrder={handleSkipEmailIssuOrder}
        />
      ),
    },
  ]

  return (
    <div className="mt-[4px] flex h-[98%] gap-2 rounded-lg">
      <div className="relative flex flex-col rounded-md border bg-white tablet:w-[100%] laptop:w-[100%] desktop:w-[100%] lgdesktop:w-[100%]">
        <PurchaseFormHeader
          suplier={formData?.SUPPLIER||""}
          setIsDrawer={setIsDrawer}
          setEMessage={setEMessage}
          setIsErrorMessage={setIsErrorMessage}
          isDrawer={isDrawer}
          setPdf={setPdf}
          pdf={pdf}
          setPdfModal={setPdfModal}
          pdfModal={pdfModal}
        />
        <div className="w-full bg-gray-100 py-1"></div>
        <div className="h-[98%] overflow-x-auto">
          <div>
            <div className="my-4 ml-[50px]">
              <button
                className="poppins flex items-center gap-2 text-[16px] font-medium leading-[27px] text-[#4ade80]"
                onClick={() => setIsHeader(!isHeader)}
              >
                {isHeader ? (
                  <IoIosArrowUp className="text-[15px] font-medium leading-[27px] text-[#4ade80]" />
                ) : (
                  <IoIosArrowDown className="text-[15px] font-medium leading-[27px] text-[#4ade80]" />
                )}
                Header
              </button>
            </div>
            {isHeader && (
              <div className="ml-10">
                <div className="mr-2 flex gap-4 px-4">
                  <div className="w-1/2">
                    <PurchaseLeftForm />
                  </div>
                  <div className="w-1/2">
                    <PurchaseRightForm />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="w-full grow overflow-x-auto bg-white p-2 pl-0">
            {/* <GridTable head={head} row={row} setHead={setHead} /> */}
            <PurchaseGrid />
          </div>
        </div>
      </div>

      <div
        className={`right-0 border pl-[10px] pr-[10px] ${
          formColaps == true
            ? "w-[0px] overflow-hidden"
            : "tablet:w-[20%] laptop:w-[20%] desktop:w-[20%] lgdesktop:w-[20%]"
        } absolute overflow-auto rounded-md bg-white py-2 shadow-md shadow-gray-200 transition-all duration-300`}
      >
        <div>
          <div
            onClick={() => setFormColaps(!formColaps)}
            className="w-fit -translate-x-[0.5rem] cursor-pointer rounded-r-md border bg-white py-2"
          >
            <IoIosArrowForward className="text-[18px]" />
          </div>
        </div>

        <div className={`${formColaps == true ? "hidden" : ""}`}>
          <div className="flex gap-1">
            <div className={`${currTab == "supplier" ? "border-b-[2px] border-b-[#0073ea]" : ""} mt-[2px] pb-[3px]`}>
              <button
                className={`line-[24px] relative flex h-[32px] w-[100px] items-center gap-2 rounded-[4px] p-[8px] text-[14px] text-customblack after:absolute after:right-[0px] after:h-[16px] after:border-r-[1px] after:border-solid after:border-[#d0d4e4] after:content-[''] hover:bg-customHover`}
                onClick={() => currTabHandler("supplier")}
              >
                <GoHome className="text-[18px] text-customIcon" />
                Supplier
              </button>
            </div>
            <div className={`${currTab == "shipping" ? "border-b-[2px] border-b-[#0073ea]" : ""} mt-[2px] pb-[3px]`}>
              <button
                className={`line-[24px] relative flex h-[32px] items-center gap-2 rounded-[4px] p-[8px] text-[14px] text-customblack after:absolute after:right-[0px] after:h-[16px] after:border-r-[1px] after:border-solid after:border-[#d0d4e4] after:content-[''] hover:bg-customHover`}
                onClick={() => currTabHandler("shipping")}
              >
                Shipping
              </button>
            </div>
          </div>
        </div>

        <InputTextEut
          placeHolder="Supplier"
          isDisabled={true}
          initialValue=""
          value=""
          type="text"
          onChange={() => {}}
        />
        <InputTextEut
          placeHolder="Phone #"
          initialValue={formData?.PHONE_1}
          value={phone}
          onChange={handleInputChangePhone}
          isDisabled={true}
          type="text"
        />
        <InputTextEut
          placeHolder="Email"
          initialValue={formData?.EMAIL}
          value={email}
          isDisabled={true}
          onChange={() => {}}
          type="text"
        />
        {/* <InputTextEut placeHolder="Address" isDisabled={true} /> */}
        {/* <InputTextEut placeHolder="Ship Via" isDisabled={true} /> */}
        {/* <InputTextEut placeHolder="Shipping Instructions" isDisabled={true} /> */}
        {/* <TextArea label="Comments" initialValue={formData?.NOTES} onChange={handleInputChangeNotes} value={notes} placeHolder='Comments' />  */}
        <TextArea label="Comments" onChange={handleInputChangeNotes} value={notes} placeHolder="Comments" />
        <div className={`${formColaps == true ? "hidden" : ""}`}>
          <PurchaseFormTotalDivT />
        </div>
      </div>
      <RightDrawer
        isOpen={isDrawer}
        // setIsDrawer={setIsDrawer}
        onClose={handleCloseDrawer}
        heading="Purchase Order"
        tabs={tabs}
      />
      {isEMessage && <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />}
      {pdfModal && <PdfModal setPdf={setPdf} pdf={pdf} setPdfModal={setPdfModal} pdfModal={pdfModal} />}
    </div>
  )
}

export default PurchaseForm
