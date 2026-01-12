import React from "react";
import { useDispatch, useSelector } from "react-redux";
import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
// import { UpdateUserId } from "../../redux/CycleCountSlice";
import { UpdateUserId } from "../../redux/CycleCountSlice";
// Define types for the component's props
interface AssignDropDownProps {
  // You can define any additional props if needed
}

const AssignDropDown: React.FC<AssignDropDownProps> = () => {
  const userList = useSelector((state: any) => state.CycleCountSlice.userList); // Define a more specific type if possible
  const CycleCountForm = useSelector((state: any) => state.CycleCountSlice.CycleCountForm[0]);
  const dispatch = useDispatch();

  const handleSelectedOptionChange = (option: { USE_ID: string }) => {
    dispatch(UpdateUserId(option.USE_ID));
  };

  const getUser = userList.find((item: { USE_ID: string }) => item.USE_ID === CycleCountForm?.USE_ID_PREPARED_BY);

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
  onSelectedOptionChanged={handleSelectedOptionChange as any}
  placeholder="+ Add User"
  inputClassName="focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
  dropdownClassName="bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400"
  customFocusKey="w"
  isDisabled={false}
  onClearInputValue={false}
  onHandleFocus={handleOnFocus}
  onDefaultInput={getUser?.USERNAME}
  onHandleBlur={handleOnBlur}
  isCreateOption={false}
  showValue={""} // Add this prop
  onNewOption={() => {}} // Add this prop
  // forwardedRef={null} // Add this prop
  onClearValue={() => {}} // Add this prop
/>    </div>
  );
};

export default AssignDropDown; 