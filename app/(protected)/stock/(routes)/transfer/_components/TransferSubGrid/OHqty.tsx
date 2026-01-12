import React from "react";
import { useSelector } from "react-redux";

interface OHqtyProps {
  rowData: any;
  data: any;
}

const OHqty: React.FC<OHqtyProps> = ({ rowData, data }) => {
  const subData = useSelector((state: any) => state.TransferSlice.subData);
  console.log(subData, "check subData");

  // const difference = subData.product.map((item: any, index: number) => {
  //   return item.ONHAND_QTY_FROM - item.QUANTITY;
  // });
  // console.log("subData", subData);

  return (
    <div>
      <p>{/* <p>{difference}</p> */}</p>
    </div>
  );
};

export default OHqty;