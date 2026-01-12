import React, { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateMSGQty, updateQty } from "../redux/receivingSlices";
import { RootState } from "../../../../../../redux/store";
import { ReceivingQtyInputProps } from "./types/ReceivingTypes";
const ReceivingQtyInput: React.FC<ReceivingQtyInputProps> = ({ data, id, rowData }) => {
  // console.log('row data', rowData)
  const [changeValue, setChangeValue] = useState<number | string>(data);
  const formStatus = useSelector((state: RootState) => state.receivingSlices.FormStatus);
  const mGDetils = useSelector((state: RootState) => state.receivingSlices.mGDetils);
  const subGridState = useSelector(
    (state: RootState) => state.receivingSlices.mGSubDataDet
  );
  const dispatch = useDispatch();

  useEffect(() => {
    setChangeValue(data);
  }, [data]);
  const setChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = Number(e.target.value); // Ensure it's a number

    const foundItem = subGridState.find(
      (item) => item.INVRECDET_ID === rowData?.INVRECDET_ID
    );

    const itemOrderQuantity = foundItem?.BO_QUANTITY;

    if (foundItem && typeof itemOrderQuantity === "number") {
      if (inputValue <= itemOrderQuantity) {
        setChangeValue(inputValue);
        dispatch(updateMSGQty({ id: foundItem.INVRECDET_ID, value: inputValue }));
      } else {
        alert("Quantity is greater than order quantity");
        setChangeValue(0);
      }
    }
  };

  return (
    <div className="flex justify-center items-center bg-[#E1EFF2] px-[3px] w-full text-[14px] text-customblack ">
      <input
        className="w-full outline-none text-center"
        type="number"
        onChange={setChange}
        value={changeValue}
        disabled={
          mGDetils?.RECEIVING_STATUS === "NEW" ||
            rowData?.BACK_ORDER_FLAG === "N"
            ? false
            : true
        }
        onDoubleClick={(e) => (e.target as HTMLInputElement).select()}
      />
    </div>
  );
};

export default ReceivingQtyInput;
