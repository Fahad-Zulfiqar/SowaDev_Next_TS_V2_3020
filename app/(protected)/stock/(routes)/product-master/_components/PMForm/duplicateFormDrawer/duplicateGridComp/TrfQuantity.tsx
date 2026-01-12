import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../../../../../redux/store";

const TrfQuantity: React.FC<{ rowData: any }> = ({ rowData }) => {
  const checkedItems = useSelector((state: RootState) => state.pmSlices.isCheckedFItem);
    const isMatchingId = () => {
        return checkedItems.some(item => item.rowData?.WARSTOLOC_ID === rowData?.WARSTOLOC_ID);
      };
  return (
    <div className="text-[14px] text-customblack flex items-center justify-center w-full">
      {
        isMatchingId() ? rowData?.AVL_QUQNTITY : ''
      }
    </div>
  );
};

export default TrfQuantity;
