import React, { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import useApiFetch from "../../../../customHook/useApiFetch"
import GridTable from "../../pureComponents/GridTable/GridTable"
import Message from "./Message"
import DateandTime from "./DateandTime"
import User from "./User"

interface ActivityLogProps {
  payloadid: number
}

interface TableHead {
  title: string
  slector: string
  customComp?: React.ComponentType<any>
  Wid: number
}

interface CheckedItem {
  rowI: number
  rowData: any
}

interface ActivityLogProps {
  payloadid: number
}

interface TableHead {
  title: string
  slector: string
  customComp?: React.ComponentType<any>
  Wid: number
}

interface CheckedItem {
  rowI: number
  rowData: any
}

interface ApiResponse {
  Result: any[]
  // Add other properties from your API response if needed
}

const ActivityLog: React.FC<ActivityLogProps> = ({ payloadid }) => {
  console.log(payloadid, "check payload")

  const [row, setRow] = useState<any[] | null>([])
  const [colaps, setColaps] = useState<boolean>(false)
  const [error, sendRequest] = useApiFetch()

  const baseUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/GetAuditLog`
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null

  const payloadDetails = {
    data: {
      SOURCEORASEQ: payloadid,
      USE_ID: 2694,
      USER_NAME: "admin",
      RNUM_FROM: "1",
      RNUM_TO: "100000",
    },
    action: "FieldOrderWeb",
    method: "GetAuditLog",
    type: "rpc",
    tid: "144",
  }

  const [head, setHead] = useState<TableHead[]>([
    { title: "", slector: "", Wid: 0 },
    { title: "Date Time", slector: "DATES", customComp: DateandTime, Wid: 150 },
    { title: "Message", slector: "MESSAGE", customComp: Message, Wid: 120 },
    { title: "User", slector: "USERNAME", customComp: User, Wid: 120 },
  ])

  const [checkedAll, setCheckedAll] = useState<boolean>(false)
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([])

  const getProdectDetailResR = (data: any) => {
    if (data) {
      setRow(data?.Result)
    }
  }

  useEffect(() => {
    if (payloadid) {
      sendRequest(baseUrl, "POST", payloadDetails, getProdectDetailResR, token)
    }
  }, [payloadid])

  const colapsfunc = () => {
    setColaps(!colaps)
  }

  const checked = (rowI: number, rowData: any) => {
    return checkedItems.some((item) => item.rowI === rowI && item.rowData === rowData)
  }

  const handleCheckboxChange = (rowI: number, rowData: string, data: any) => {
    if (rowData === "all" && !checkedAll) {
      setCheckedAll(true)
      const data = row?.map((SData: any, i: number) => {
        return { rowI: i, rowData: SData }
      })
      setCheckedItems(data || [])
    } else if (rowData === "all" && checkedAll) {
      setCheckedAll(false)
      setCheckedItems([])
    } else {
      if (checked(rowI, rowData)) {
        setCheckedItems(checkedItems.filter((item) => item.rowI !== rowI || item.rowData !== rowData))
      } else {
        setCheckedItems([...checkedItems, { rowI, rowData }])
      }
    }
  }

  return (
    <div className="mb-2 flex h-full w-full flex-col justify-between gap-4 rounded-t-md bg-white">
      <div>
        <GridTable
          head={head}
          row={row}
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
          setSubHead={undefined}
          GridTitle={undefined}
          GriddFooterAdd={undefined}
          SubGriddFooterAdd={undefined}
          selectedRow={undefined} MoreOpt={undefined} MoreOption={undefined}
        />
      </div>
    </div>
  )
}

export default ActivityLog
