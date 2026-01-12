import React, { useState, useRef, useEffect, KeyboardEvent, ChangeEvent } from "react";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { useDispatch, useSelector } from "react-redux";
import {
  addRef,
  setNextIndex,
  setInputData,
  setRefreshing,
} from "../../redux/taxSlice";
import { getKeyByCondition } from "../../../../_components/Functions/customeFunctions";
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant"
interface FormData {
  [key: string]: any;
  TAX_ID: any;
  TAX_CODE: any;
  CODE: any;
  DESCRIPTION: any;
  ACTIVE_FLAG: any;
  NOTES: string;
  SEQ_NUMBER: string;
  TAX_PERCENTAGE_RATE: any;
  USE_ID: any;
  CUS_ID: null;
}
interface InlineEditInputProps {
  data: any;
  rowData: any;
  index: number;
}

const InlineEditInput: React.FC<InlineEditInputProps> = ({ data, rowData, index }) => {
  const [focusedInput, setFocusedInput] = useState<number | undefined>();
  const arr = useSelector((state: any) => state.tax.refArray);
  const focus = useSelector((state: any) => state.tax.nextFocus);
  const username = useSelector((state: any) => state.tax.username);
  const userID = useSelector((state: any) => state.tax.user_ID);
  const inputData = useSelector((state: any) => state.tax.inputData);
  const accessToken = useSelector((state: any) => state.user.tokenSession);

  const key = getKeyByCondition(rowData, data);
  const [error, sendRequest] = useApiFetch();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    TAX_ID: rowData.TAX_ID,
    TAX_CODE: rowData.TAX_CODE,
    CODE: rowData.TAX_CODE,
    DESCRIPTION: rowData.DESCRIPTION,
    ACTIVE_FLAG: rowData.ACTIVE_FLAG,
    NOTES: "",
    SEQ_NUMBER: "",
    TAX_PERCENTAGE_RATE: rowData.TAX_PERCENTAGE_RATE,
    USE_ID: userID,
    CUS_ID: null,
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    console.log(name, value);

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    dispatch(setInputData(formData));
    console.log("redux state", inputData, "localState", formData);
  }, [formData, dispatch]);

  const submitData = {
    TAX_ID: formData.TAX_ID,
    CODE: formData.TAX_CODE,
    DESCRIPTION: formData.DESCRIPTION,
    ACTIVE_FLAG: formData.ACTIVE_FLAG.toUpperCase(),
    NOTES: "",
    SEQ_NUMBER: "",
    TAX_PERCENTAGE_RATE: formData.TAX_PERCENTAGE_RATE,
    USE_ID: userID,
    CUS_ID: null,
  };

  const newdata = {
    data: submitData,
    action: "Administration",
    method: "PostTaxes",
    username: username,
    type: "rpc",
    tid: "144",
  };

  const getAllTask = (data: any) => {
    if (data?.CODE === "SUCCESS") {
      dispatch(setRefreshing(true));
    }
  };

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const keyPressed = event.key;

      if (keyPressed === "Control") {
        setFocusedInput(0);
        dispatch(setNextIndex(0));
      }
    };

    window.addEventListener("keydown", handleKeyDown as any);

    return () => {
      window.removeEventListener("keydown", handleKeyDown as any);
    };
  }, [dispatch]);

  const handleArrowKey = (e: KeyboardEvent<HTMLInputElement>) => {
    const maxColumns = 3;
    const maxRows = Math.floor(arr.length / maxColumns);
    let currentIndex = focus;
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
      if (key !== null && key in rowData && key in formData && rowData[key as keyof typeof rowData] !== formData[key as keyof typeof formData]) {

        

        sendRequest(
          Administration.PostTaxes,
          "POST",
          newdata,
          getAllTask,
          accessToken
        );
        nextIndex = currentIndex + 1;
      } else {
        console.log("enter Next part");
      }
    } else {
      return;
    }

    setFocusedInput(nextIndex);
    dispatch(setNextIndex(nextIndex));
  };

  useEffect(() => {
    arr[focus]?.focus();
  }, [focus, arr]);

  useEffect(() => {
    dispatch(addRef(inputRefs.current[index]));
  }, [index, dispatch]);

  const onBlurHandler = () => {
    if (key && rowData[key] !== formData[key as keyof typeof formData]) {
      sendRequest(
        Administration.PostTaxes,
        "POST",
        newdata,
        getAllTask,
        accessToken
      );
    }
  };
  return (
    <div className="text-gray-500 text-[14px] flex w-full justify-center items-center">
      <input
        type="text"
        className="w-full text-center h-full group hover:bg-gray-50 hover:shadow-lg"
        name={key ?? undefined}
        value={key !== null ? formData[key as keyof typeof formData] : undefined}
                onKeyDown={handleArrowKey}
        onChange={handleChange}
        onBlur={onBlurHandler}
        ref={(ref) => {
          inputRefs.current[index] = ref;
        }}
      />
    </div>
  );
};

export default InlineEditInput;
