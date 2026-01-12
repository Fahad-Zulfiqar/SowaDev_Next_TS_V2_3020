import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { GrExpand } from "react-icons/gr";
// import { setIsModalOpen, setPCIndex, setPhysicalCountDetails, setSelectedWarid, setSessionId } from "../../redux/CycleCountSlice";
import { setIsModalOpen, setPCIndex, setPhysicalCountDetails, setSelectedWarid, setSessionId }  from "../../redux/CycleCountSlice"
import { SessionManagement } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import Modal from  "../../../../../../../components/misc/pureComponents/modal/Modal"
// Define types for props
interface CycleCountFormOpenProps {
  index: {
    PHYCOU_ID: string;
    PC_NUMBER: string;
  };
}

const CycleCountFormOpen: React.FC<CycleCountFormOpenProps> = ({ index }) => {
  const dispatch = useDispatch();
  let [error, sendRequest] = useApiFetch();

  const [eMessage, setEMessage] = useState<string>("");
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false);

  const postSessionRes = (data: any) => {
    dispatch(setSessionId(data.Result));
    dispatch(setPhysicalCountDetails([]));
    dispatch(setSelectedWarid({}));
    dispatch(setPCIndex(index as any));
    dispatch(setIsModalOpen(true));
  };

  const accessToken =
    typeof localStorage !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;

  const getOpenSession = {
    action: "Inventory",
    data: {
      SOURCE_PK: index?.PHYCOU_ID.toString(),
      SOURCE_TABLE: "PHYSICAL_COUNT",
      LOGGED_IN_USER_ID: "2694",
    },
    method: "GetEditScreenSessions",
    tid: "144",
    type: "rpc",
    username: "admin",
  };

  const sessionPayload = {
    action: "Inventory",
    data: {
      EDISCRSES_ID: "",
      SOURCE_NO: index?.PC_NUMBER,
      SOURCE_PK: index?.PHYCOU_ID.toString(),
      SOURCE_TABLE: "PHYSICAL_COUNT",
      USE_ID: "2694",
    },
    method: "PostEditScreenSessions",
    tid: "144",
    type: "rpc",
    username: "admin",
  };

// Remove the redeclaration of sendRequest
// let sendRequest: ((url: any, method: any, payload: object, action: any, accessToken?: string, key?: string) => void) | undefined;

const getSessionRes = (data: any) => {
  if (data.Result.length === 0) {
    if (sendRequest) {
      sendRequest(
        SessionManagement.GetEditScreenSessions,
        "POST",
        null,
        getSessionRes,
        accessToken as null | undefined
      );    }
  } else {
    setEMessage(
      `Order # ${data.Result[0].SOURCE_NO}, session in use by admin.`
    );
    setIsErrorMessage(true);
  }
};

const handleOpenModal = () => {
  if (sendRequest) {
    sendRequest(
      SessionManagement.GetEditScreenSessions,
      "POST",
      null,
      getSessionRes,
      accessToken as null | undefined
    );  }
};  
return (
    <div className="ml-2">
      <div
        onClick={handleOpenModal}
        className="hidden items-center mr-2 group-hover:flex cursor-pointer"
      >
        <GrExpand className="mr-2" />
        Open
      </div>
      {isEMessage && (
        <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />
      )}
    </div>
  );
};

export default CycleCountFormOpen; 
