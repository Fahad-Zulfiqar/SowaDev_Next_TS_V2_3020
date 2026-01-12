import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../../../redux/store";
import { SubGridItem } from "../types/ReceivingTypes";

interface ReceivingBOTotalProps {
  rowData: any; 
}

const ReceivingBOTotal: React.FC<ReceivingBOTotalProps> = ({ rowData }) => {
  const subGridCellTData = useSelector(
    (state: RootState) => state.receivingSlices.subGridCellTData as SubGridItem | null
  );

  return (
    <div className="w-full h-full justify-center items-center text-[14px] text-customblack">
      {subGridCellTData?.BOt}
    </div>
  );
};

export default ReceivingBOTotal;