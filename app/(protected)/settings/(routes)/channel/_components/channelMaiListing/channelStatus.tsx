import React, { useEffect, useRef, useState } from "react"

import { useDispatch } from "react-redux"
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant"
// import useApiFetch from "../../../../../../../../customHook/useApiFetch";
import useApiFetch from "../../../../../../../customHook/useApiFetch"

import { setRefreshing } from "../../_redux/channelSlice"
import { ApiResponse } from "../../../../../../../types/dashboard/ApiResponse"

interface RowData {
  CODE: string
  CHANNEL_ID: string
  CUS_ID: string | null
  CURRENCY: string
  CURRENCY_SHORT_NAME: string
  NAME: string
  DESCRIPTION: string
  TYPE: string
  UOD_ID: string
  UOV_ID: string
  UOW_ID: string
  USE_ID: string
  DEFAULT_FLAG: string
  ACTIVE_FLAG: "Y" | "N"
}

interface ChannelStatusProps {
  rowData: RowData
  data?: any // You might want to define a proper type for this if it's used
}

const channelStatus: React.FC<ChannelStatusProps> = ({ rowData, data }) => {
  const [isTooltipVisible, setTooltipVisible] = useState(false)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const [error, sendRequest] = useApiFetch()

  const Token = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (tooltipRef.current && !tooltipRef.current.contains(event.target as Node)) {
        setTooltipVisible(false)
      }
    }

    if (isTooltipVisible) {
      document.addEventListener("click", handleClickOutside)
    } else {
      document.removeEventListener("click", handleClickOutside)
    }

    return () => {
      document.removeEventListener("click", handleClickOutside)
    }
  }, [isTooltipVisible])
  const dispatch = useDispatch()
  const onSubmit = () => {
    setTooltipVisible(!isTooltipVisible)
  }
  const handlePostPartCat = (data: ApiResponse) => {
    if (data?.CODE == "SUCCESS") {
      dispatch(setRefreshing(true))
      setTooltipVisible(false)
    }
  }
  const handleActive = () => {
    const payloadA = {
      data: {
        CODE: rowData.CODE,
        CHANNEL_ID: rowData.CHANNEL_ID,
        CUS_ID: rowData.CUS_ID || null,
        CURRENCY: rowData.CURRENCY,
        CURRENCY_SHORT_NAME: rowData.CURRENCY_SHORT_NAME,
        NAME: rowData.NAME,
        DESCRIPTION: rowData.DESCRIPTION,
        TYPE: rowData.TYPE,
        UOD_ID: rowData.UOD_ID,
        UOV_ID: rowData.UOV_ID,
        UOW_ID: rowData.UOW_ID,
        USE_ID: rowData.USE_ID,
        DEFAULT_FLAG: rowData.DEFAULT_FLAG,
        ACTIVE_FLAG: "Y",
      },
      action: "Administration",
      method: "PostHarmonizedTarrifCode",
      username: "admin",
      type: "rpc",
      tid: "144",
    }

    sendRequest(Administration.PostChannel, "POST", payloadA, handlePostPartCat, Token)
  }
  const handleInActive = () => {
    const payloadIn = {
      data: {
        CODE: rowData.CODE,
        CHANNEL_ID: rowData.CHANNEL_ID,
        CUS_ID: rowData.CUS_ID || null,
        CURRENCY: rowData.CURRENCY,
        CURRENCY_SHORT_NAME: rowData.CURRENCY_SHORT_NAME,
        NAME: rowData.NAME,
        DESCRIPTION: rowData.DESCRIPTION,
        TYPE: rowData.TYPE,
        UOD_ID: rowData.UOD_ID,
        UOV_ID: rowData.UOV_ID,
        UOW_ID: rowData.UOW_ID,
        USE_ID: rowData.USE_ID,
        DEFAULT_FLAG: rowData.DEFAULT_FLAG,
        ACTIVE_FLAG: "N",
      },
      action: "Administration",
      method: "PostHarmonizedTarrifCode",
      username: "admin",
      type: "rpc",
      tid: "144",
    }
    sendRequest(Administration.PostChannel, "POST", payloadIn, handlePostPartCat, Token)
  }

  return (
    <div className="relative size-full">
      <button
        onClick={() => onSubmit()}
        className={`flex h-full w-full cursor-pointer items-center justify-center ${
          rowData.ACTIVE_FLAG == "Y" ? "bg-green-500" : "bg-red-500"
        } `}
      >
        <p className="line-clamp-1 text-[14px] leading-normal text-white">
          {rowData.ACTIVE_FLAG == "Y" ? "Active" : "InActive"}
        </p>
      </button>
      {isTooltipVisible && (
        <div className="absolute z-[112] w-full rounded bg-white p-1 text-sm text-white shadow-lg" ref={tooltipRef}>
          {rowData.ACTIVE_FLAG == "Y" && (
            <>
              <div onClick={() => handleActive()} className={`cursor-pointer bg-green-500`}>
                <p className="m-1 w-full p-1">Active</p>
              </div>
              <div onClick={() => handleInActive()} className={`cursor-pointer bg-red-500`}>
                <p className="m-1 w-full p-1">InActive</p>
              </div>
            </>
          )}
          {rowData.ACTIVE_FLAG == "N" && (
            <>
              <div onClick={() => handleActive()} className={`cursor-pointer bg-green-500`}>
                <p className="m-1 w-full p-1">Active</p>
              </div>
              <div onClick={() => handleInActive()} className={`cursor-pointer bg-red-500`}>
                <p className="m-1 w-full p-1">InActive</p>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
  // console.log("customer status", rowData);

  // const getBackgroundColor = (status) => {
  //   switch (status) {
  //     case "Y":
  //       return "bg-[#4ade80]";
  //     case "N":
  //       return "bg-[#FF0000]";
  //     default:
  //       return "";
  //   }
  // };

  // return (
  //   <div className="w-full">
  //     <div
  //       className={`${getBackgroundColor(
  //         rowData?.ACTIVE_FLAG
  //       )} h-full w-full text-white flex items-center justify-center text-center`}
  //     >
  //       <p className="py-1 text-[14px] text-white">
  //         {rowData?.ACTIVE_FLAG == "Y" ? "Active" : "Inactive"}
  //       </p>
  //     </div>
  //   </div>
  // );
}

export default channelStatus
