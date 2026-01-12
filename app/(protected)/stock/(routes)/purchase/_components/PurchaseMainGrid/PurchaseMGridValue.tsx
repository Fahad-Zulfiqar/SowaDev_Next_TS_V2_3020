// import React from 'react'

interface PurchaseMGridValueProps {
  data: string | number
}
const PurchaseMGridValue: React.FC<PurchaseMGridValueProps> = ({ data }) => {
  const number = Number(data).toFixed(2)
  //  // console.log('check fixed number' , number);
  return (
    <div className="flex size-full items-center justify-center text-[13px] leading-[37px] text-customblack">
      <div className="line-clamp-1 w-[100px]">
        $ <span className=" ">{number}</span>
      </div>
    </div>
  )
}

export default PurchaseMGridValue
