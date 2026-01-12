"use client"
import React, { useState, useEffect } from "react"
import InputTextEut from "../../../../../../../components/misc/pureComponents/textinput/InputTextEut"
import TextArea from "../../../../../../../components/misc/pureComponents/textinput/TextArea"
import TooltipStatus from "../PurchaseTooltipTemp"
import NewPurchaseGrid from "./NewPurchaserGrid"
import NewPurchaseFormHeader from "./header/NewPurchaseFormHeader"
import { useSelector, useDispatch } from "react-redux"
import {
  updatePurchaseNotes,
  updatePurchaseRef,
  colseNewModall,
  onHeadVis,
  setVenderListFormData,
  clearVenderListFormData,
} from "../../redux/Purchase.slice"
import useApiFetch from "../../../../../../../customHook/useApiFetch"
import useKeyPress from "../../../../../../../customHook/useKeyPress"
import Modal from "../../../../../../../components/misc/pureComponents/modal/Modal"

import moment from "moment"
import { IoIosArrowForward, IoIosArrowDown, IoIosArrowUp } from "react-icons/io"
import VenderDetails from "../purchaseForm/VenderDetails"

import PurchaseFormTotalDivT from "../PurchaseFormTotalDivTemp"
import { GoHome } from "react-icons/go"
import NewPurchaseLeftForm from "./header/NewPurchaseLeftForm"
import NewPurchaseRightForm from "./header/NewPurchaseRightForm"
import PurchaseFormEmail from "../purchaseForm/PurchaseFormEmail"
import RightDrawer from "../../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer"
import { RootState } from "../../../../../../../redux/store"
import { ApiResponse } from "../../../../../dashboard/types/ApiResponse"
// import { ApiResponse } from "../../../../../../../types/dashboard/ApiResponse"

interface RpcPayload<T> {
  data: T
  action: string
  method: string
  username: string
  type: "rpc"
  tid: string
}


interface PurchaseOrderData {
  APPROVED_FLAG?: string
  // Add other properties from postPurchaseOrder here
  [key: string]: any
}


interface PurchaseDetail {
  QUANTITY: number
  COST: number
  NET_COST: number
  DESCRIPTION?: string
  LOT_NUMBER?: string | null
  PURORD_ID?: string
}

interface FormData {
  PO_DATE?: string
  SUPPLIER?: string
  PHONE_1?: string
  EMAIL?: string
  NOTES?: string
}

interface PurchaseDetail {
  QUANTITY: number
  COST: number
  NET_COST: number
  DESCRIPTION?: string
  LOT_NUMBER?: string | null
  PURORD_ID?: string
}

interface WareHouseItem {
  WAR_ID: string
  ADDRESS_1?: string
  SALES_PRIORITY?: number | string // From your priority reducer
  // Add other properties that exist in your warehouse items
  [key: string]: any // Keep this if there are other dynamic properties
}

const PurchaseForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>()
  const [inputValue, setInputValue] = useState<string>("")
  const [phone, setPhone] = useState<string>("")
  const [email, setEmail] = useState<string>()
  const [address, setAddress] = useState<string>()
  const [waraddress, setWarAddress] = useState<string>()
  const [notes, setNotes] = useState<string>()
  const [zero, setZero] = useState<boolean>(false)
  let [error, sendRequest] = useApiFetch()
  const [newpayloadDetails, setNewpayloadDetails] = useState<PurchaseDetail[]>()
  // console.log("new pay load data", newpayloadDetails)
  const [formColaps, setFormColaps] = useState<boolean>(true)
  const [currTab, setCurrTab] = useState<string>("supplier")
  const [isHeader, setIsHeader] = useState<boolean>(true)
  const [isDrawer, setIsDrawer] = useState<boolean>(false)
  const [eMessage, setEMessage] = useState<string>("")
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false)
  const [newPayResData, setNewPayResData] = useState<PurchaseDetail[] | null>(null)
  const [lotZero, setLotZero] = useState<boolean>(false)

  const apiUrlPOrder = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrder`
  const apiUrlDetails = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrderDetails`
  const baseUrlESS = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}Inventory/GetEditScreenSessions`
  const dispatch = useDispatch()

  const FormStatus = useSelector((state: RootState) => state.PurchaseSlices.FormStatus)
  const selectedVid = useSelector((state: RootState) => state.PurchaseSlices.selectedVid)
  const postPurchaseOrder = useSelector((state: RootState) => state.PurchaseSlices.NewpostPurchaseOrder)
  //  const data = useSelector((state:RootState) => state.PurchaseSlices.postPurchaseOrder)
  const dataDetails = useSelector((state: RootState) => state.PurchaseSlices.postPurchaseDetail)
  const newPurchaseForm = useSelector((state: RootState) => state.PurchaseSlices.newPurchaseForm)
  const updatedPostData = useSelector((state: RootState) => state.PurchaseSlices.subGridState)

  const VenderList = useSelector((state: RootState) => state.PurchaseSlices.VenderList)
  const WareHouse = useSelector((state: RootState) => state.PurchaseSlices.WareHouse)
  //@ts-ignore
  const user_ID = useSelector((state: RootState) => state.PurchaseSlices.user_ID)
  const PurchaseDetails = useSelector((state: RootState) => state.PurchaseSlices.purchaseOrderDetails)

  const token = localStorage.getItem("tokenSession")
  // let token
  // useEffect(()=>{
  //    token =  typeof  window !== "undefined"
  //   ? localStorage.getItem("tokenSession")
  //   : null;
  // },[])

  // console.log("dataDetails[0]" ,dataDetails);
  const payload: RpcPayload<PurchaseOrderData> = {
    data: postPurchaseOrder,
    action: "InventoryWeb",
    method: "PostPurchaseOrder",
    username: "admin",
    type: "rpc",
    tid: "144",
  }

  const payloadDetails: RpcPayload<PurchaseDetail[] | undefined> = {
    data: newpayloadDetails,
    action: "InventoryWeb",
    method: "PostPurchaseOrderDetails",
    username: "admin",
    type: "rpc",
    tid: "144",
  }

  const updatePayloadDetails: RpcPayload<any> = {
    data: newPayResData,
    action: "InventoryWeb",
    method: "PostPurchaseOrderDetails",
    username: "admin",
    type: "rpc",
    tid: "144",
  }
  // // console.log("postPurchaseOrderr[0] id filter" , postPurchaseOrder[0] , payload.data);

  useEffect(() => {
    const slected = VenderList?.filter((data) => data?.VEN_ID == newPurchaseForm?.data.VEN_ID)
    // setPhone(slected[0]?.PHONE_1);
    // setEmail(slected[0]?.EMAIL);
    // setAddress(slected[0]?.ADDRESS_1);

    if (selectedVid) {
      dispatch(
        setVenderListFormData({
          phone: slected[0]?.PHONE_1,
          email: slected[0]?.EMAIL,
          address: slected[0]?.ADDRESS_1,
        })
      )
    }
  }, [newPurchaseForm])

  useEffect(() => {
    //@ts-ignore
    const WarId = WareHouse?.Result?.filter(
    //@ts-ignore
      (data) => data?.WAR_ID == newPurchaseForm?.data?.WAR_ID
    );
    setWarAddress(WarId[0]?.ADDRESS_1);
  }, [newPurchaseForm]);

  // useEffect(() => {
  //   // const WarId = WareHouse?.Result?.filter((data:WareHouseItem) => data?.WAR_ID == newPurchaseForm?.data?.WAR_ID)
  //   const WarId = WareHouse?.filter((data: WareHouseItem) => data?.WAR_ID == newPurchaseForm?.data?.WAR_ID)
  //   setWarAddress(WarId?.[0]?.ADDRESS_1 || "") // Add optional chaining and fallback
  // }, [newPurchaseForm, WareHouse])

  useEffect(() => {
    const hasZeroCount = dataDetails?.some((item) => parseInt(item.QUANTITY) === 0)
    // const hasZeroLot = dataDetails.some(item => item.LOT_NUMBER === null);

    // setLotZero(hasZeroLot)
    setZero(hasZeroCount)
  }, [dataDetails])

  const date = moment(formData?.PO_DATE).format("MMM Do ")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
    // dispatch(updatePurchaseRef(e.target.value))
  }

  const handleInputChangeNotes = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value)
    // dispatch(updatePurchaseNotes(e.target.value))
    // // console.log("New purchase form handle notes madiha detail")
  }

  const getProdectDetailRes = (data: any) => {
    dispatch(colseNewModall(null))
    // // console.log('check response' , data);
  }

  useEffect(() => {
    if (newpayloadDetails) {
      sendRequest(apiUrlDetails, "POST", payloadDetails, getProdectDetailRes, token)
    }
  }, [newpayloadDetails])

  const getAllTaskPOrder = (data: ApiResponse) => {
    if (data.CODE == "SUCCESS") {
      let updatedArr = dataDetails?.map((item) => {
        return { ...item, PURORD_ID: data.Result }
      })
      setNewpayloadDetails(updatedArr)
    }
  }

  const postIssue = () => {
    if (updatedPostData?.length > 0) {
      setIsDrawer(true)
    } else {
      setEMessage("Row data length must be greater than 0")
      setIsErrorMessage(true)
    }
  }

  // const postReadyForReceaving = () => {     // this function wasn't used, so commented out
  //   if (lotZero == false) {
  //     dispatch(setReadyForRStatus())
  //   } else {
  //     alert("Please select lot")
  //   }
  // }
  const allFieldsFilledDetail = dataDetails.every((item) => {
    return item.QUANTITY > 0 && item.COST > 0 && item?.NET_COST
  })

  const allFieldsFilled = updatedPostData.every((item) => {
    return item.DESCRIPTION !== "" && item.QUANTITY > 0 && item.COST > 0 && item?.NET_COST
  })
  const getOpenSession = {
    action: "Inventory",
    data: {
      SOURCE_TABLE: "PURCHASE_ORDER",
      LOGGED_IN_USER_ID: user_ID,
    },
    method: "GetEditScreenSessions",
    tid: "144",
    type: "rpc",
    username: "admin",
  }
  const getSessionRes = (data: any) => {}
  const postNew = () => {
    if (updatedPostData?.length > 0) {
      sendRequest(baseUrlESS, "POST", getOpenSession, getSessionRes, token)
      if (allFieldsFilled && dataDetails?.length > 0 && allFieldsFilledDetail) {
        if (postPurchaseOrder?.APPROVED_FLAG == "Y") {
          sendRequest(apiUrlPOrder, "POST", newPurchaseForm, getAllTaskPOrder, token)
        }
      } else {
        setEMessage("Product fields Must be filled and order quantity is greater than 0")
        setIsErrorMessage(true)
      }
    } else {
      setEMessage("Row data length must be greater than 0")
      setIsErrorMessage(true)
    }
  }

  const getUpdateProductDetailRes = (data: any) => {}

  useEffect(() => {
    if (newPayResData) {
      sendRequest(apiUrlDetails, "POST", updatePayloadDetails, getUpdateProductDetailRes, token)
    }
  }, [newPayResData])

  const getUpdateData = (data: ApiResponse) => {
    if (data.CODE == "SUCCESS") {
      const updatedArr = dataDetails?.map((item) => {
        return { ...item, PURORD_ID: data.Result }
      })
      setNewPayResData(updatedArr)
    }
  }

  const updatePostNew = () => {
    if (updatedPostData?.length > 0) {
      if (allFieldsFilled && dataDetails?.length > 0 && allFieldsFilledDetail) {
        if (postPurchaseOrder?.APPROVED_FLAG == "Y") {
          sendRequest(apiUrlPOrder, "POST", newPurchaseForm, getUpdateData, token)
        }
      } else {
        setEMessage("Product fields Must be filled and order quantity is greater than 0")
        setIsErrorMessage(true)
      }
    } else {
      setEMessage("Row data length must be greater than 0")
      setIsErrorMessage(true)
    }
  }

  useEffect(() => {
    if (newPurchaseForm) {
      // dispatch(clearVenderListFormData())  // review this code if component misbehave
      dispatch(clearVenderListFormData(null))
    }
  }, [])

  // const onKeyPress = (event) => {
  //   if (event.key == "p") {
  //     postNew();
  //   } else if (event.key == "i") {
  //     postIssue();
  //   }
  // };

  // useKeyPress(["i", "Enter"], onKeyPress);

  const handleCloseDrawer = () => {
    setIsDrawer(false)
  }

  const handleSkipEmailIssuOrder = () => {
    if (updatedPostData?.length > 0) {
      if (zero == false && dataDetails?.length > 0 && allFieldsFilled) {
        if (postPurchaseOrder?.APPROVED_FLAG == "Y") {
          sendRequest(apiUrlPOrder, "POST", payload, getAllTaskPOrder, token)
        }
      } else {
        setEMessage("Product fields Must be filled and order quantity is greater than 0")
        setIsErrorMessage(true)
        setIsDrawer(false)
      }
    } else {
      setEMessage("Row data length must be greater than 0")
      setIsErrorMessage(true)
      setIsDrawer(false)
    }
  }

  // useEffect(() => {
  //   const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
  //     if (event.key === "F4" && FormStatus == "New") {
  //       handleSkipEmailIssuOrder()
  //     }
  //     if (event.key === "F2" && FormStatus == "New") {
  //       postNew()
  //     }
  //   }

  //   document.addEventListener("keydown", handleKeyDown)

  //   return () => {
  //     document.removeEventListener("keydown", handleKeyDown)
  //   }
  // }, [handleSkipEmailIssuOrder, postNew])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Changed to native KeyboardEvent
      if (event.key === "F4" && FormStatus === "New") {
        handleSkipEmailIssuOrder()
      }
      if (event.key === "F2" && FormStatus === "New") {
        postNew()
      }
    }

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [handleSkipEmailIssuOrder, postNew, FormStatus])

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
      <div className="relative flex flex-col rounded-md border tablet:w-[100%] laptop:w-[100%] desktop:w-[100%] lgdesktop:w-[100%]">
        <NewPurchaseFormHeader
          suplier={formData?.SUPPLIER}
          postNewIssue={postIssue}
          postNewOrder={postNew}
          setIsDrawer={setIsDrawer}
          updatePostNew={updatePostNew}
          setEMessage={setEMessage}
          isEMessage={isEMessage}
          eMessage={eMessage}
          setIsErrorMessage={setIsErrorMessage}
          isDrawer={isDrawer}
        />
        <div className="w-full bg-gray-100 py-1"></div>
        <div className="h-[98%] overflow-auto bg-white">
          <div className="">
            <div className="my-4 ml-[58px]">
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
                    <NewPurchaseLeftForm
                      phone={phone}
                      email={email}
                      address={address}
                      waraddress={waraddress}
                      setAddress={setAddress}
                      setEmail={setEmail}
                      setPhone={setPhone}
                      setWarAddress={setAddress}
                    />
                  </div>
                  <div className="w-1/2">
                    <NewPurchaseRightForm />
                  </div>
                </div>
              </div>
            )}
          </div>
          <div className="min-h-[30vh] w-full overflow-x-auto bg-white p-2">
            <NewPurchaseGrid />
          </div>
        </div>

        {/* <Draggable>
<div className='absolute bottom-0 right-0 mb-8 mr-8 '>
  <PurchaseFormTottalDiv/>
</div>
        </Draggable> */}

        {/* <Draggable>
<div className={`absolute bottom-0 left-0 mb-8 ml-8 ${headVis == true ? "block" : "hidden"} `}>
  <VenderDetails/>
</div>
        </Draggable> */}
        {/* <div onClick={()=>dispatch(onHeadVis(true))} className={`absolute bottom-0 left-0 mb-8 text-[14px] text-white px-2 h-[153px] rounded-r-lg  ${headVis != true ? "flex" : "hidden"} items-center bg-[#0073EA] cursor-pointer  text-center`}>
        H <br/> e <br/> a <br/> d <br/> e <br/> r
       </div> */}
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
                // onClick={() => currTabHandler("supplier")}   // pending for review in case the code misbehave
                onClick={() => setCurrTab("supplier")}
              >
                <GoHome className="text-[18px] text-customIcon" />
                Supplier
              </button>
            </div>
            <div className={`${currTab == "shipping" ? "border-b-[2px] border-b-[#0073ea]" : ""} mt-[2px] pb-[3px]`}>
              <button
                className={`line-[24px] relative flex h-[32px] items-center gap-2 rounded-[4px] p-[8px] text-[14px] text-customblack after:absolute after:right-[0px] after:h-[16px] after:border-r-[1px] after:border-solid after:border-[#d0d4e4] after:content-[''] hover:bg-customHover`}
                // onClick={() => currTabHandler("shipping")}     // pending for review in case the code misbehave
                onClick={() => setCurrTab("shipping")}
              >
                Shipping
              </button>
            </div>
          </div>
        </div>

        <InputTextEut
          placeHolder="Supplier"
          isDisabled={true}
          initialValue={formData?.SUPPLIER}
          value={""}
          classes=""
          type="type"
          onChange={handleInputChange}
        />
        <InputTextEut
          placeHolder="Phone #"
          initialValue={formData?.PHONE_1}
          value={phone}
          // onChange={handleInputChangePhone}
          isDisabled={true}
          classes=""
          type="type"
          onChange={handleInputChange}
        />
        <InputTextEut
          placeHolder="Email"
          initialValue={formData?.EMAIL}
          value={email}
          isDisabled={true}
          classes=""
          type="type"
          onChange={handleInputChange}
        />
        {/* <InputTextEut value={address} placeHolder="Address" isDisabled={true} /> */}
        {/* <InputTextEut placeHolder="Ship Via" isDisabled={true} /> */}
        {/* <InputTextEut placeHolder="Shipping Instructions" isDisabled={true} /> */}
        {/* <TextArea label="Comments" initialValue={formData?.NOTES} onChange={handleInputChangeNotes} value={notes} placeHolder='Comments' /> */}
        <TextArea
          label="Comments"
          // initialValue={formData?.NOTES}
          onChange={handleInputChangeNotes}
          value={notes}
          placeHolder="Comments"
        />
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
    </div>
  )
}

export default PurchaseForm
