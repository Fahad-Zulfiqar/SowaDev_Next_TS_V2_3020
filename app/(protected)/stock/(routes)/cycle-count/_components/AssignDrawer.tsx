// import React, { useEffect, useState } from "react";
// import Dropdown from "./../../../../../../components/misc/pureComponents/dropdown/Dropdown";
// import { useDispatch, useSelector } from "react-redux";
// import { 
//   UpdateUserId, 
//   readySubGridPayLoad, 
//   setAssignDrawer, 
//   setPhysicalCountDetails, 
//   setPhysicalCountForm, 
//   setRefresh 
// } from "../redux/CycleCountSlice";
// import useApiFetch from './../../../../../../customHook/useApiFetch';
// import { PhysicalCount } from './../../../../../../components/misc/pureComponents/constants/apiConstant';
// import NewButton from './../../../../../../components/misc/pureComponents/buttons/NewButton';
// import Modal from "../../../../../../components/misc/pureComponents/modal/Modal";

// interface User {
//   USE_ID: string;
//   USERNAME: string;
// }

// interface CycleCountForm {
//   APPROVED_FLAG: string;
//   PHYCOU_ID: string;
//   USE_ID_PREPARED_BY: string;
// }

// interface State {
//   CycleCountSlice: {
//     userList: User[];
//     CycleCountForm: CycleCountForm[];
//     subPayload: any; 
//   };
// }

// const AssignDrawer: React.FC = () => {
//   const userList = useSelector((state: State) => state.CycleCountSlice.userList);
//   const CycleCountForm = useSelector((state: State) => state.CycleCountSlice.CycleCountForm[0]);
//   const dispatch = useDispatch();

//   const [isSend, setIsSend] = useState<boolean>(false);
//   const [eMessage, setEMessage] = useState<string>("");
//   const [isEMessage, setIsErrorMessage] = useState<boolean>(false);
//   const [error, sendRequest] = useApiFetch();

//   const payload = useSelector((state: State) => state.CycleCountSlice.subPayload);
//   const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : undefined; 

//   const getDetail = (data: { CODE: string }) => {
//     if (data.CODE === "SUCCESS") {
//       dispatch(setRefresh(true));
//       dispatch(setPhysicalCountForm([]));
//       dispatch(setPhysicalCountDetails([]));
//       dispatch(setAssignDrawer(false));
//     }
//   };

//   const getForm = (data: { CODE: string }) => {
//     if (data.CODE === "SUCCESS" && sendRequest) {
//       sendRequest(
//         PhysicalCount.PostPhysicalCountDetail,
//         "POST",
//         payload.detailPayload,
//         getDetail,
//         token !== null && token !== undefined ? null : token
//       );
//     }
//   };
  
//   useEffect(() => {
//     if (isSend && sendRequest) {
//       sendRequest(
//         PhysicalCount.PostPhysicalCount,
//         "POST",
//         payload.formPayload,
//         getForm,
//         token !== null && token !== undefined ? null : token
//       );
//     }
//   }, [isSend, sendRequest]);
//   const getUser = userList.find(
//     (item) => item.USE_ID === CycleCountForm?.USE_ID_PREPARED_BY
//   );

//   const handleSelectedOptionChange = (option: User) => {
//     dispatch(UpdateUserId(option.USE_ID));
//   };

//   const handleOnFocus = () => {
//   };

//   const handleOnBlur = () => {
//   };

//   const onSubmit = () => {
//     if (CycleCountForm.APPROVED_FLAG === "Y") {
//       dispatch(readySubGridPayLoad({ id: CycleCountForm.PHYCOU_ID }));
//       setIsSend(true);
//     } else {
//       setEMessage("Select warehouse");
//       setIsErrorMessage(true);
//     }
//   };

//   return (
//     <div className="flex flex-col">
//       <div className="mt-2">
//         <NewButton label="Apply" handleClick={onSubmit} />
//       </div>
//       <div className="w-[300px] border border-gray-300 rounded mt-2 ml-2 p-2">
//         <Dropdown
//           options={userList}
//           optionKey1="USERNAME"
//           optionKey2="USE_ID"
//           onSelectedOptionChanged={handleSelectedOptionChange}
//           placeholder="+ Add User"
//           inputClassName="focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
//           dropdownClassName="bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400"
//           customFocusKey="w"
//           isDisabled={false}
//           onClearInputValue={false}
//           onHandleFocus={handleOnFocus}
//           onDefaultInput={getUser?.USERNAME || ""}
//           onHandleBlur={handleOnBlur}
//           isCreateOption={false}
//           showValue={getUser?.USERNAME || ""}
//           onNewOption={() => {}}
//           onClearValue={() => {}}
//           forwardedRef={undefined} // Add this prop to satisfy the Dropdown component's requirements
//         />
//       </div>
//       {isEMessage && (
//         <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />
//       )}
//     </div>
//   );
// };

// export default AssignDrawer;
import React, { useEffect, useState } from "react";
import Dropdown from "./../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import { useDispatch, useSelector } from "react-redux";
// import { 
//   UpdateUserId, 
//   readySubGridPayLoad, 
//   setAssignDrawer, 
//   setPhysicalCountDetails, 
//   setPhysicalCountForm, 
//   setRefresh 
// } from "../redux/CycleCountSlice";
import   { 
  UpdateUserId, 
  readySubGridPayLoad, 
  setAssignDrawer, 
  setPhysicalCountDetails, 
  setPhysicalCountForm, 
  setRefresh 
} from "../redux/CycleCountSlice"
import useApiFetch from './../../../../../../customHook/useApiFetch';
import { PhysicalCount } from './../../../../../../components/misc/pureComponents/constants/apiConstant';
import NewButton from './../../../../../../components/misc/pureComponents/buttons/NewButton';
import Modal from "../../../../../../components/misc/pureComponents/modal/Modal";

interface User {
  USE_ID: string;
  USERNAME: string;
}

interface CycleCountForm {
  APPROVED_FLAG: string;
  PHYCOU_ID: string;
  USE_ID_PREPARED_BY: string;
}

const AssignDrawer: React.FC = () => {
  const dispatch = useDispatch();
  const RootState = useSelector((state: any) => state);

  const userList = RootState.CycleCountSlice?.userList ?? [];
  const CycleCountForm = RootState.CycleCountSlice?.CycleCountForm?.[0] ?? {};

  const [isSend, setIsSend] = useState<boolean>(false);
  const [eMessage, setEMessage] = useState<string>("");
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false);
  const [error, sendRequest] = useApiFetch();

  const payload = RootState.CycleCountSlice?.subPayload ?? {};
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : undefined; 

  const getDetail = (data: { CODE: string }) => {
    if (data.CODE === "SUCCESS") {
      dispatch(setRefresh(true));
      dispatch(setPhysicalCountForm([]));
      dispatch(setPhysicalCountDetails([]));
      dispatch(setAssignDrawer(false));
    }
  };

  const getForm = (data: { CODE: string }) => {
    if (data.CODE === "SUCCESS" && sendRequest) {
      sendRequest(
        PhysicalCount.PostPhysicalCountDetail,
        "POST",
        payload?.detailPayload,
        getDetail,
        token !== null && token !== undefined ? null : token
      );
    }
  };
  
  useEffect(() => {
    if (isSend && sendRequest) {
      sendRequest(
        PhysicalCount.PostPhysicalCount,
        "POST",
        payload?.formPayload,
        getForm,
        token !== null && token !== undefined ? null : token
      );
    }
  }, [isSend, sendRequest]);
  const getUser = userList.find(
    (item: User) => item.USE_ID === CycleCountForm?.USE_ID_PREPARED_BY
  );
  const handleSelectedOptionChange = (option: User) => {
    dispatch(UpdateUserId(option.USE_ID));
  };

  const handleOnFocus = () => {
  };

  const handleOnBlur = () => {
  };

  const onSubmit = () => {
    if (CycleCountForm.APPROVED_FLAG === "Y") {
      dispatch(readySubGridPayLoad({ id: CycleCountForm.PHYCOU_ID }));
      setIsSend(true);
    } else {
      setEMessage("Select warehouse");
      setIsErrorMessage(true);
    }
  };

  return (
    <div className="flex flex-col">
      <div className="mt-2">
        <NewButton label="Apply" handleClick={onSubmit} />
      </div>
      <div className="w-[300px] border border-gray-300 rounded mt-2 ml-2 p-2">
        <Dropdown
          options={userList}
          optionKey1="USERNAME"
          optionKey2="USE_ID"
          onSelectedOptionChanged={handleSelectedOptionChange as any}
          placeholder="+ Add User"
          inputClassName="focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
          dropdownClassName="bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400"
          customFocusKey="w"
          isDisabled={false}
          onClearInputValue={false}
          onHandleFocus={handleOnFocus}
          onDefaultInput={getUser?.USERNAME || ""}
          onHandleBlur={handleOnBlur}
          isCreateOption={false}
          showValue={getUser?.USERNAME || ""}
          onNewOption={() => {}}
          onClearValue={() => {}}
          // forwardedRef={undefined} // Add this prop to satisfy the Dropdown component's requirements
        />
      </div>
      {isEMessage && (
        <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />
      )}
    </div>
  );
};

export default AssignDrawer