"use client"
import React, { useState, useEffect } from "react"
import { RxCross1 } from "react-icons/rx"

import useApiFetch from "../../../../../../../customHook/useApiFetch"
import { useSelector, useDispatch } from "react-redux"
import { closeModallForm, setVoidStatus, updatePurchaseNotesV } from "../../redux/Purchase.slice"
import TextArea from "../../../../../../../components/misc/pureComponents/textinput/TextArea"
import { RootState } from "../../../../../../../redux/store"
import { PayloadPO } from "../../types/PayloadPO"
import { ApiResponse } from "../../../../../dashboard/types/ApiResponse"
// import { PayloadPO } from "../../../../../../../types/purchase/PayloadPO"
// import { ApiResponse } from "../../../../../../../types/dashboard/ApiResponse"

interface VoidNotesProps {
  isOpen: boolean
  onClose: () => void
  heading?: string
}

function VoidNotes({ isOpen, onClose, heading }: VoidNotesProps) {
  const dispatch = useDispatch()
  const [notes, setNotes] = useState("")

  const data = useSelector((state: RootState) => state.PurchaseSlices.postPurchaseOrder)
  const apiUrlPOrder = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrder`

  const payloadPOrder: PayloadPO = {
    data: data[0],
    action: "InventoryWeb",
    method: "PostPurchaseOrder",
    username: "admin",
    type: "rpc",
    tid: "144",
  }

  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null

  const [error, sendRequest] = useApiFetch()

  const getAllTaskVorder = (response: ApiResponse, key: any) => {
    if (response.CODE === "SUCCESS" && key === "Void") {
      onClose()
    }
  }

  useEffect(() => {
    if (data[0]?.APPROVED_FLAG === "N" && data[0]?.VOID_FLAG === "Y") {
      sendRequest(apiUrlPOrder, "POST", payloadPOrder, getAllTaskVorder, token, "Void")

      dispatch(closeModallForm(null))
    }
  }, [data[0]?.APPROVED_FLAG, data[0]?.VOID_FLAG])

  if (!isOpen) {
    return null
  }

  // const handleInputChangeNotes = (e) => { /// it was original,... pending to review
  const handleInputChangeNotes = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value)
    dispatch(updatePurchaseNotesV(e.target.value))
  }

  const postVoid = () => {
    // dispatch(setVoidStatus())     // original, pending to review
    dispatch(setVoidStatus(null))
  }

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-gray-50 bg-opacity-50 opacity-100 outline-none backdrop-blur-sm backdrop-filter focus:outline-none">
      <div className="relative mx-auto my-6 h-auto w-[90vw] rounded-lg border border-gray-200">
        <div className="rounded-md bg-white p-4 shadow-lg">
          <div className="flex items-start justify-between border-b-[1px] border-gray-300">
            <h3 className="poppins text-[24px] leading-[30px] text-customblack">{heading}</h3>
            <div className="mb-2 flex items-center justify-between">
              <button
                onClick={postVoid}
                className="mr-2 rounded-[4px] border border-gray-200 bg-customgreen p-2 text-sm text-white hover:bg-btnHoverGreen"
              >
                Continue
              </button>
              <button className="flex-col rounded-md text-gray-600 hover:bg-customGray" onClick={onClose}>
                <RxCross1 className="p-2 text-4xl" />
              </button>
            </div>
          </div>
          <div className="h-[40vh]">
            <TextArea
              label="Comments"
              // initialValue=""
              onChange={handleInputChangeNotes}
              value={notes}
              placeHolder="Comments"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default VoidNotes
