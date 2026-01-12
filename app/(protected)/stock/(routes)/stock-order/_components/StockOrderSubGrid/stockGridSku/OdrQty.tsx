"use client";
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Modal from "../../../../../../../../components/misc/pureComponents/modal/Modal";
import useApiFetch from "../../../../../../../../customHook/useApiFetch";
import { updateSubGridQty } from "../../../redux/stockSlice";
import { RootState } from '../../../../../../../../redux/store';
// import { OdrQtyProps } from "../../../../../../../../types/stock/StockState";

interface OdrQtyProps {
  data: number;
  rowData: {
    INVSTODET_ID: number;
    // Add other properties of rowData that you use
  };
}

const OdrQty: React.FC<OdrQtyProps> = ({ data, rowData }) => {
  const [changeValue, setChangeValue] = useState<number>(data ?? 0)
  const [eMessage, setEMessage] = useState("");
  const [isEMessage, setIsErrorMessage] = useState(false);
  const dispatch = useDispatch();
  let [error, sendRequest] = useApiFetch();


  useEffect(() => {
    setChangeValue(data);
  }, [data]);

  const stockOrderFormDataId = useSelector(
    (state: RootState) => state.stockSlices.stockOrderFormDataId
  );

  const setChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(e.target.value, 10);
    if (!isNaN(newValue)) {
      setChangeValue(newValue);
      dispatch(updateSubGridQty({ SOId: stockOrderFormDataId, SPId: rowData.INVSTODET_ID, qty: newValue }));
    }
  };

  return (
    <div className="w-full flex items-center justify-center ">
      <input
        className="w-full outline-none text-center"
        type="number"
        onChange={setChange}
        value={changeValue}
      />
      {isEMessage && (
        <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />
      )}
    </div>
  );
};

export default OdrQty;
