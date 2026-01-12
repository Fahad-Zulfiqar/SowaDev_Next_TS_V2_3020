import React, { useEffect, useState } from "react";
import Dropdown from "../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import { useDispatch, useSelector } from "react-redux";
import { UpdateUserId, readySubGridPayLoad, setAssignDrawer, setPhysicalCountDetails, setPhysicalCountForm, setRefresh } from "../redux/physicalCountSlice";
import useApiFetch from '../../../../../../customHook/useApiFetch';
import { PhysicalCount } from '../../../../../../components/misc/pureComponents/constants/apiConstant';
import NewButton from '../../../../../../components/misc/pureComponents/buttons/NewButton';
import Modal from "../../../../../../components/misc/pureComponents/modal/Modal";

interface User {
  USE_ID: string;
  USERNAME: string;
}

interface PhysicalCountForm {
  APPROVED_FLAG: string;
  PHYCOU_ID: string;
  USE_ID_PREPARED_BY: string;
}

interface RootState {
  physicalCount: {
    userList: User[];
    physicalCountForm: PhysicalCountForm[];
    subPayload: any; // Define your payload type
  };
}

const AssignDrawer = () => {
  const userList = useSelector((state: RootState) => state.physicalCount.userList);
  const physicalCountForm = useSelector(
    (state: RootState) => state.physicalCount.physicalCountForm[0]
  );
  const dispatch = useDispatch();
  const handleSelectedOptionChange = (option: any) => {
    dispatch(UpdateUserId(option.USE_ID));
  };
  

  const [isSend, setIsSend] = useState<boolean>(false);
  const [eMessage, setEMessage] = useState<string>("");
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false);
  let [error, sendRequest] = useApiFetch();

  const payload = useSelector((state:RootState) => state.physicalCount.subPayload);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const getDetail = (data:any) => {
    if (data.CODE == "SUCCESS") {
      dispatch(setRefresh(true));
      dispatch(setPhysicalCountForm([]));
      dispatch(setPhysicalCountDetails([]));
      dispatch(setAssignDrawer(false))
    }
  };

  const getForm = (data:any) => {
    if (data.CODE == "SUCCESS") {
      sendRequest(
        PhysicalCount.PostPhysicalCountDetail,
        "POST",
        payload.detailPayload,
        getDetail,
        token
      );
    }
  };

  useEffect(() => {
    if (isSend == true) {
      sendRequest(
        PhysicalCount.PostPhysicalCount,
        "POST",
        payload.formPayload,
        getForm,
        token
      );
    }
  }, [isSend]);

  const getUser = userList.find(
    (item) => item.USE_ID == physicalCountForm?.USE_ID_PREPARED_BY
  );
  const defaultUsername = getUser ? getUser.USERNAME : '';

  const handleOnFocus = () => {
    // // console.log('log focus');
  };
  const handleOnBlur = () => {
    // // console.log('log blur');
  };

  const onSubmit = () => {
    if(physicalCountForm.APPROVED_FLAG == "Y") {
        dispatch(readySubGridPayLoad({ id: physicalCountForm.PHYCOU_ID }));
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
          onSelectedOptionChanged={handleSelectedOptionChange}
          placeholder="+ Add User"
          inputClassName=" focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
          dropdownClassName=" bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
          // customFocusKey1="shiftKey"
          // customFocusKey2="Z"
          customFocusKey="w"
          isDisabled={false}
          onClearInputValue={false}
          onHandleFocus={handleOnFocus}
          onDefaultInput={defaultUsername}
          // showValue=""
          onHandleBlur={handleOnBlur}
          isCreateOption={false} showValue={undefined} onNewOption={undefined} ref={undefined} onClearValue={undefined}      />
      </div>
      {isEMessage && (
        <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />
      )}
    </div>
  );
};

export default AssignDrawer;
