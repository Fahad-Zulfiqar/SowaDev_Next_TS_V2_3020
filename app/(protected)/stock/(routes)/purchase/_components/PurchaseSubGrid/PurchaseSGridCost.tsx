"use client"
import React, { useState, useEffect, useRef } from "react"
// import { updatePurchaseCost , onNextFocus } from "../../../redux/Purchase.slice";
import {
  updatePurchaseCost,
  onNextFocus,
  updateSubGridCost,
  readySubGridPayLoad,
  setRefresh,
} from "../../redux/Purchase.slice"
import { useSelector, useDispatch } from "react-redux"
import useApiFetch from "../../../../../../../customHook/useApiFetch"
import { RootState } from "../../../../../../../redux/store"
import { ApiResponse } from "../../../../../dashboard/types/ApiResponse"
import { PurchaseGridProps, PurchaseSubData, RowData } from "../../types/PurchaseSubGrid"

const PurchaseSGridCost = ({ data, index, rowData, id, obj }: PurchaseGridProps) => {
  const [changeValue, setChangeValue] = useState<string>("0")
  const focRef = useRef<HTMLInputElement>(null)
  const [isSend, setIsSend] = useState<boolean>(false)
  const payload = useSelector((state: RootState) => state.PurchaseSlices.subPayload)
  const apiUrlPOrder = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrder`
  const apiUrlDetails = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrderDetails`

  const purchseSubGridActF = useSelector((state: RootState) => state.PurchaseSlices.purchseSubGridActF)
  const purchseSubData = useSelector((state: RootState) => state.PurchaseSlices.subData)
  const purchsesubPayload = useSelector((state: RootState) => state.PurchaseSlices.subPayload)

  useEffect(() => {
    if (purchseSubGridActF.index == index && purchseSubGridActF.field == "cost") {
      focRef.current?.focus()
    }
  }, [purchseSubGridActF])

  const dispatch = useDispatch()
  function formatNumber(number: string): string {
    return parseFloat(number as string).toFixed(2)
  }

  const result = formatNumber(data)

  useEffect(() => {
    if (data == null) {
      setChangeValue("0")
    } else {
      setChangeValue(result)
    }
  }, [result])

  let [error, sendRequest] = useApiFetch()
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null

  const getProdectDetailRes = (data: ApiResponse) => {
    setIsSend(false)
    // if (data.CODE == "SUCCESS") {
    //   // dispatch(addNewRowSubData(false));
    //   dispatch(setRefresh(true));
    // }
  }
  const getAllTaskPOrder = (data: ApiResponse) => {
    if (data.CODE == "SUCCESS") {
      sendRequest(apiUrlDetails, "POST", payload.detailPayload, getProdectDetailRes, token)
    }
  }

  useEffect(() => {
    if (isSend == true) {
      sendRequest(apiUrlPOrder, "POST", payload.formPayload, getAllTaskPOrder, token)
    }
  }, [isSend])

  const setChange = (e: React.ChangeEvent<HTMLInputElement>, id?: string, rowData?: RowData) => {
    const updatedData = purchseSubData.map((data: PurchaseSubData) => {
      if (data.id == id) {
        return {
          ...data,
          product: data.product.map((Pdata) => {
            if (Pdata.PURORDDET_ID === rowData?.rowData.PURORDDET_ID) {
              return { ...Pdata, COST: parseFloat(e.target.value) }
            }
            return Pdata
          }),
        }
      }
      return data
    })

    setChangeValue(e.target.value)
    const dataC = {
      cost: e.target.value,
      PurId: obj.id,
      porID: rowData?.rowData.PURORDDET_ID,
    }
    // dispatch(updateSubGridCost(dataC));
    dispatch(updateSubGridCost(updatedData))
  }

  // const setChange = (
  //   e: React.ChangeEvent<HTMLInputElement>,
  //   id: string, // You'll need to pass this from your component
  //   rowData: RowData, // You'll need to pass this from your component
  //   purchseSubData: PurchaseSubData[] // Current state data
  // ): PurchaseSubData[] => {
  //   const newValue = parseFloat(e.target.value);

  //   if (isNaN(newValue)) {
  //     // Handle invalid input if needed
  //     return purchseSubData;
  //   }

  //   return purchseSubData.map((data) => {
  //     if (data.id === id) {
  //       return {
  //         ...data,
  //         product: data.product.map((Pdata) => {
  //           if (Pdata.PURORDDET_ID === rowData.rowData.PURORDDET_ID) {
  //             return { ...Pdata, COST: newValue };
  //           }
  //           return Pdata;
  //         }),
  //       };
  //     }
  //     return data;
  //   });
  // };

  const hitAPi = () => {
    dispatch(readySubGridPayLoad({ id: id }))
    setIsSend(true)
  }

  return (
    <div className="flex w-full items-center justify-center">
      {/* <p className='text-[14px] text-gray-500'>$ {result}</p> */}
      <input
        className="w-full text-center outline-none"
        type="number"
        onChange={setChange}
        value={changeValue}
        ref={focRef}
        disabled={
          rowData?.QUANTITY == 0
            ? true
            : obj?.statusId == "Initiated" || obj?.statusId == "Issued to Vendor" || obj?.statusId == "New"
              ? false
              : true
        }
        // onKeyPress={keyPressed}
        onBlur={hitAPi}
        onDoubleClick={(e: React.MouseEvent<HTMLInputElement>) => e.currentTarget.select()}
      />
    </div>
  )
}

export default PurchaseSGridCost
