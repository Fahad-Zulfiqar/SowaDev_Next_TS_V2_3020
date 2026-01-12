import React, { useEffect, useState, ChangeEvent, FocusEvent } from "react";
import { useDispatch } from "react-redux";
import useApiFetch from "../../../../../../../../customHook/useApiFetch";
import { Administration } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { setRefreshing } from "../../../_redux/productClassSlice";

interface RowDataType {
  PROD_CLASS_ID: string;
  CODE: string;
  NAME?: string;
  DESCRIPTION?: string;
  NOTES?: string;
  ACTIVE_FLAG: "Y" | "N";
}

interface EditProdClassNotesProps {
  data: string;
  rowData: RowDataType;
}

const EditProdClassNotes: React.FC<EditProdClassNotesProps> = ({ data, rowData }) => {
  const [notes, setNotes] = useState<string>("");
  const dispatch = useDispatch();
  const [error, sendRequest] = useApiFetch();

  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const payload = {
    data: {
      PROD_CLASS_ID: rowData.PROD_CLASS_ID,
      CODE: rowData.CODE,
      NAME: rowData.NAME || "",
      DESCRIPTION: rowData.DESCRIPTION,
      NOTES: notes,
      ACTIVE_FLAG: rowData.ACTIVE_FLAG,
    },
    action: "InventoryWeb",
    method: "PostProductType",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  const handlePostPartCat = (res: any) => {
    if (res?.CODE === "SUCCESS") {
      dispatch(setRefreshing(true));
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setNotes(e.target.value);
  };

  const onBlurHandler = (e: FocusEvent<HTMLInputElement>) => {
    if (notes !== rowData.NOTES) {
      sendRequest(Administration.PostProductClass, "POST", payload, handlePostPartCat, token);
    }
  };

  useEffect(() => {
    setNotes(data);
  }, [data, rowData]);

  return (
    <div className="text-gray-500 text-[14px] flex w-full justify-center items-center">
      <input
        type="text"
        className="w-full text-center h-full group hover:bg-gray-50 hover:shadow-lg"
        value={notes ?? ""}
        onChange={handleChange}
        onBlur={onBlurHandler}
        disabled={rowData.ACTIVE_FLAG === "Y" ? false : true}
      />
    </div>
  );
};

export default EditProdClassNotes;




// import React, { useEffect } from "react";
// import { useState } from "react";
// import { useDispatch } from "react-redux";
// import useApiFetch from "../../../../../../../../customHook/useApiFetch";
// import {
//   Administration,
//   Inventory,
//   ItemMaster,
// } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant";
// import { setRefreshing } from "../../../_redux/productClassSlice";

// const EditProdClassNotes = ({ data, rowData }) => {
//   const [notes, setNotes] = useState("");
//   const dispatch = useDispatch();
//   let [error, sendRequest] = useApiFetch();

//   const token =
//     typeof localStorage !== "undefined"
//       ? localStorage.getItem("tokenSession")
//       : null;
//   const payload = {
//     data: {
//       PROD_CLASS_ID: rowData?.PROD_CLASS_ID,
//       CODE: rowData?.CODE,
//       NAME: rowData?.NAME || "",
//       DESCRIPTION: rowData?.DESCRIPTION,
//       NOTES: notes,
//       ACTIVE_FLAG: rowData?.ACTIVE_FLAG,
//     },
//     action: "InventoryWeb",
//     method: "PostProductType",
//     username: "admin",
//     type: "rpc",
//     tid: "144",
//   };
//   const handlePostPartCat = (data) => {
//     if (data.CODE === "SUCCESS") {
//       dispatch(setRefreshing(true));
//     }
//   };
//   const handleChange = (e) => {
//     setNotes(e.target.value);
//   };
//   const onBlurHandler = () => {
//     if (notes !== rowData?.NOTES) {
//       sendRequest(
//         Administration.PostProductClass,
//         "POST",
//         payload,
//         handlePostPartCat,
//         token
//       );
//     }
//   };
//   useEffect(() => {
//     setNotes(data);
//   }, [data, rowData]);

//   return (
//     <div className="text-gray-500 text-[14px] flex w-full justify-center items-center">
//       {
//         <input
//           type="text"
//           className="w-full text-center h-full group hover:bg-gray-50 hover:shadow-lg"
//           value={notes??""}
//           onChange={handleChange}
//           onBlur={onBlurHandler}
//           disabled={rowData?.ACTIVE_FLAG == "Y" ? false : true}
//         />
//       }
//     </div>
//   );
// };

// export default EditProdClassNotes;
