
import React, { useState, useRef, useEffect, ChangeEvent } from "react";
import useApiFetch from "../../../../../../../../customHook/useApiFetch";

import {
  setRefreshing,
  addRef,
  setNextIndex,
  setInputData
} from "../../../_redux/forexSlice";
// import { getKeyByCondition } from "../../../../../../../app/(protected)/settings/_components/Functions/customeFunctions";
import { getKeyByCondition } from "../../../../../_components/Functions/customeFunctions";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../../../../../redux/store";
import { Administration } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { ForexInlineEditingProps, FormDataType } from "../../../types/ForexTypes";


const ForexinlineEditing: React.FC<ForexInlineEditingProps> = ({ data, rowData, index }) => {
  let arr = useSelector((state: RootState) => state.ForexSlice.refArray);
  let focus = useSelector((state: RootState) => state.ForexSlice.nextFocus);
  let token = useSelector((state: RootState) => state.user.tokenSession);
  let inputData = useSelector((state: RootState) => state.ForexSlice.inputData);
  let key: string | null = getKeyByCondition(rowData, data);
  let [error, sendRequest] = useApiFetch();
  const dispatch = useDispatch();
  let url =
    process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL + "AdministrationWeb/PostAdmForexDetails";

  const [focusedInput, setFocusedInput] = useState<number | null>(null);
  const [disable, setDisable] = useState(false);

  const [formData, setFormData] = useState<FormDataType>({

    CONVERSION_VALUE: rowData?.CONVERSION_VALUE,
    CURRENCY: rowData?.CURRENCY,
    CURRENCY_CODE: rowData?.CURRENCY_CODE,
    DEFAULT_CHANNEL: rowData?.DEFAULT_CHANNEL,
    DEFAULT_CURRENC: rowData?.DEFAULT_CURRENC,
    DESCRIPTION: rowData.DESCRIPTION,
    EFFECTIVE_DATE: rowData?.EFFECTIVE_DATE,
    FOREXDET_ID: rowData?.FOREXDET_ID,
    FOREX_CODE: rowData?.FOREX_CODE,
    FOREX_NAME: rowData?.FOREX_NAME,
    USE_ID: rowData?.USE_ID,
    ACTIVE_FLAG: rowData?.ACTIVE_FLAG
  });

  let handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    console.log(name, value);

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    dispatch(setInputData(formData));
    console.log("redux state", inputData, "localState", formData);
  }, [formData, dispatch]);
  // htId,
  let submitData = {
    CONVERSION_VALUE: formData?.CONVERSION_VALUE,
    CURRENCY: formData?.CURRENCY,
    CURRENCY_CODE: formData?.CURRENCY_CODE,
    DEFAULT_CHANNEL: formData?.DEFAULT_CHANNEL,
    DEFAULT_CURRENC: formData?.DEFAULT_CURRENC,
    DESCRIPTION: formData.DESCRIPTION,
    EFFECTIVE_DATE: formData?.EFFECTIVE_DATE,
    FOREXDET_ID: formData?.FOREXDET_ID,
    FOREX_CODE: formData?.FOREX_CODE,
    FOREX_NAME: formData?.FOREX_NAME,
    USE_ID: formData?.USE_ID,
    ACTIVE_FLAG: formData?.ACTIVE_FLAG.toUpperCase()
  };

  //console.log(submitData)

  let newdata = {
    data: submitData,
    action: "AdministrationWeb",
    method: "PostAdmForexDetails",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  let getAllTask = (data: { CODE: string; }) => {
    if (data?.CODE === "SUCCESS") {
      dispatch(setRefreshing(true));
    }

  };

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [click, setClick] = useState(0);
  const [current, setCurrent] = useState();
  window.addEventListener("keydown", function (event) {
    // Access information about the key pressed
    const keyPressed = event.key;

    const keyCode = event.keyCode;

    if (keyPressed === "Control") {
      setFocusedInput(0);
      dispatch(setNextIndex(0));
    }
  });

  // const handleArrowKey = (e:ChangeEvent<HTMLInputElement>) => {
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
  //     if (rowData[key] !== formData[key]) {
  //       sendRequest(url, "POST", newdata, getAllTask, token);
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

  // useEffect(() => {
  //   arr[focus]?.focus();
  // }, [focus]);

  useEffect(() => {
    dispatch(addRef(inputRefs.current[index]));
  }, [index]);

  let onBlurHandler = () => {
    if (key && rowData[key] !== formData[key]) {
      sendRequest(url, "POST", newdata, getAllTask, token);
    }
  };

  return (
    <div className="text-gray-500 text-[14px] flex w-full justify-center items-center">
      {key && (
        <input
          type="text"
          className="w-full text-center h-full group hover:bg-gray-50 hover:shadow-lg"
          name={key}
          value={formData[key]}
          // onKeyDown={handleArrowKey}
          onChange={handleChange}
          onBlur={onBlurHandler}
          ref={(ref) => {
            inputRefs.current[index] = ref;
          }}
        />
      )}
    </div>
  );
};
export default ForexinlineEditing;