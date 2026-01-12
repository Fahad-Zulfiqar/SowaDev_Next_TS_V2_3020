import React, { useEffect, useState } from "react";
import Dropdown from "../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import { useDispatch, useSelector } from "react-redux";
import { UpdateUserId, readySubGridPayLoad, setAssignDrawer, setRefresh } from "../redux/TransferSlice";
import useApiFetch from '../../../../../../customHook/useApiFetch';
import { PhysicalCount } from '../../../../../../components/misc/pureComponents/constants/apiConstant';
import NewButton from '../../../../../../components/misc/pureComponents/buttons/NewButton';
import Modal from "../../../../../../components/misc/pureComponents/modal/Modal";
import { setPhysicalCountForm } from "../../physical-count/redux/physicalCountSlice";
import { setPhysicalCountDetails } from "../../cycle-count/redux/CycleCountSlice";
interface AssignDrawerProps {
  // No props
}

const AssignDrawer: React.FC<AssignDrawerProps> = () => {
  const userList = useSelector((state: { TransferSlice: any }) => state.TransferSlice.userList);
  const TransferForm = useSelector(
    (state: { TransferSlice: { TransferForm: any[] } }) => state.TransferSlice.TransferForm[0]
  );
    const dispatch = useDispatch();
  const handleSelectedOptionChange = (option: any) => {
    dispatch(UpdateUserId(option.USE_ID));
  };

  const [isSend, setIsSend] = useState(false);
  const [eMessage, setEMessage] = useState("");
  const [isEMessage, setIsErrorMessage] = useState(false);
  let [error, sendRequest] = useApiFetch();

  const payload = useSelector((state: { TransferSlice: any }) => state.TransferSlice.subPayload);
  const token =
    typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const getDetail = (data: any) => {
    if (data.CODE == "SUCCESS") {
      dispatch(setRefresh(true));
      dispatch(setPhysicalCountForm([]));
      dispatch(setPhysicalCountDetails([]));
      dispatch(setAssignDrawer(false));
    }
  };

  const getForm = (data: any) => {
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
    (item: { USE_ID: string }) => item.USE_ID == TransferForm?.USE_ID_PREPARED_BY
  );
  const handleOnFocus = () => {
    // console.log('log focus');
  };
  const handleOnBlur = () => {
    // console.log('log blur');
  };

  const onSubmit = () => {
    if (TransferForm.APPROVED_FLAG == "Y") {
      dispatch(readySubGridPayLoad({ id: TransferForm.PHYCOU_ID }));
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
  customFocusKey="w"
  isDisabled={false}
  onClearInputValue={false}
  onHandleFocus={handleOnFocus}
  onDefaultInput={getUser?.USERNAME}
  onHandleBlur={handleOnBlur}
  isCreateOption={false}
  showValue={""} 
  onNewOption={() => {}}
  ref={null}
  onClearValue={() => {}}
/>      </div>
      {isEMessage && (
        <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />
      )}
    </div>
  );
};

export default AssignDrawer;