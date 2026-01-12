import React from 'react';
import { StockStatusProps, statusColorMap } from '../../../../../../types/stock/StockState';



const StockStatus: React.FC<StockStatusProps> = ({ data }) => {
  const bgColor = statusColorMap[data] || '';

  return (
    <div className={`w-full flex items-center justify-center ${bgColor}`}>
      <p className="text-[14px] text-white">{data}</p>
    </div>
  );
};

export default StockStatus;
