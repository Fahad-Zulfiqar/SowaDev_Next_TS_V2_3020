
// import React, { useState, useRef, useEffect } from "react";
// import useApiFetch from "../../../../../../../customHook/useApiFetch";
// import {
//   updateforRefresh,
//   setRefreshing,
//   addRef,
//   setValidCode,
//   setNextIndex,
//   setRefresh,
//   setInputData,
// } from "../../_redux/htCodeSlice";
// import { getKeyByCondition } from "../../../../_components/Functions/customeFunctions";
// import { useDispatch, useSelector } from "react-redux";
// import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";

// const HTinlineEditing = ({ data, rowData, index }) => {
//   let arr = useSelector((state) => state. htCodeSlice.refArray);
//   let focus = useSelector((state) => state.htCodeSlice.nextFocus);
//   let username = useSelector((state) => state.htCodeSlice.username);
//   let userID = useSelector((state) => state.htCodeSlice.user_ID);
//   let token = useSelector((state) => state.user.tokenSession);
//   let refresh = useSelector((state) => state.htCodeSlice.refresh);
//   let inputData = useSelector((state) => state.htCodeSlice.inputData);
//   let key = getKeyByCondition(rowData, data);
//   let [error, sendRequest] = useApiFetch();
//   const dispatch = useDispatch();
//   let url =
//     process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL + "Administration/PostHarmonizedTarrifCode";

//   const [focusedInput, setFocusedInput] = useState(null);
//   const [disable, setDisable] = useState(false);

//   const [formData, setFormData] = useState({
//     HT_CODE_ID: rowData. HT_CODE_ID,
//     CODE: rowData.CODE,
//     DESCRIPTION: rowData.DESCRIPTION,
//     ACTIVE_FLAG: rowData.ACTIVE_FLAG,
//     TRANSPORATION_FEE: rowData.TRANSPORATION_FEE,
//     OVERHEADS: rowData .OVERHEADS,
//     DUTY_LC_CODE: rowData.DUTY_LC_CODE,
//     FOREX:rowData .FOREX,
//     USE_ID:rowData.USE_ID,
//     CUS_ID: rowData.CUS_ID,
//   });

//   let handleChange = (e) => {
//     const { name, value } = e.target;
//     console.log(name, value);

//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   useEffect(() => {
//     dispatch(setInputData(formData));
//     console.log("redux state", inputData, "localState", formData);
//   }, [formData, dispatch]);
// // htId,
//   let submitData = {
//     USE_ID: formData.USE_ID,
//     CUS_ID: formData?.CUS_ID || null,
//     HT_CODE_ID:formData.HT_CODE_ID,
//     CODE: formData.CODE,
//     NAME: formData.NAME,
//     DESCRIPTION: formData.DESCRIPTION,
//     DUTY_LC_CODE: formData.DUTY_LC_CODE,
//     FOREX:formData.FOREX,
//     TRANSPORATION_FEE: formData.TRANSPORATION_FEE || "",
//     OVERHEADS: formData.OVERHEADS,
//     NOTES:formData.NOTES,
//     ACTIVE_FLAG:formData.ACTIVE_FLAG.toUpperCase(),
//   };

//   //console.log(submitData)

//   let newdata = {
//     data: submitData,
//     action: "Administration",
//     method: "PostHarmonizedTarrifCode",
//     username: "admin",
//     type: "rpc",
//     tid: "144",
//   };

//   let getAllTask = (data) => {
//     if (data?.CODE === "SUCCESS") {
//       dispatch(setRefreshing(true));
//     }
   
//   };

//   const inputRefs = useRef([]);
//   const [click, setClick] = useState(0);
//   const [current, setCurrent] = useState();
//   window.addEventListener("keydown", function (event) {
//     // Access information about the key pressed
//     const keyPressed = event.key;

//     const keyCode = event.keyCode;

//     if (keyPressed === "Control") {
//       setFocusedInput(0);
//       dispatch(setNextIndex(0));
//     }
//   });

//   const handleArrowKey = (e) => {
//     const maxColumns = 3;
//     const maxRows = Math.floor(arr.length / maxColumns);
//     let currentIndex = focus;
//     let nextIndex;

//     if (e.key === "ArrowLeft" && currentIndex > 0) {
//       e.preventDefault();

//       nextIndex = currentIndex - 1;
//     } else if (e.key === "ArrowRight" && currentIndex < arr.length - 1) {
//       e.preventDefault();
//       nextIndex = currentIndex + 1;
//     } else if (e.key === "ArrowUp" && currentIndex >= maxColumns) {
//       nextIndex = currentIndex - maxColumns;
//     } else if (
//       e.key === "ArrowDown" &&
//       currentIndex < arr.length - maxColumns
//     ) {
//       nextIndex = currentIndex + maxColumns;
//     } else if (e.key === "Enter") {
//       if (rowData[key] !== formData[key]) {
//         sendRequest(url, "POST", newdata, getAllTask, token);
//         nextIndex = currentIndex + 1;
//       } else {
//         console.log("enter Next part");
//       }
//     } else {
//       return;
//     }

//     setFocusedInput(nextIndex);
//     dispatch(setNextIndex(nextIndex));
//   };

//   // useEffect(() => {
//   //   arr[focus]?.focus();
//   // }, [focus]);

//   useEffect(() => {
//     dispatch(addRef(inputRefs.current[index]));
//   }, [index]);

//   let onBlurHandler = () => {
//     if (rowData[key] !== formData[key]) {
//       sendRequest(url, "POST", newdata, getAllTask, token);
//     }
//   };

//   return (
//     <div className="text-gray-500 text-[14px] flex w-full justify-center items-center">
//       {
//         <input
//           type="text"
//           className="w-full text-center h-full group hover:bg-gray-50 hover:shadow-lg"
//           name={key}
//           value={formData[key]}
//           // onKeyDown={handleArrowKey}
//           onChange={handleChange}
//           onBlur={onBlurHandler}
//           ref={(ref) => {
//             inputRefs.current[index] = ref;
//           }}
//         />
//       }
//     </div>
//   );
// };
// export default HTinlineEditing;

import React, { useState, useRef, useEffect, useCallback } from "react";
import useApiFetch from "../../../../../../../customHook/useApiFetch";

import { updateforRefresh,setRefreshing,addRef,setValidCode,setNextIndex, } from "../../../discount-group/_redux/DiscountGroupSlice";
import { setInputData } from "../../redux/htCodeSlice";
import { getKeyByCondition } from "../../../../_components/Functions/customeFunctions";
import { useDispatch, useSelector } from "react-redux";
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";

interface HTinlineEditingProps {
  data: any;
  rowData: {
    HT_CODE_ID: string;
    CODE: string;
    DESCRIPTION: string;
    ACTIVE_FLAG: string;
    TRANSPORATION_FEE: string;
    OVERHEADS: string;
    DUTY_LC_CODE: string;
    FOREX: string;
    USE_ID: string;
    CUS_ID: string;
    [key: string]: any;
  };
  index: number;
}

interface FormData {
  HT_CODE_ID: string;
  CODE: string;
  DESCRIPTION: string;
  ACTIVE_FLAG: string;
  TRANSPORATION_FEE: string;
  OVERHEADS: string;
  DUTY_LC_CODE: string;
  FOREX: string;
  USE_ID: string;
  CUS_ID: string | null;
  [key: string]: any;
}

interface SubmitData {
  USE_ID: string;
  CUS_ID: string | null;
  HT_CODE_ID: string;
  CODE: string;
  NAME?: string;
  DESCRIPTION: string;
  DUTY_LC_CODE: string;
  FOREX: string;
  TRANSPORATION_FEE: string;
  OVERHEADS: string;
  NOTES?: string;
  ACTIVE_FLAG: string;
}

const HTinlineEditing: React.FC<HTinlineEditingProps> = ({ data, rowData, index }) => {
  // Redux state selectors with types
  const arr = useSelector((state: any) => state.htCodeSlice.refArray);
  const focus = useSelector((state: any) => state.htCodeSlice.nextFocus);
  const username = useSelector((state: any) => state.htCodeSlice.username);
  const userID = useSelector((state: any) => state.htCodeSlice.user_ID);
  const token = useSelector((state: any) => state.user.tokenSession);
  const refresh = useSelector((state: any) => state.htCodeSlice.refresh);
  const inputData = useSelector((state: any) => state.htCodeSlice.inputData);
  const dispatch = useDispatch();

  // Derived values
  const key = getKeyByCondition(rowData, data) as string;
  const [error, sendRequest] = useApiFetch();
  const url = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}Administration/PostHarmonizedTarrifCode`;

  // Local state with types
  const [focusedInput, setFocusedInput] = useState<number | null>(null);
  const [disable, setDisable] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormData>({
    HT_CODE_ID: rowData.HT_CODE_ID,
    CODE: rowData.CODE,
    DESCRIPTION: rowData.DESCRIPTION,
    ACTIVE_FLAG: rowData.ACTIVE_FLAG,
    TRANSPORATION_FEE: rowData.TRANSPORATION_FEE,
    OVERHEADS: rowData.OVERHEADS,
    DUTY_LC_CODE: rowData.DUTY_LC_CODE,
    FOREX: rowData.FOREX,
    USE_ID: rowData.USE_ID,
    CUS_ID: rowData.CUS_ID,
  });

  // Refs
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [click, setClick] = useState<number>(0);
  const [current, setCurrent] = useState<any>();

  // Memoized submit data
  const submitData = useCallback((): SubmitData => ({
    USE_ID: formData.USE_ID,
    CUS_ID: formData?.CUS_ID || null,
    HT_CODE_ID: formData.HT_CODE_ID,
    CODE: formData.CODE,
    NAME: formData.NAME,
    DESCRIPTION: formData.DESCRIPTION,
    DUTY_LC_CODE: formData.DUTY_LC_CODE,
    FOREX: formData.FOREX,
    TRANSPORATION_FEE: formData.TRANSPORATION_FEE || "",
    OVERHEADS: formData.OVERHEADS,
    NOTES: formData.NOTES,
    ACTIVE_FLAG: formData.ACTIVE_FLAG.toUpperCase(),
  }), [formData]);

  // API request configuration
  const newdata = useCallback(() => ({
    data: submitData(),
    action: "Administration",
    method: "PostHarmonizedTarrifCode",
    username: "admin",
    type: "rpc",
    tid: "144",
  }), [submitData]);

  // API response handler
  const getAllTask = useCallback((data: any) => {
    if (data?.CODE === "SUCCESS") {
      dispatch(setRefreshing(true));
    }
  }, [dispatch]);

  // Event handlers
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = useCallback(() => {
    if (rowData[key] !== formData[key]) {
      sendRequest(url, "POST", newdata(), getAllTask, token);
    }
  }, [rowData, formData, key, sendRequest, url, newdata, getAllTask, token]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const maxColumns = 3;
    const maxRows = Math.floor(arr.length / maxColumns);
    let currentIndex = focus;
    let nextIndex: number | undefined;

    switch (e.key) {
      case "ArrowLeft":
        if (currentIndex > 0) {
          e.preventDefault();
          nextIndex = currentIndex - 1;
        }
        break;
      case "ArrowRight":
        if (currentIndex < arr.length - 1) {
          e.preventDefault();
          nextIndex = currentIndex + 1;
        }
        break;
      case "ArrowUp":
        if (currentIndex >= maxColumns) {
          nextIndex = currentIndex - maxColumns;
        }
        break;
      case "ArrowDown":
        if (currentIndex < arr.length - maxColumns) {
          nextIndex = currentIndex + maxColumns;
        }
        break;
      case "Enter":
      case "Tab":
        e.preventDefault();
        handleSubmit();
        nextIndex = currentIndex + 1;
        break;
      default:
        return;
    }

    if (nextIndex !== undefined) {
      setFocusedInput(nextIndex);
      dispatch(setNextIndex(nextIndex));
    }
  };

  // Effects
  useEffect(() => {
    const handleControlKey = (event: KeyboardEvent) => {
      if (event.key === "Control") {
        setFocusedInput(0);
        dispatch(setNextIndex(0));
      }
    };

    window.addEventListener("keydown", handleControlKey);
    return () => window.removeEventListener("keydown", handleControlKey);
  }, [dispatch]);

  useEffect(() => {
    // Only update Redux when necessary
    if (JSON.stringify(inputData) !== JSON.stringify(formData)) {
      dispatch(setInputData(formData as any));
    }
  }, [formData, dispatch]);

  useEffect(() => {
    if (inputRefs.current[index]) {
      dispatch(addRef(inputRefs.current[index]));
    }
  }, [index, dispatch]);

  return (
    <div className="text-gray-500 text-[14px] flex w-full justify-center items-center">
      <input
        type="text"
        className="w-full text-center h-full group hover:bg-gray-50 hover:shadow-lg"
        name={key}
        value={formData[key] || ""}
        onKeyDown={handleKeyDown}
        onChange={handleChange}
        onBlur={handleSubmit}
        ref={(ref) => {
          inputRefs.current[index] = ref;
        }}
      />
    </div>
  );
};

export default HTinlineEditing;