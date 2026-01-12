"use client"

import React, { useState, useEffect } from "react"

import { GrExpand } from "react-icons/gr"

import { openForm } from "../../redux/Purchase.slice"
import { useSelector, useDispatch } from "react-redux"
import useApiFetch from "../../../../../../../customHook/useApiFetch"
import { RootState } from "../../../../../../../redux/store"
// import { ApiResponse } from "../../../../../../../types/dashboard/ApiResponse"

interface OpenDrawerProps {
  index: { PURORD_ID: number } // Change from string | number
}

interface SessionApiResponse {
  Result?: Array<{ SOURCE_NO: string }> // Optional Result
  success?: boolean
  message?: string
  // Include other possible API response fields
}

const OpenDrawer: React.FC<OpenDrawerProps> = ({ index }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const PurchaseDetails = useSelector((state: RootState) => state.PurchaseSlices.purchaseOrderDetails)
  // const user_ID = useSelector((state:RootState) => state.PurchaseSlices.user_ID)  //pending for review
  const user_ID = useSelector((state: RootState) => state.PurchaseSlices.purchaseOrderDetails.user_ID)
  let [error, sendRequest] = useApiFetch()
  const [killSId, setKillSId] = useState()

  const postKillScreenSessions = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}Inventory/PostKillScreenSessions`
  const baseUrlESS = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}Inventory/GetEditScreenSessions`
  const postEditScreenSessions = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}Inventory/PostEditScreenSessions`
  const UrlSTimeOut = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}Administration/GetSessionTimeout`

  const token = localStorage.getItem("tokenSession")

  interface GetOpenSession {
    action: "Inventory"
    data: {
      SOURCE_PK: string | undefined
      SOURCE_TABLE: "PURCHASE_ORDER"
      LOGGED_IN_USER_ID: string | number
    }
    method: "GetEditScreenSessions"
    tid: string
    type: "rpc"
    username: string
  }

  interface SessionPayload {
    action: "Inventory"
    data: {
      EDISCRSES_ID: string
      SOURCE_NO: string
      SOURCE_PK: string | undefined
      SOURCE_TABLE: "PURCHASE_ORDER"
      USE_ID: string | number
    }
    method: "PostEditScreenSessions"
    tid: string
    type: "rpc"
    username: string
  }

  const getOpenSession: GetOpenSession = {
    action: "Inventory",
    data: {
      SOURCE_PK: PurchaseDetails.PURORD_ID?.toString(),
      SOURCE_TABLE: "PURCHASE_ORDER",
      LOGGED_IN_USER_ID: user_ID,
    },
    method: "GetEditScreenSessions",
    tid: "144",
    type: "rpc",
    username: "admin",
  }

  const sessionPayload: SessionPayload = {
    action: "Inventory",
    data: {
      EDISCRSES_ID: "",
      SOURCE_NO: PurchaseDetails.PO_NUMBER,
      SOURCE_PK: PurchaseDetails.PURORD_ID?.toString(),
      SOURCE_TABLE: "PURCHASE_ORDER",
      USE_ID: user_ID,
    },
    method: "PostEditScreenSessions",
    tid: "144",
    type: "rpc",
    username: "admin",
  }

  const killSessionRes = (data: SessionApiResponse) => {
    if (data) {
      console.log("kill ssession")
    }
  }
  const postSessionRes = (data: SessionApiResponse) => {
    const killSessionPayload = {
      action: "Inventory",
      data: { EDISCRSES_ID: data?.Result },
      method: "PostKillScreenSessions",
      tid: "144",
      type: "rpc",
      username: "admin",
    }
    if (data) {
      sendRequest(postKillScreenSessions, "POST", killSessionPayload, killSessionRes, token)
    }
  }

  const getSessionRes = (data: SessionApiResponse) => {
    // if (data) {          // commnented block is pending for review
    //   sendRequest(postEditScreenSessions, "POST", sessionPayload, postSessionRes, token)
    // } else {
    //   alert(`Order # ${data.Result[0].SOURCE_NO}, session in use by admin.`)
    // }

    if (data.Result && data.Result.length > 0) {
      sendRequest(postEditScreenSessions, "POST", sessionPayload, postSessionRes, token)
    } else {
      const sourceNo = data.Result?.[0]?.SOURCE_NO || "unknown"
      alert(`Order # ${sourceNo}, session in use by admin.`)
    }
  }

  // useEffect(() => {

  // }, [PurchaseDetails.PURORD_ID])

  const dispatch = useDispatch()
  // // console.log('modall index' , index);
  const handleOpenModal = () => {
    dispatch(openForm(index)) // pedning for review
    setIsModalOpen(true)
    sendRequest(baseUrlESS, "POST", getOpenSession, getSessionRes, token)
  }

  return (
    <div className="ml-2">
      <div onClick={handleOpenModal} className="mr-2 hidden cursor-pointer items-center group-hover:flex">
        <GrExpand className="mr-2" />
        Open
      </div>
    </div>
  )
}

export default OpenDrawer
