import React from 'react';
import { useSelector } from 'react-redux';
import { SubGridItem } from "../types/ReceivingTypes";
import { RootState } from "../../../../../../../redux/store";

interface ReceivingOHTotalProps {
  rowData: unknown; 
}

const ReceivingOHTotal: React.FC<ReceivingOHTotalProps> = ({ rowData }) => {
  const subGridCellTData = useSelector(
    (state: RootState) => state.receivingSlices.subGridCellTData as SubGridItem | null
  );

  return (
    <div className='w-full h-full flex justify-center items-center text-[14px] text-customblack'>
      {subGridCellTData?.OhT}
    </div>
  );
};

export default ReceivingOHTotal;