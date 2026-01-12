import React from 'react'
import { useSelector } from 'react-redux';
import { RootState } from '../../../../../../../../redux/store';

const SubGridOhQ:React.FC = () => {
  const subGridTotal = useSelector((state:RootState) => state.PurchaseSlices.SubGridOhT);
  const displayValue = subGridTotal > 0 ? subGridTotal : 0


  return (
    <div className='w-full h-full flex justify-center items-center text-[14px] text-customblack'>
     {displayValue}
  </div>
  )
}

export default SubGridOhQ