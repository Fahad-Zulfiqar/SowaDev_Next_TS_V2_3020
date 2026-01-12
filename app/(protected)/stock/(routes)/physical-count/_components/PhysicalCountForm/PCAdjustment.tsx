import React from 'react';

interface PCAdjustmentProps {
  rowData: {
    ADJUSTMENT: number | string;
    [key: string]: any; // if rowData may have other fields
  };
}

const PCAdjustment: React.FC<PCAdjustmentProps> = ({ rowData }) => {
  return (
    <div className='w-full flex items-center px-[3px] justify-center text-[14px] text-customblack'>
      <p>{rowData.ADJUSTMENT}</p>
    </div>
  );
};

export default PCAdjustment;





// import React, { useEffect, useState } from 'react'

// const PCAdjustment = ({rowData}) => {
  

//   return (
//     <div className='w-full flex items-center px-[3px] justify-center text-[14px] text-customblack'>
//       <p>{rowData.ADJUSTMENT}</p>
//     </div>
//   )
// }

// export default PCAdjustment