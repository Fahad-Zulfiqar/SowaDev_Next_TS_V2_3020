import React, { useState, useRef, useEffect } from "react";
import useApiFetch from "../../../../../../customHook/useApiFetch";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../../../redux/store";
import {

  addRef,
  setNextIndex,
  setRefresh,
  setInputData,
} from "../redux/SliceShiping";
import { getKeyByCondition } from "../../../_components/Functions/customeFunctions";
import { InlineEditInputProps, FormData } from "../types/ShippingBoxTypes";

const InlineEditInput: React.FC<InlineEditInputProps> = ({ data, rowData, index }) => {
  // let arr = useSelector((state: RootState) => state.SliceShiping.refArray);
  let arr = useSelector((state: RootState) => state.SliceShiping.refArray) as (HTMLInputElement | null)[];
  let focus = useSelector((state: RootState) => state.SliceShiping.nextFocus);
  // let token = useSelector((state: RootState) => state.SliceShiping.token);
  let refresh = useSelector((state: RootState) => state.SliceShiping.Refresh);
  let inputData = useSelector((state: RootState) => state.SliceShiping.inputData);
  let key = getKeyByCondition(rowData, data);
  let [error, sendRequest] = useApiFetch();
  const dispatch = useDispatch();
  let url =
    process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL +
    "Administration/PostShippingBox";

  // const [focusedInput, setFocusedInput] = useState(null);
  const [focusedInput, setFocusedInput] = useState<number | null>(null);
  const [disable, setDisable] = useState(false);
  const [accessToken, setAccessToken] = useState();
  const [formData, setFormData] = useState<FormData>({
    SHIBOX_ID: rowData.SHIBOX_ID,
    CODE: rowData?.CODE,
    DIMENSION_L: rowData?.DIMENSION_L,
    DIMENSION_W: rowData?.DIMENSION_W,
    DIMENSION_H: rowData?.DIMENSION_H,
    WEIGHT: rowData?.WEIGHT,
    NOTES: rowData?.NOTES,
    ACTIVE_FLAG: rowData?.ACTIVE_FLAG,
    USE_ID: 2694,
    DIMENSIONS_UNIT: rowData?.DIMENSIONS_UNIT,
    WEIGHT_UNIT: rowData?.WEIGHT_UNIT,
  });

  let handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    console.log(name, value);

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    dispatch(setInputData(formData));
    console.log("redux state", inputData, "localState", formData);
  }, [formData, dispatch]);

  let submitData = {
    SHIBOX_ID: formData.SHIBOX_ID,
    CODE: formData.CODE,
    DIMENSION_L: formData.DIMENSION_L,
    DIMENSION_W: formData.DIMENSION_W,
    DIMENSION_H: formData.DIMENSION_H,
    WEIGHT: formData.WEIGHT,
    NOTES: formData.NOTES,
    ACTIVE_FLAG: formData.ACTIVE_FLAG,
    USE_ID: 2694,
    DIMENSIONS_UNIT: formData.DIMENSIONS_UNIT,
    WEIGHT_UNIT: formData.WEIGHT_UNIT,
  };

  //console.log(submitData)
  useEffect(() => {
    const Token =
      typeof localStorage !== "undefined"
        ? localStorage.getItem("tokenSession")
        : null;
    setAccessToken(accessToken);
  }, []);
  let newdata = {
    data: submitData,
    action: "Administration",
    method: "PostShippingBox",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  let getAllTask = (data: any) => {
    // console.log(data);
    dispatch(setRefresh(!refresh));
  };

  // const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  // const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [click, setClick] = useState(0);
  const [current, setCurrent] = useState();
  //const [counter, setCounter] = useState(0);

  // useEffect(() => {
  //   const handleKeyDown = (event) => {
  //     // Access information about the key pressed
  //     const keyPressed = event.key;

  //     const keyCode = event.keyCode;

  //     if (keyPressed === 'Control') {
  //       // Ctrl+Shift are pressed
  //       console.log('Ctrl+Shift pressed');
  //       setCounter(counter + 1);
  //       //setFocusedInput(0);
  //       dispatch(setFocusedInput({value:0}))
  //     }

  //   };

  //   window.addEventListener('keydown', handleKeyDown);

  //   return () => {
  //     window.removeEventListener('keydown', handleKeyDown);
  //   };
  // }, [counter, focusedInput]);

  window.addEventListener("keydown", function (event) {
    // Access information about the key pressed
    const keyPressed = event.key;
    //console.log(keyPressed,counter)
    const keyCode = event.keyCode;

    if (keyPressed === "Control") {
      // Ctrl+Shift are pressed
      //  console.log("Ctrl+Shift pressed");

      setFocusedInput(null);
      dispatch(setNextIndex(0));
    }
  });

  // const handleArrowKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
  //   //console.log(`handleArrowKey`,e.key);
  //   const maxColumns = 3;
  //   const maxRows = Math.floor(arr.length / maxColumns);
  //   let currentIndex = focus;
  //   let nextIndex;

  //   if (e.key === "ArrowLeft" && currentIndex > 0) {
  //     e.preventDefault();

  //     nextIndex = currentIndex - 1;
  //   } else if (e.key === "ArrowRight" && currentIndex < arr.length - 1) {
  //     e.preventDefault();
  //     nextIndex = currentIndex + 1;
  //   } else if (e.key === "ArrowUp" && currentIndex >= maxColumns) {
  //     nextIndex = currentIndex - maxColumns;
  //   } else if (
  //     e.key === "ArrowDown" &&
  //     currentIndex < arr.length - maxColumns
  //   ) {
  //     nextIndex = currentIndex + maxColumns;
  //   } else if (e.key === "Enter") {
  //     if (key && rowData[key] !== formData[key]) {
  //       sendRequest(url, "POST", newdata, getAllTask, accessToken);
  //       nextIndex = currentIndex + 1;
  //     } else {
  //       console.log("enter Next part");
  //     }
  //   } else {
  //     return;
  //   }

  //   setFocusedInput(nextIndex);
  //   dispatch(setNextIndex(nextIndex));
  // };

  const handleArrowKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const maxColumns = 3;
    const maxRows = Math.floor(arr.length / maxColumns);
    let currentIndex = focus ?? 0; // Provide default value if null
    let nextIndex: number | undefined;

    if (e.key === "ArrowLeft" && currentIndex > 0) {
        e.preventDefault();
        nextIndex = currentIndex - 1;
    } else if (e.key === "ArrowRight" && currentIndex < arr.length - 1) {
        e.preventDefault();
        nextIndex = currentIndex + 1;
    } else if (e.key === "ArrowUp" && currentIndex >= maxColumns) {
        nextIndex = currentIndex - maxColumns;
    } else if (e.key === "ArrowDown" && currentIndex < arr.length - maxColumns) {
        nextIndex = currentIndex + maxColumns;
    } else if (e.key === "Enter") {
        if (key && rowData[key] !== formData[key]) {
            sendRequest(url, "POST", newdata, getAllTask, accessToken);
            nextIndex = currentIndex + 1;
        } else {
            console.log("enter Next part");
        }
    } else {
        return;
    }

    if (nextIndex !== undefined) {
        setFocusedInput(nextIndex);
        dispatch(setNextIndex(nextIndex));
    }
};

  // useEffect(() => {
  //   // inputRefs.current[focusedInput]?.focus();
  //   arr[focus]?.focus();
  // }, [focus]);

  useEffect(() => {
    if (focus !== null && arr[focus]) {
        arr[focus]?.focus();
    }
}, [focus]);

  // useEffect(() => {
  //   (ref) => {
  //     inputRefs.current[index] = ref;
  //   };
  // }, [index]);

  useEffect(() => {
    dispatch(addRef(inputRefs.current[index]));
  }, [index]);

  let onBlurHandler = () => {
    if (key && rowData[key] !== formData[key]) {
      sendRequest(url, "POST", newdata, getAllTask, accessToken);
    }
  };
  //console.log(formData);

  return (
    <div className="text-gray-500 text-[14px] flex w-full justify-center items-center">
      {key && (
        <input
          type="text"
          className="w-full text-center h-full group hover:bg-gray-50 hover:shadow-lg"
          name={key}
          value={formData[key]}
          onKeyDown={handleArrowKey}
          onChange={handleChange}
          onBlur={onBlurHandler}
          ref={(ref) => {
            inputRefs.current[index] = ref;
          }}
        />
      )
      }
    </div>
  );
};

export default InlineEditInput;
