import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  readySubGridPayLoad,
  subOrderDiscChange,
} from "../../redux/Purchase.slice";
import Modal from "../../../../../../../components/misc/pureComponents/modal/Modal";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { PurchaseGridProps } from "../../types/PurchaseSubGrid";
import { RootState } from "../../../../../../../redux/store";
import { ApiResponse } from "../../../../../dashboard/types/ApiResponse";

const PurchaseSGridDisc: React.FC<PurchaseGridProps> = ({ data, index, rowData, id, obj }) => {
  const subData = useSelector((state: RootState) => state.PurchaseSlices.subData);
  const focRef = useRef<HTMLInputElement>(null);
  const [changeValue, setChangeValue] = useState<string>();
  const [eMessage, setEMessage] = useState<string>('')
  const [isEMessage, setIsErrorMessage]  = useState<boolean>(false)
  const [isSend, setIsSend] = useState<boolean>(false);
  const dispatch = useDispatch();
  let [error, sendRequest] = useApiFetch();

  const payload = useSelector((state: RootState) => state.PurchaseSlices.subPayload);
  const apiUrlPOrder = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrder`;
  const apiUrlDetails = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrderDetails`;

  const token =
    typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;
  useEffect(() => {
    setChangeValue(data ? data : 0.00);
  }, [data, rowData]);


  const getProdectDetailRes = (data:ApiResponse) => {
    setIsSend(false);
    // if (data.CODE == "SUCCESS") {
    //   // dispatch(addNewRowSubData(false));
    //   dispatch(setRefresh(true));
    // }
  };
  const getAllTaskPOrder = (data:ApiResponse) => {
    if (data.CODE == "SUCCESS") {
      sendRequest(
        apiUrlDetails,
        "POST",
        payload.detailPayload,
        getProdectDetailRes,
        token
      );
    }
  };

  useEffect(() => {
    if (isSend == true) {
      sendRequest(
        apiUrlPOrder,
        "POST",
        payload.formPayload,
        getAllTaskPOrder,
        token
      );
    }
  }, [isSend]);

  const setChange = (e:any) => {
    if (e.target.value >= 0 && e.target.value <= 100) {
      setChangeValue(e.target.value);
      const dataDis = {
        cat: "dis",
        val: e.target.value,
        POId: rowData.PURORD_ID,
        PId: rowData.PURORDDET_ID as string,
      };
      dispatch(subOrderDiscChange(dataDis));
    } else {
      setEMessage('Discount Value Minimum 0 And Maximum 100')
      setIsErrorMessage(true)
    }
  };

  const OnBlurApi = () => {
    dispatch(readySubGridPayLoad({ id: id }));
    setIsSend(true)
  };
  return (
    <div className="flex justify-center items-center w-full bg-[#E1EFF2] px-[3px] text-[14px] text-customblack">
      <div className="relative">
        <input
          className="w-full outline-none text-center bg-white py-[3px]"
          type="number"
          onChange={setChange}
          value={changeValue}
          onBlur={OnBlurApi}
          disabled={
            rowData?.QUANTITY == 0 ? true : 
            rowData.PAR_ID != 0 && obj?.statusId == "Initiated"
              ? false
              : rowData.PAR_ID != 0 && obj?.statusId == "New"
              ? false
              : rowData.PAR_ID != 0 && obj?.statusId == "Issued to Vendor"
              ? false
              : true
          }
          ref={focRef}
          onDoubleClick={(e: React.MouseEvent<HTMLInputElement>) => e.currentTarget.select()}
        />
        <span className="absolute right-1">%</span>
      </div>
      {
        isEMessage && (
          <Modal  setIsErrorMessage={setIsErrorMessage} eMessage={eMessage}/>
        )
      }
    </div>
  );
};

export default PurchaseSGridDisc;
