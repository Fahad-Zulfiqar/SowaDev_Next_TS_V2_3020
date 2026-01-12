"use client";
import React, { useState, ChangeEvent, KeyboardEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { setRefreshing } from "../../redux/taxSlice";
import {
  ItemMaster,
  Administration,
} from "../../../../../../../components/misc/pureComponents/constants/apiConstant";

interface TaxAddProps {}

const TaxAdd: React.FC<TaxAddProps> = () => {
  const [enabled, setEnabled] = useState<boolean>(false);
  const [addTax, setAddTax] = useState<string>("");
  const [code, setCode] = useState<string | null>(null);
  const [error, sendRequest] = useApiFetch();
  const username = useSelector((state: any) => state.tax.username);
  const userID = useSelector((state: any) => state.tax.user_ID);

  const url =
    process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL + "ItemMaster/GetCodeUniqueValidation";
  const codeUrl =
    process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL +
    "InventoryWeb/GetCodeUniqueValidation";
  const dispatch = useDispatch();

  const payload = {
    action: "ItemMaster",
    data: {
      SEARCH: "",
      ORDER: "CODE ASC",
      RNUM_FROM: 1,
      RNUM_TO: 25,
      PROSTA_ID: "",
      PROSTATAX_ID: "",
      ACTIVE_FLAG: "Y",
    },
    method: "GetCodeUniqueValidation",
    tid: "144",
    type: "rpc",
    username: "SALES",
  };

  const token =
    typeof localStorage !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;

  const getCode = (data: any) => {
    setCode(data?.Result[0]?.VALIDATION_RESULT || null);
  };

  const getAllTask = (data: any) => {
    if (data?.CODE === "SUCCESS") {
      dispatch(setRefreshing(true));
      setAddTax("");
    }
  };

  const clickHandler = () => {
    setEnabled(true);
  };

  const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const validCodePayload = {
      data: {
        TYPE: "TAX_CODE",
        CODE: e.target.value.toString(),
      },
      action: "InventoryWeb",
      method: "GetCodeUniqueValidation",
      username: "admin",
      type: "rpc",
      tid: "144",
    };
    setAddTax(e.target.value);
    sendRequest(codeUrl, "POST", validCodePayload, getCode, token);
  };

  const blurHandler = () => {
    if (addTax && code === "TRUE") {
      sendRequest(url, "POST", payload, getAllTask, token);
    }
  };

  const keyDownHandler = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && addTax && code === "TRUE") {
      sendRequest(url, "POST", payload, getAllTask, token);
    }
  };

  return (
    <div>
      {enabled ? (
        <input
          placeholder="New Tax"
          className={`w-full h-7 text-center ${
            code === "FALSE" ? "outline outline-2 outline-red-500" : ""
          }`}
          value={addTax}
          onKeyDown={keyDownHandler}
          onChange={changeHandler}
          onBlur={blurHandler}
          autoFocus
        />
      ) : (
        <button className="w-full h-7 text-center" onClick={clickHandler}>
          Add Tax+
        </button>
      )}
    </div>
  );
};

export default TaxAdd;
