"use client"
import React, { useEffect, useState } from "react"
import GridTable from "../../../../../../../components/misc/pureComponents/GridTable/GridTable"
import AuditLogDateAndTime from "./purchaseGrid/AuditLogDate&Time"
import AuditLogMessage from "./purchaseGrid/AuditLogMessage"
import AuditLogUser from "./purchaseGrid/AuditLogUser"
import { useDispatch, useSelector } from "react-redux"
import useApiFetch from "../../../../../../../customHook/useApiFetch"
import { setRefresh } from "../../redux/Purchase.slice"
import { RootState } from "../../../../../../../redux/store"
import { ApiResponse } from "../../../../../dashboard/types/ApiResponse"
import { CheckedItem } from "../../types/NewPurchaseForm"

interface HeadItem {
  title: string
  slector: string
  Wid: number
  customComp?: React.ComponentType<any>
}

interface RowItem {
  [key: string]: any
}


interface PayloadDetails {
  data: {
    SOURCEORASEQ: string | number
    USE_ID: string | number
    USER_NAME: string
    RNUM_FROM: string
    RNUM_TO: string
  }
  action: string
  method: string
  type: string
  tid: string
}

const PurchaseAuditLog = () => {
  const [colaps, setColaps] = useState<boolean>(false)
  const [row, setRow] = useState<ApiResponse>()
  const [error, sendRequest] = useApiFetch()
  const dispatch = useDispatch()
  const detailData = useSelector((state: RootState) => state.PurchaseSlices.purchaseOrderDetails)
  const [head, setHead] = useState<HeadItem[]>([
    { title: "", slector: "", Wid: 0 },

    {
      title: "Date Time",
      slector: "DATES",
      customComp: AuditLogDateAndTime,
      Wid: 150,
    },

    {
      title: "Message",
      slector: "MESSAGE",
      Wid: 120,
      customComp: AuditLogMessage,
    },

    {
      title: "User",
      slector: "USERNAME",
      Wid: 120,
      customComp: AuditLogUser,
    },
  ])
  const [checkedAll, setCheckedAll] = useState<boolean>(false)
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([])

  const baseUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/GetAuditLog`
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null

  const payloadDetails: PayloadDetails = {
    data: {
      SOURCEORASEQ: detailData?.PURORD_ID,
      USE_ID: detailData?.USER_ID_PREPARED_BY,
      USER_NAME: detailData?.PREPARED_BY,
      RNUM_FROM: "1",
      RNUM_TO: "100000",
    },
    action: "FieldOrderWeb",
    method: "GetAuditLog",
    type: "rpc",
    tid: "144",
  }

  const getProdectDetailResR = (data: ApiResponse) => {
    if (data) {
      setRow(data)
      dispatch(setRefresh(true))
    }
  }

  useEffect(() => {
    if (detailData) {
      sendRequest(baseUrl, "POST", payloadDetails, getProdectDetailResR, token)
    }
  }, [detailData])

  const colapsfunc = () => {
    if (colaps) {
      setColaps(false)
    } else {
      setColaps(!colaps)
    }
  }
  const checked = (rowI: number, rowData: RowItem): boolean => {
    return checkedItems.some((item) => item.rowI === rowI && item.rowData === rowData)
  }

  // const handleCheckboxChange = (rowI, rowData, data="") => {
  //   if (rowData == "all" && checkedAll == false) {
  //     setCheckedAll(true);
  //     const data = arr?.Result?.map((SData, i) => {
  //       let obj = {};
  //       obj = { rowI: i, rowData: SData };
  //       //console.log("obj", obj);

  //       return obj;
  //     });

  //     setCheckedItems(arr);
  //   } else if (rowData == "all" && checkedAll == true) {
  //     setCheckedAll(false);
  //     setCheckedItems([]);
  //   } else {
  //     if (checked(rowI, rowData)) {
  //       // Remove the item if it's already checked
  //       setCheckedItems(
  //         checkedItems.filter(
  //           (item) => item.rowI !== rowI && item.rowData !== rowData
  //         )
  //       );
  //     } else {
  //       // Add the item if it's not checked
  //       setCheckedItems([...checkedItems, { rowI, rowData }]);
  //     }
  //   }
  // };

  const handleCheckboxChange = (rowI: number, rowData: RowItem | "all", data?: RowItem[]) => {
    if (rowData === "all" && !checkedAll) {
      setCheckedAll(true)
      const newCheckedItems: CheckedItem[] =
        data?.map((SData, i) => ({
          rowI: i,
          rowData: SData,
        })) || []
      setCheckedItems(newCheckedItems)
    } else if (rowData === "all" && checkedAll) {
      setCheckedAll(false)
      setCheckedItems([])
    } else {
      if (checked(rowI, rowData as RowItem)) {
        // Remove the item if it's already checked
        setCheckedItems(checkedItems.filter((item) => item.rowI !== rowI && item.rowData !== rowData))
      } else {
        // Add the item if it's not checked
        setCheckedItems([...checkedItems, { rowI, rowData: rowData as RowItem }])

        return (
          <>
            <div className="mb-2 flex w-full flex-col justify-between gap-4 rounded-t-md bg-white">
              <div className="">
                {/* <PurchaseGrid/> */}

                <GridTable
                  head={head}
                  row={row?.Result}
                  setHead={setHead}
                  // onCloseMode={onCloseMode}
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
                  selectedRow
                  MoreOpt
                  countName=''
                  GriddFooterAdd
                  setEdite={()=>{}}
                   hActive
                    setHActive={()=>{}}
                    SubGriddFooterAdd=""
            MoreOption={() => {}}
            setSubHead={()=>{}} GridTitle={()=>{}}
                />
              </div>
            </div>
          </>
        )
      }
    }
  }
}

export default PurchaseAuditLog
