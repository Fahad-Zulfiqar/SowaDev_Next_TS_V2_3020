import React, { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import useApiFetch from "../../../../../../../../customHook/useApiFetch";
import { Administration } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { setRefreshing } from "../../../_redux/productClassSlice";

interface ProductClassStatusProps {
  rowData: {
    PROD_CLASS_ID: string;
    CODE: string;
    NAME?: string;
    DESCRIPTION?: string;
    NOTES?: string;
    ACTIVE_FLAG: "Y" | "N";
  };
  data?: any;
}

const ProductClassStatus: React.FC<ProductClassStatusProps> = ({ rowData }) => {
  const [isTooltipVisible, setTooltipVisible] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [error, sendRequest] = useApiFetch();
  const dispatch = useDispatch();

  const token =
    typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        tooltipRef.current &&
        !tooltipRef.current.contains(event.target as Node)
      ) {
        setTooltipVisible(false);
      }
    };

    if (isTooltipVisible) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isTooltipVisible]);

  const toggleTooltip = () => {
    setTooltipVisible((prev) => !prev);
  };

  const handlePostResponse = (res: any) => {
    if (res?.CODE === "SUCCESS") {
      setTooltipVisible(false);
      dispatch(setRefreshing(true));
    }
  };

  const postStatusUpdate = (activeFlag: "Y" | "N") => {
    const payload = {
      data: {
        PROD_CLASS_ID: rowData.PROD_CLASS_ID,
        CODE: rowData.CODE,
        NAME: rowData.NAME || "",
        DESCRIPTION: rowData.DESCRIPTION,
        NOTES: rowData.NOTES,
        ACTIVE_FLAG: activeFlag,
      },
      action: "Administration",
      method: activeFlag === "Y" ? "PostProductType" : "PostProductClass",
      username: "admin",
      type: "rpc",
      tid: "144",
    };

    sendRequest(
      Administration[activeFlag === "Y" ? "PostProductType" : "PostProductClass"],
      "POST",
      payload,
      handlePostResponse,
      token
    );
  };

  return (
    <div className="size-full relative">
      <button
        onClick={toggleTooltip}
        className={`w-full h-full flex items-center justify-center cursor-pointer ${
          rowData.ACTIVE_FLAG === "Y" ? "bg-green-500" : "bg-red-500"
        }`}
      >
        <p className="text-[14px] text-white line-clamp-1">
          {rowData.ACTIVE_FLAG === "Y" ? "Active" : "InActive"}
        </p>
      </button>

      {isTooltipVisible && (
        <div
          ref={tooltipRef}
          className="absolute z-[112] text-white bg-white w-full p-1 text-sm shadow-lg rounded"
        >
          {["Y", "N"].map((flag) => (
            <div
              key={flag}
              onClick={() => postStatusUpdate(flag as "Y" | "N")}
              className={`cursor-pointer ${
                flag === "Y" ? "bg-green-500" : "bg-red-500"
              }`}
            >
              <p className="p-1 w-full m-1">
                {flag === "Y" ? "Active" : "InActive"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductClassStatus;




// import React, { useEffect, useRef, useState } from "react";
// import useApiFetch from "../../../../../../../../customHook/useApiFetch";
// import {
//   Administration,
//   Inventory,
// } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant";
// import { useDispatch } from "react-redux";
// import { setRefreshing } from "../../../_redux/productClassSlice";

// const ProductClassStatus = ({ rowData, data }) => {
//   const [isTooltipVisible, setTooltipVisible] = useState(false);
//   const tooltipRef = useRef(null);
//   let [error, sendRequest] = useApiFetch();

//   const Token =
//     typeof localStorage !== "undefined"
//       ? localStorage.getItem("tokenSession")
//       : null;
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
//         setTooltipVisible(false);
//       }
//     };

//     if (isTooltipVisible) {
//       document.addEventListener("click", handleClickOutside);
//     } else {
//       document.removeEventListener("click", handleClickOutside);
//     }

//     return () => {
//       document.removeEventListener("click", handleClickOutside);
//     };
//   }, [isTooltipVisible]);
//   const dispatch = useDispatch();
//   const onSubmit = () => {
//     setTooltipVisible(!isTooltipVisible);
//   };
//   const handlePostPartCat = (data) => {
//     if (data?.CODE == "SUCCESS") {
//       setTooltipVisible(false);
//       dispatch(setRefreshing(true));
//     }
//   };
//   const handleActive = () => {
//     const payloadA = {
//       data: {
//         PROD_CLASS_ID: rowData?.PROD_CLASS_ID,
//         CODE: rowData?.CODE,
//         NAME: rowData?.NAME || "",
//         DESCRIPTION: rowData?.DESCRIPTION,
//         NOTES: rowData?.NOTES,
//         ACTIVE_FLAG: "Y",
//       },
//       action: "Administration",
//       method: "PostProductType",
//       username: "admin",
//       type: "rpc",
//       tid: "144",
//     };

//     sendRequest(
//       Administration.PostProductType,
//       "POST",
//       payloadA,
//       handlePostPartCat,
//       Token
//     );
//   };
  
//   const handleInActive = () => {
//     const payloadIn = {
//       data: {
//         PROD_CLASS_ID: rowData?.PROD_CLASS_ID,
//         CODE: rowData?.CODE,
//         NAME: rowData?.NAME || "",
//         DESCRIPTION: rowData?.DESCRIPTION,
//         NOTES: rowData?.NOTES,
//         ACTIVE_FLAG: "N",
//       },
//       action: "Administration",
//       method: "PostProductClass",
//       username: "admin",
//       type: "rpc",
//       tid: "144",
//     };

//     sendRequest(
//       Administration.PostProductClass,
//       "POST",
//       payloadIn,
//       handlePostPartCat,
//       Token
//     );
//   };

//   return (
//     <div className="size-full relative">
//       <button
//         onClick={() => onSubmit()}
//         className={`w-full h-full flex items-center cursor-pointer justify-center ${
//           rowData.ACTIVE_FLAG == "Y" ? "bg-green-500" : "bg-red-500"
//         } `}
//       >
//         <p className="text-[14px] leading-normal  line-clamp-1 text-white">
//           {rowData.ACTIVE_FLAG == "Y" ? "Active" : "InActive"}
//         </p>
//       </button>
//       {isTooltipVisible && (
//         <div
//           className="absolute z-[112] text-white  bg-white w-full p-1 text-sm shadow-lg rounded"
//           ref={tooltipRef}
//         >
//           {rowData.ACTIVE_FLAG == "Y" && (
//             <>
//               <div
//                 onClick={() => handleActive()}
//                 className={` cursor-pointer bg-green-500`}
//               >
//                 <p className="p-1 w-full m-1">Active</p>
//               </div>
//               <div
//                 onClick={() => handleInActive()}
//                 className={` cursor-pointer bg-red-500`}
//               >
//                 <p className="p-1 w-full m-1">InActive</p>
//               </div>
//             </>
//           )}
//           {rowData.ACTIVE_FLAG == "N" && (
//             <>
//               <div
//                 onClick={() => handleActive()}
//                 className={` cursor-pointer bg-green-500`}
//               >
//                 <p className="p-1 w-full m-1">Active</p>
//               </div>
//               <div
//                 onClick={() => handleInActive()}
//                 className={` cursor-pointer bg-red-500`}
//               >
//                 <p className="p-1 w-full m-1">InActive</p>
//               </div>
//             </>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProductClassStatus;
