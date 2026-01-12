import React, { useState, ChangeEvent, FocusEvent } from "react";
import { Administration } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { useDispatch } from "react-redux";
import { setRefreshing } from "../../../_redux/productGroupsSlice";
import useApiFetch from "../../../../../../../../customHook/useApiFetch";

const NewProductGroups: React.FC = () => {
  const [addProduct, setAddProduct] = useState<string>("");
  const [enabled, setEnabled] = useState<boolean>(false);
  const [code, setCode] = useState<string | null>(null);

  const dispatch = useDispatch();
  const [error, sendRequest] = useApiFetch();

  const token =
    typeof localStorage !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;

  // Optional: For code validation API
  // const handleCodeValidation = (data: any) => {
  //   setCode(data?.Result[0]?.VALIDATION_RESULT);
  // };

  const clickHandler = () => {
    setEnabled(true);
  };

  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    setAddProduct(e.target.value);

    // Optional: Uncomment if using validation
    // const validCodePayload = {
    //   data: {
    //     Class: "DISCOUNT_GROUP_NAME",
    //     CODE: e.target.value.toString(),
    //   },
    //   action: "InventoryWeb",
    //   method: "GetCodeUniqueValidation",
    //   username: "admin",
    //   Class: "rpc",
    //   tid: "144",
    // };
    // sendRequest(
    //   ItemMaster.GetCodeUniqueValidation,
    //   "POST",
    //   validCodePayload,
    //   handleCodeValidation,
    //   token
    // );
  };

  const payloadPostPartCat = {
    data: {
      PARGRO_ID: "",
      CODE: addProduct,
      NAME: "",
      DESCRIPTION: "",
      NOTES: "",
      ACTIVE_FLAG: "Y",
    },
    action: "Administration",
    method: "PostProductClass",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  const handlePostPartDet = (data: any) => {
    if (data?.CODE === "SUCCESS") {
      dispatch(setRefreshing(true));
      setAddProduct("");
    }
  };

  const blurHandler = (e: FocusEvent<HTMLInputElement>) => {
    if (addProduct) {
      sendRequest(
        Administration.PostPartGroups,
        "POST",
        payloadPostPartCat,
        handlePostPartDet,
        token
      );
    }
  };

  return (
    <div>
      {enabled ? (
        <input
          placeholder="New Product Groups"
          className={`w-full h-7 text-center border border-gray-300 focus:outline-none focus:border-gray-500 ${
            code === "FALSE" ? "outline outline-2 outline-red-500" : ""
          }`}
          value={addProduct}
          onChange={handleInput}
          onBlur={blurHandler}
          autoFocus
        />
      ) : (
        <button className="w-full h-7 text-center" onClick={clickHandler}>
          Add Product Groups +
        </button>
      )}
    </div>
  );
};

export default NewProductGroups;




// import React, { useState } from "react";
// import {
//   Administration,
//   Inventory,
//   ItemMaster,
// } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant";
// import { useDispatch } from "react-redux";
// import { setRefreshing } from "../../../_redux/productGroupsSlice";
// import useApiFetch from "../../../../../../../../customHook/useApiFetch";

// const NewProductGroups = () => {
//   const [addProduct, setAddProduct] = useState("");
//   const [enabled, setEnabled] = useState(false);
//   let [code, setCode] = useState(null);
//   const dispatch = useDispatch();
//   let [error, sendRequest] = useApiFetch();

//   const token =
//     typeof localStorage !== "undefined"
//       ? localStorage.getItem("tokenSession")
//       : null;
//   const handleCodeValidation = (data) => {
//     // setCode(data?.Result[0].VALIDATION_RESULT);
//   };
//   const clickHandler = () => {
//     setEnabled(true);
//   };
//   const handleInput = (e) => {
//     setAddProduct(e.target.value);

//     // const validCodePayload = {
//     //   data: {
//     //     Class: "DISCOUNT_GROUP_NAME",
//     //     CODE: e.target.value.toString(),
//     //   },
//     //   action: "InventoryWeb",
//     //   method: "GetCodeUniqueValidation",
//     //   username: "admin",
//     //   Class: "rpc",
//     //   tid: "144",
//     // };
//     // sendRequest(
//     //   ItemMaster.GetCodeUniqueValidation,
//     //   "POST",
//     //   validCodePayload,
//     //   handleCodeValidation,
//     //   token
//     // );
//   };

//   let payloadPostPartCat = {
//     data: {
//       PARGRO_ID: "",
//       CODE: addProduct,
//       NAME: "",
//       DESCRIPTION: "",
//       NOTES: "",
//       ACTIVE_FLAG: "Y",
//     },
//     action: "Administration",
//     method: "PostProductClass",
//     username: "admin",
//     type: "rpc",
//     tid: "144",
//   };
//   const handlePostPartDet = (data) => {
//     if (data?.CODE == "SUCCESS") {
//       dispatch(setRefreshing(true));
//       setAddProduct("");
//     }
//   };
//   const blurHandler = (e) => {
//     if (addProduct != null && addProduct) {
//       sendRequest(
//         Administration.PostPartGroups,
//         "POST",
//         payloadPostPartCat,
//         handlePostPartDet,
//         token
//       );
//     }
//   };
//   return (
//     <div>
//       {enabled ? (
//         <input
//           placeholder="New Product Groups"
//           className={`w-full h-7 text-center border border-gray-300 focus:outline-none focus:border-gray-500 ${
//             code === "FALSE" ? "outline outline-2 outline-red-500" : ""
//           }`}
//           value={addProduct}
//           //   onKeyDown={keyDownHandler}
//           onChange={handleInput}
//           onBlur={blurHandler}
//           autoFocus
//         />
//       ) : (
//         <button className="w-full h-7 text-center " onClick={clickHandler}>
//           Add Product Groups +
//         </button>
//       )}
//     </div>
//   );
// };

// export default NewProductGroups;
