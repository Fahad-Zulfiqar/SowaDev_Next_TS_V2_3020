import React, { useEffect, useState, ChangeEvent } from "react";
import { useDispatch } from "react-redux";

import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { setRefreshing } from "../../_redux/ShipingConfigSlice";

interface EditChargeTypeProps {
  data: string;
  rowData: {
    SHIP_CARRIER_DET_ID: number;
    SHIP_CARRIER_ID: number;
    CODE: string;
    DESCRIPTION: string;
    CHARGE_TYPE: string;
    CHARGE_VALUE: string;
    SHIPPING_TIME: string;
    SHIPPING_DAYS: string;
    NOTES: string;
    ACTIVE_FLAG: string;
  };
}

const EditchargeType: React.FC<EditChargeTypeProps> = ({ data, rowData }) => {
  const [chargeType, setChargeType] = useState<string>("");
  const dispatch = useDispatch();
  const [error, sendRequest] = useApiFetch();

  const token =
    typeof localStorage !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;

  const payload = {
    data: {
      SHIP_CARRIER_DET_ID: rowData?.SHIP_CARRIER_DET_ID,
      SHIP_CARRIER_ID: rowData?.SHIP_CARRIER_ID,
      CODE: rowData?.CODE,
      DESCRIPTION: rowData?.DESCRIPTION,
      CHARGE_TYPE: chargeType,
      CHARGE_VALUE: rowData?.CHARGE_VALUE,
      SHIPPING_TIME: rowData?.SHIPPING_TIME,
      SHIPPING_DAYS: rowData?.SHIPPING_DAYS,
      NOTES: rowData?.NOTES,
      ACTIVE_FLAG: rowData?.ACTIVE_FLAG,
    },
    action: "Administration",
    method: "PostAdmShipCarrierDetail",
    username: "SALES",
    type: "rpc",
    tid: "144",
  };

  const handlePostPartCat = (responseData: any) => {
    if (responseData.CODE === "SUCCESS") {
      dispatch(setRefreshing(true));
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setChargeType(e.target.value);
  };

  const onBlurHandler = () => {
    if (chargeType !== rowData?.CHARGE_TYPE) {
      sendRequest(
        Administration.PostAdmShipCarrierDetail,
        "POST",
        payload,
        handlePostPartCat,
        token
      );
    }
  };

  useEffect(() => {
    setChargeType(data);
  }, [data, rowData]);

  return (
    <div className="text-gray-500 text-[14px] flex w-full justify-center items-center">
      <input
        type="text"
        className="w-full text-center h-full group hover:bg-gray-50 hover:shadow-lg"
        value={chargeType}
        onChange={handleChange}
        onBlur={onBlurHandler}
        disabled={rowData?.ACTIVE_FLAG === "Y" ? false : true}
      />
    </div>
  );
};

export default EditchargeType;




// import React, { useEffect } from "react";
// import { useState } from "react";
// import { useDispatch } from "react-redux";

// import useApiFetch from "../../../../../../../customHook/useApiFetch";

// import { Administration,Inventory,ItemMaster } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";

// import {setRefreshing } from "../../_redux/ShipingConfigSlice"
// import { setChatData } from "../../../ht-code/_redux/htCodeSlice";

// const  EditchargeType = ({ data, rowData }) => {
//   const [chargeType, setChargetype] = useState("");
//   const dispatch = useDispatch();
//   let [error, sendRequest] = useApiFetch();

//   const token =
//     typeof localStorage !== "undefined"
//       ? localStorage.getItem("tokenSession")
//       : null;
//       console.log(token,"token");
      
//   const payload = {
//     data: {
//      SHIP_CARRIER_DET_ID:rowData?.SHIP_CARRIER_DET_ID,
//     SHIP_CARRIER_ID:rowData?.SHIP_CARRIER_ID,
//       CODE: rowData?.CODE,
//       DESCRIPTION:rowData?.DESCRIPTION,
//       CHARGE_TYPE:chargeType,
//       CHARGE_VALUE:rowData?.CHARGE_VALUE,
//       SHIPPING_TIME:rowData?.SHIPPING_TIME,
//       SHIPPING_DAYS:rowData?.SHIPPING_DAYS,
//       NOTES:rowData?.NOTES,
//       ACTIVE_FLAG:rowData?.ACTIVE_FLAG
       
//     },
//     action: "Administration",
//     method: "PostAdmShipCarrierDetail",
//     username:"SALES",
//     type: "rpc",
//     tid: "144",
//   };
// console.log(data,"data");

//   const handlePostPartCat = (data) => {
//     if (data.CODE === "SUCCESS") {
//       dispatch(setRefreshing(true));
//     }
//   };
//   const handleChange = (e) => {
//     setchargeType(e.target.value);
//   };
//   const onBlurHandler = () => {
//     if (chargeType !== rowData?.CHARGE_TYPE) {
//       sendRequest(
//         Administration.PostAdmShipCarrierDetail,
//         "POST",
//         payload,
//         handlePostPartCat,
//         token
//       );
//     }
//   };
//   useEffect(() => {
//     setChargetype(data);
//   }, [data, rowData]);
 
  
// console.log(rowData,"rowdata");
  
//   return (
//     <div className="text-gray-500 text-[14px] flex w-full justify-center items-center">
//       {
//         <input
//           type="text"
//           className="w-full text-center h-full group hover:bg-gray-50 hover:shadow-lg"
//           value={chargeType}
//           onChange={handleChange}
//           onBlur={onBlurHandler}
//           disabled={rowData?.ACTIVE_FLAG == "Y" ? false : true}
//         />
//       }
//     </div>
//   );
// };

// export default EditchargeType;
