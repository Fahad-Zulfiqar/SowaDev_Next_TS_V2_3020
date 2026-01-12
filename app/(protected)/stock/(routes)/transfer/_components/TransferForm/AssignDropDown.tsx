import React from "react";
import { useDispatch, useSelector } from "react-redux";
import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import { UpdateUserId } from "../../redux/TransferSlice";

interface User {
  USE_ID: string;
  USERNAME: string;
}

interface TransferForm {
  USE_ID_PREPARED_BY: string;
}

interface State {
  TransferSlice: {
    userList: User[];
    TransferForm: TransferForm[];
  };
}

interface DropdownProps {
  options: User[];
  optionKey1: string;
  optionKey2: string;
  onSelectedOptionChanged: (option: User) => void;
  placeholder: string;
  inputClassName: string;
  dropdownClassName: string;
  customFocusKey: string;
  isDisabled: boolean;
  onClearInputValue: boolean;
  onHandleFocus: () => void;
  onDefaultInput: string | undefined;
  onHandleBlur: () => void;
  isCreateOption: boolean;
}

const AssignDropDown: React.FC = () => {
  const userList: User[] = useSelector((state: State) => state.TransferSlice.userList);
  const TransferForm: TransferForm = useSelector((state: State) => state.TransferSlice.TransferForm[0]);
  const dispatch = useDispatch();

  const handleSelectedOptionChange = (option: any) => {
    dispatch(UpdateUserId(option.USE_ID));
  };

  const getUser = userList.find((item) => item.USE_ID === TransferForm?.USE_ID_PREPARED_BY);

  const handleOnFocus = () => {
    // console.log('log focus');
  };

  const handleOnBlur = () => {
    // console.log('log blur');
  };

  return (
    <div>
<Dropdown
  options={userList}
  optionKey1="USERNAME"
  optionKey2="USE_ID"
  showValue="" // add this prop
  onSelectedOptionChanged={handleSelectedOptionChange}
  onNewOption={() => {}} // add this prop
  placeholder="+ Add User"
  inputClassName="focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
  dropdownClassName="bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400"
  customFocusKey="w"
  isDisabled={false}
  onClearInputValue={false}
  onHandleFocus={handleOnFocus}
  onDefaultInput={getUser?.USERNAME}
  onHandleBlur={handleOnBlur}
  ref={null} 
  onClearValue={() => {}} 
  isCreateOption={false}
/>    </div>
  );
};

export default AssignDropDown;