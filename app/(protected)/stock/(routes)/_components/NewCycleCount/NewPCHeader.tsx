import React, { useEffect, useRef, useState } from "react";
// import NewButton from "../../../../../../../components/misc/pureComponents/buttons/NewButton";
import NewButton from "../../../../../../components/misc/pureComponents/buttons/NewButton";
import WarehouseDropdown from "../CycleCountForm/WarehouseDropdown";
// import {
//   newFormPayload,
//   setNewModal,
//   updatePCId,
//   newDetailPayload,
//   setRefresh
// } from "../../redux/CycleCountSlice";
// import {
//   newFormPayload,
//   setNewModal,
//   updatePCId,
//   newDetailPayload,
//   setRefresh
// } from "../../redux/CycleCountSlice" 
import  {
  newFormPayload,
  setNewModal,
  updatePCId,
  newDetailPayload,
  setRefresh
} from "../../redux/CycleCountSlice"
import useApiFetch from "../../../../../../customHook/useApiFetch";
import { useDispatch, useSelector } from "react-redux";
// import { PhysicalCount } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { PhysicalCount } from "../../../../../../components/misc/pureComponents/constants/apiConstant";
// Define the structure of the state
interface RootState {
  CycleCountSlice: {
    newDetailPayload: any; // Replace 'any' with the actual type if known
    newFormPayload: any; // Replace 'any' with the actual type if known
  };
}

// Define the structure of the response data
interface ResponseData {
  Result: any; // Replace 'any' with the actual type if known
}

const NewPCHeader = () => {
  const dispatch = useDispatch();
  const [isSend, setIsSend] = useState<boolean>(false);
  const [isSendD, setIsSendD] = useState<boolean>(false);
  const [error, sendRequest] = useApiFetch();
  
  const DetailPayload = useSelector((state: RootState) => state.CycleCountSlice.newDetailPayload);
  const FormPayload = useSelector((state: RootState) => state.CycleCountSlice.newFormPayload);

  const token: string | null =
    typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const getDetail = (data: ResponseData) => {
    dispatch(setNewModal(false));
    dispatch(setRefresh(true));
  };

  const getForm = (data: ResponseData) => {
    dispatch(updatePCId(data.Result));
    dispatch(newDetailPayload(data.Result));
    setIsSendD(true);
  };

  useEffect(() => {
    if (isSend && sendRequest) {
      sendRequest(
        PhysicalCount.PostPhysicalCount,
        "POST",
        FormPayload,
        getForm,
        token === null ? null : undefined
      );
    }
  }, [isSend, sendRequest]);
  
  useEffect(() => {
    if (isSendD && sendRequest) {
      sendRequest(
        PhysicalCount.PostPhysicalCountDetail,
        "POST",
        DetailPayload,
        getDetail,
        token === null ? null : undefined
      );
    }
  }, [isSendD, sendRequest]);
  const postForm = () => {
    dispatch(newFormPayload({}));
    setIsSend(true);
  };

  const onApply = () => {
    postForm();
  };

  return (
    <div className="flex w-full justify-between px-2 bg-white py-2 mb-2 rounded-t-md">
      <div className="flex items-center">
        <NewButton label="Apply" handleClick={onApply} />
        <div className="border-b border-b-gray-300 border-l-green-400 border-l-4 py-1">
          <WarehouseDropdown disable={false} />
        </div>
      </div>
    </div>
  );
};

export default NewPCHeader;
