import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../../../../../redux/store";

const PMGridOHQty = () => {
  const rowData = useSelector((state: RootState) => state.pmSlices.partList);
  const activeItems = rowData.filter((item) => item.ACTIVE_FLAG === "Y");
  const sumOH = rowData.reduce(
    (total, item) => total + (item.OH_QUANTITY || 0),
    0
  );

  return (
    <div className="text-[14px] text-customblack font-medium py-2">{sumOH}</div>
  );
};

export default PMGridOHQty;
