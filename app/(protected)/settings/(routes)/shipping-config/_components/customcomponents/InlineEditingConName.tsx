import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { setRefreshing } from "../../_redux/ShipingConfigSlice";

interface EditShippingConNameProps {
  data: string;
  rowData: {
    SHIP_CARRIER_DET_ID: number;
    SHIP_CARRIER_ID: number;
    CODE: string;
    DESCRIPTION: string;
    CHARGE_TYPE: string;
    CHARGE_VALUE: number;
    SHIPPING_TIME: string;
    SHIPPING_DAYS: string;
    NOTES: string;
    ACTIVE_FLAG: "Y" | "N";
  };
}

const EditShippingConName: React.FC<EditShippingConNameProps> = ({ data, rowData }) => {
  const [desc, setDesc] = useState<string>("");
  const dispatch = useDispatch();
  const [error, sendRequest] = useApiFetch();

  const token =
    typeof localStorage !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;

  const payload = {
    data: {
      SHIP_CARRIER_DET_ID: rowData.SHIP_CARRIER_DET_ID,
      SHIP_CARRIER_ID: rowData.SHIP_CARRIER_ID,
      CODE: rowData.CODE,
      DESCRIPTION: desc,
      CHARGE_TYPE: rowData.CHARGE_TYPE,
      CHARGE_VALUE: rowData.CHARGE_VALUE,
      SHIPPING_TIME: rowData.SHIPPING_TIME,
      SHIPPING_DAYS: rowData.SHIPPING_DAYS,
      NOTES: rowData.NOTES,
      ACTIVE_FLAG: rowData.ACTIVE_FLAG,
    },
    action: "Administration",
    method: "PostAdmShipCarrierDetail",
    username: "SALES",
    type: "rpc",
    tid: "144",
  };

  const handlePostPartCat = (response: any) => {
    if (response?.CODE === "SUCCESS") {
      dispatch(setRefreshing(true));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDesc(e.target.value);
  };

  const onBlurHandler = () => {
    if (desc !== rowData.DESCRIPTION) {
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
    setDesc(data);
  }, [data, rowData]);

  return (
    <div className="text-gray-500 text-[14px] flex w-full justify-center items-center">
      <input
        type="text"
        className="w-full text-center h-full group hover:bg-gray-50 hover:shadow-lg"
        value={desc}
        onChange={handleChange}
        onBlur={onBlurHandler}
        disabled={rowData.ACTIVE_FLAG === "Y" ? false : true}
      />
    </div>
  );
};

export default EditShippingConName;




// import React, { useEffect } from "react";
// import { useState } from "react";
// import { useDispatch } from "react-redux";

// import useApiFetch from "../../../../../../../customHook/useApiFetch";

// import { Administration,Inventory,ItemMaster } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";

// import {setRefreshing } from "../../_redux/ShipingConfigSlice"

// const EditShippingConName = ({ data, rowData }) => {
//   const [desc, setDesc] = useState("");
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
//       DESCRIPTION: desc,
//       CHARGE_TYPE:rowData?.CHARGE_TYPE,
//       CHARGE_VALUE:rowData?.CHARGE_VALUE,
//       SHIPPING_TIME: rowData?.SHIPPING_TIME,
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
//     setDesc(e.target.value);
//   };
//   const onBlurHandler = () => {
//     if (desc !== rowData?.DESCRIPTION) {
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
//     setDesc(data);
//   }, [data, rowData]);
 
  
// console.log(rowData,"rowdata");
  
//   return (
//     <div className="text-gray-500 text-[14px] flex w-full justify-center items-center">
//       {
//         <input
//           type="text"
//           className="w-full text-center h-full group hover:bg-gray-50 hover:shadow-lg"
//           value={desc}
//           onChange={handleChange}
//           onBlur={onBlurHandler}
//           disabled={rowData?.ACTIVE_FLAG == "Y" ? false : true}
//         />
//       }
//     </div>
//   );
// };

// export default EditShippingConName;
