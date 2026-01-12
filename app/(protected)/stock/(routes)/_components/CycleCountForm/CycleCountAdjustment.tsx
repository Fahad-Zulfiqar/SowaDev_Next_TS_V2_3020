import React from 'react';

interface CycleCountAdjustmentProps {
  rowData: {
    ADJUSTMENT: string; 
  };
}


const CycleCountAdjustment: React.FC<CycleCountAdjustmentProps> = ({ rowData }) => {
  return (
    <div className='w-full flex items-center px-[3px] justify-center text-[14px] text-customblack'>
      <p>{rowData.ADJUSTMENT}</p>
    </div>
  );
};

export default CycleCountAdjustment; 