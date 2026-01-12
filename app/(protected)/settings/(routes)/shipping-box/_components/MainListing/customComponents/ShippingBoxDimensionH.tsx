import React from "react";
import { Row } from "../../../types/ShippingBoxTypes";

const ShippingBoxDimensionH:React.FC<Row> = ({ rowData }) => {
  const HDimension = rowData.DIMENSION_H;
  return (
    <div className="flex justify-center items-center line-clamp-1 h-full px-2 w-full text-[14px] text-customblack">
      {HDimension} cm
    </div>
  );
};

export default ShippingBoxDimensionH;
