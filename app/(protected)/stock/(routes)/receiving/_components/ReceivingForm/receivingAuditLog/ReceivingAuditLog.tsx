"use client"
import React, { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import useApiFetch from "../../../../../../../../customHook/useApiFetch"
import GridTable from "../../../../../../../../components/misc/pureComponents/GridTable/GridTable"
import RAuditLogDateAndTime from "./RAuditLogDateAndTime"
import RAuditLogMessage from "./RAuditLogMessage"
import RAuditLogUser from "./RAuditLogUser"
import { RootState } from "../../../../../../../../redux/store"
import { ReceivingDetailDataTypes } from "../../types/ReceivingTypes"

interface AuditLogItem {
  DATES: string
  LOG_LEVEL: number
  MESSAGE: string
  PI_OFFSET_CONV_DATES: string | null
  RNUM: number
  SOURCE_ORASEQ: number
  TOTALROW: number
  USERNAME: string
  USER_ID: number
}

interface ResultType {
  Result: AuditLogItem[]
}

interface CheckedItem {
  rowI: number
  rowData: AuditLogItem
}

const ReceivingAuditLog: React.FC = () => {
  const [colaps, setColaps] = useState<boolean>(false)
  const [row, setRow] = useState<ResultType>({ Result: [] })
  const [error, sendRequest] = useApiFetch()
  const dispatch = useDispatch()
  const [checkedAll, setCheckedAll] = useState<boolean>(false)
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([])

  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null

  const detailData = useSelector(
    (state: RootState) => state.receivingSlices.receivingDetails as ReceivingDetailDataTypes
  )

  const baseUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/GetAuditLog`

  const [head, setHead] = useState<any[]>([
    { title: "", slector: "", Wid: 0 },
    {
      title: "Date Time",
      slector: "DATES",
      customComp: RAuditLogDateAndTime,
      Wid: 150,
    },
    {
      title: "Message",
      slector: "MESSAGE",
      Wid: 120,
      customComp: RAuditLogMessage,
    },
    {
      title: "User",
      slector: "USERNAME",
      Wid: 120,
      customComp: RAuditLogUser,
    },
  ])

  const payloadDetails = {
    data: {
      SOURCEORASEQ: detailData?.INVREC_ID,
      USE_ID: "2694",
      USER_NAME: "admin",
      RNUM_FROM: "1",
      RNUM_TO: "100000",
    },
    action: "FieldOrderWeb",
    method: "GetAuditLog",
    type: "rpc",
    tid: "144",
  }

  const getProdectDetailResR = (data: ResultType) => {
    if (data) {
      setRow(data)
    }
  }

  useEffect(() => {
    if (detailData) {
      sendRequest(baseUrl, "POST", payloadDetails, getProdectDetailResR, token)
    }
  }, [detailData])

  const colapsfunc = () => {
    setColaps((prev) => !prev)
  }

  const checked = (rowI: number, rowData: AuditLogItem): boolean => {
    return checkedItems.some((item) => item.rowI === rowI && item.rowData === rowData)
  }

  const handleCheckboxChange = (rowI: number, rowData: AuditLogItem | "all", data?: AuditLogItem[]) => {
    if (rowData === "all") {
      if (!checkedAll) {
        setCheckedAll(true)
        const newCheckedItems = row?.Result?.map((SData, i) => ({ rowI: i, rowData: SData })) || []
        setCheckedItems(newCheckedItems)
      } else {
        setCheckedAll(false)
        setCheckedItems([])
      }
    } else {
      if (checked(rowI, rowData)) {
        setCheckedItems(checkedItems.filter((item) => item.rowI !== rowI || item.rowData !== rowData))
      } else {
        setCheckedItems([...checkedItems, { rowI, rowData }])
      }
    }
  }

  return (
    <div className="mb-2 flex w-full flex-col justify-between gap-4 rounded-t-md bg-white">
      <div>
        <GridTable
          head={head}
          row={row?.Result}
          setHead={setHead}
          GridColor="#4ade80"
          GridColaps={false}
          colaps={colaps}
          setColaps={setColaps}
          colapsfunc={colapsfunc}
          addButton={false}
          isChecked={checked}
          checkBoxShow={false}
          moreOptShow={false}
          handleCheckboxChange={handleCheckboxChange}
          setSubHead=""
          GridTitle=""
          // GridColaps={false}
          SubGriddFooterAdd=""
          MoreOption={false}
          GriddFooterAdd={undefined}
          countName=""
          selectedRow={undefined}
          MoreOpt={undefined}
        />
      </div>
    </div>
  )
}

export default ReceivingAuditLog
