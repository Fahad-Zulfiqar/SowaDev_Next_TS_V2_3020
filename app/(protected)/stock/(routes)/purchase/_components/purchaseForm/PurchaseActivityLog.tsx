import React, { useState, useEffect } from "react"
import GridTable from "../../../../../../../components/misc/pureComponents/GridTable/GridTable"
import useApiFetch from "../../../../../../../customHook/useApiFetch"
import { ApiResponse } from "../../../../../dashboard/types/ApiResponse"
import { CheckedItem } from "../../types/NewPurchaseForm"
// import { ApiResponse } from "../../../../../../../types/dashboard/ApiResponse"

interface LogData {
  DateTime: string
  Message: string
  User: string
}

const PurchaseActivityLog: React.FC = () => {
  const [data, setData] = useState<ApiResponse | null>(null)
  const [errorM, setErrorM] = useState<string | null>(null)

  const [error, sendRequest] = useApiFetch()
  const [colaps, setColaps] = useState<boolean>(false)
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([])
  const [checkedAll, setCheckedAll] = useState<boolean>(false)

  const apiUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/GetAuditLog`
  const accessToken = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null

  function getAllTask(data: any) {
    setData(data)
    // console.log("this is data in inner grid", data.Result.Table1);
    setErrorM(error)
  }

  //   useEffect(() => {
  //     sendRequest(apiUrl, "POST", payload, getAllTask, accessToken);
  //   }, []);
  // console.log("data", data);

  const colapsfuncComp = () => {}
  const selectedRow = (index: number, data: any) => {
    // console.log('check slected row Data and index' , index , data);
  }

  const handleCheckboxChange = (rowI: number, rowData: LogData | "all") => {
    if (rowData == "all" && checkedAll == false) {
      setCheckedAll(true)
      const arr = data?.Result?.map((SData: LogData, i: number) => {
        let obj = {}
        obj = { rowI: i, rowData: SData }

        return obj
      })

      setCheckedItems(arr)
    } else if (rowData == "all" && checkedAll == true) {
      setCheckedAll(false)
      setCheckedItems([])
    } else {
      if (checked(rowI, rowData as LogData)) {
        // Remove the item if it's already checked
        setCheckedItems(checkedItems.filter((item) => item.rowI !== rowI && item.rowData !== rowData))
      } else {
        // Add the item if it's not checked
        setCheckedItems([...checkedItems, { rowI, rowData: rowData as LogData }])
      }
    }
  }

  const checked = (rowI: number, rowData: LogData) => {
    return checkedItems.some((item) => item.rowI === rowI && item.rowData === rowData)
  }
  const [head, sethead] = useState([
    { title: "", slector: "", Wid: 220 },
    { title: "Date Time", slector: "DateTime", Wid: 220 },
    { title: "Message", slector: "Message", Wid: 450 },
    { title: "User", slector: "User", Wid: 250 },
  ])

  const [row, setRow] = useState([
    {
      DateTime: "04/18/2024",
      Message: "Purchase Order has been created ",
      User: "admin",
    },
    {
      DateTime: "04/18/2024",
      Message: "Purchase Order has been created",
      User: "admin",
    },
  ])
  return (
    <div className="h-full bg-white">
      <GridTable
        head={head}
        row={row}
        setHead={sethead}
        GridTitle="Activity"
        GridColor="green-400"
        colaps={colaps}
        setColaps={setColaps}
        colapsfunc={colapsfuncComp}
        addButton={false}
        isChecked={checked}
        handleCheckboxChange={handleCheckboxChange}
        selectedRow={selectedRow}
        MoreOpt=""
        countName=""
        GriddFooterAdd=""
        setEdite={()=>{}}
        hActive
        setHActive={()=>{}}
        //  hActive={false}
            // setHActive={() => {}}
            // setEdite={() => {}}
            setSubHead=""
            // GridTitle=""
            SubGriddFooterAdd=""
            MoreOption={() => {}}
            GridColaps={()=>{}}
      />
    </div>
  )
}

export default PurchaseActivityLog
