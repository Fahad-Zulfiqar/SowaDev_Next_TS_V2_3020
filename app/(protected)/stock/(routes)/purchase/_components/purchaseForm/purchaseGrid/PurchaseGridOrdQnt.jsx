"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  updatePurchaseOrdQnt,
  onNextFocus,
} from "../../../redux/Purchase.slice";
import { useSelector, useDispatch } from "react-redux";

const PurchaseGridOrdQnt = ({ data, index, rowData }) => {
  const focRef = useRef(null);
  
  // Initialize with a proper default value (0 or '')
  const [changeValue, setChangeValue] = useState(data || 0);
  
  const FormStatus = useSelector((state) => state.PurchaseSlices.FormStatus);
  const purchseSubGridActF = useSelector(
    (state) => state.PurchaseSlices.purchseSubGridActF
  );

  // Focus handling effect (commented in original)
  // useEffect(() => {
  //   if (purchseSubGridActF.index == index && purchseSubGridActF.field == 'OrdQ') {
  //     focRef.current.focus();
  //   }
  // }, [purchseSubGridActF]);

  const dispatch = useDispatch();

  // Update changeValue when data or rowData changes
  useEffect(() => {
    // Only update if data is not undefined or null
    if (data !== undefined && data !== null) {
      setChangeValue(data);
    }
  }, [data, rowData]);

  const setChange = (e) => {
    const newValue = Number(e.target.value);
    setChangeValue(newValue);
    
    const updateData = {
      qnt: newValue,
      indexR: index,
    };
    dispatch(updatePurchaseOrdQnt(updateData));
  };

  const keyPressed = (e) => {
    // Your keypress handling logic here
  };

  const isDisabled = 
    !(rowData.PAR_ID != 0 && (FormStatus === "Initiated" || FormStatus === "New"));
  
  return (
    <div
      className={`${
        rowData?.QUANTITY == 0 ? " border border-red-600" : ""
      } flex justify-center items-center bg-[#E1EFF2] px-[3px] w-full text-[14px] text-customblack `}
    >
      <input
        className="w-full outline-none text-center bg-white py-[3px]"
        type="number"
        onChange={setChange}
        onDoubleClick={(e) => e.target.select()}
        value={changeValue} // Always defined now
        disabled={isDisabled}
        ref={focRef}
        onKeyPress={keyPressed}
      />
    </div>
  );
};

export default PurchaseGridOrdQnt;