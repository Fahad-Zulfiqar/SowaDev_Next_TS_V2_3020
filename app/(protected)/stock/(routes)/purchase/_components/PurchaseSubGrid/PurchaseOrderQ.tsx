"use client"
import React, { useState, useEffect, useRef } from "react"
import {
  updatePurchaseOrdQnt,
  onNextFocus,
  subOrderQuantityChange,
  readySubGridPayLoad,
  setRefresh,
  addNewRowSubData,
  setSubProductId,
} from "../../redux/Purchase.slice"
import { useSelector, useDispatch } from "react-redux"
import useApiFetch from "../../../../../../../customHook/useApiFetch"
import Modal from "../../../../../../../components/misc/pureComponents/modal/Modal"
import { RootState } from "../../../../../../../redux/store"
import { ApiResponse } from "../../../../../dashboard/types/ApiResponse"
import { PurchaseGridProps } from "../../types/PurchaseSubGrid"

const PurchaseOrderQ = ({ data, index, rowData, id, obj }: PurchaseGridProps) => {
  const [eMessage, setEMessage] = useState<string>("")
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false)
  const focRef = useRef(null)
  const apiUrlPOrder = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrder`
  const apiUrlDetails = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrderDetails`
  const getPurchaseOrder = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/GetPurchaseOrder`
  const [changeValue, setChangeValue] = useState<number>()
  const [newRow, setNewRow] = useState<boolean>(false)
  const [isSend, setIsSend] = useState<boolean>(false)
  const payload = useSelector((state: RootState) => state.PurchaseSlices.subPayload)
  const addNewRowFlag = useSelector((state: RootState) => state.PurchaseSlices.addNewRowFlag)
  const dispatch = useDispatch()
  const purchseSubGridActF = useSelector((state: RootState) => state.PurchaseSlices.purchseSubGridActF)
  let [error, sendRequest] = useApiFetch()
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null

  const getProdectDetailRes = (data: ApiResponse) => {
    setIsSend(false)
    if (data.CODE == "SUCCESS" && addNewRowFlag == true) {
      dispatch(addNewRowSubData(false))
      dispatch(setSubProductId({ POId: id, PId: data.Result }))
      // dispatch(setRefresh(true));
    }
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

  useEffect(() => {
    setChangeValue(data)
  }, [data, rowData])

  // useEffect(() => {
  //   if(focRef.current && focRef.current.value == 0) {
  //     focRef.current.focus();
  //   }
  // }, []);

  const setChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setChangeValue(Number(e.target.value))
    if (rowData.PURORDDET_ID == "") {
      dispatch(addNewRowSubData(true))
    }
    data = {
      qnt: Number(e.target.value),
      ordId: rowData.id,
      POId: rowData.PURORD_ID,
      PId: rowData.PURORDDET_ID,
    }
    dispatch(subOrderQuantityChange(data))
  }

  const OnBlurApi = () => {
    if (changeValue != 0) {
      dispatch(readySubGridPayLoad({ id: id }))
      setIsSend(true)
    } else {
      setEMessage("Order quantity must be greater than 0")
      setIsErrorMessage(true)
    }
  }

  // console.log(obj, "obj data")

  // const keyPressed = (e) => {
  //   // // console.log("key presed" , e.key);
  //   // console.log(rowData, "Order Id");
  //   if (e.key == "Enter" && changeValue != undefined) {
  //     dispatch(onNextFocus({ index: index, field: "cost" }));
  //     // console.log("purchseSubGridActF key pressed", changeValue);
  //   }
  // };
  return (
    <div
      className={`flex w-full items-center ${rowData.QUANTITY == 0 ? "border border-red-600" : ""} justify-center px-[3px]`}
    >
      <input
        className="w-full bg-white py-[3px] text-center outline-none"
        type="number"
        onChange={setChange}
        value={changeValue}
        onBlur={OnBlurApi}
        disabled={
          rowData.PAR_ID != 0 && obj?.statusId == "Initiated"
            ? false
            : rowData.PAR_ID != 0 && obj?.statusId == "New"
              ? false
              : true
        }
        ref={focRef}
        onDoubleClick={(e: React.MouseEvent<HTMLInputElement>) => e.currentTarget.select()} // target replace with currentTarget -- pending to review
      />
      {isEMessage && <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />}
    </div>
  )
}

export default PurchaseOrderQ
