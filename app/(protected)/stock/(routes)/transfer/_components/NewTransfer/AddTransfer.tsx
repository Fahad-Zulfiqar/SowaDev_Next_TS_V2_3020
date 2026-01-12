import React, { useState, useEffect, useRef, FC } from "react";
import { useSelector, useDispatch } from "react-redux";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import Modal from "../../../../../../../components/misc/pureComponents/modal/Modal";
import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import {
  addCycleCountDetails,
  addTransferDetails,
} from "../../redux/TransferSlice";
import {
  PhysicalCount,
  Transfer,
} from "../../../../../../../components/misc/pureComponents/constants/apiConstant";

// Define types for props
interface AddTransferProps {
  title: string;
  id: string | number;
}

// Define types for Redux state
interface RootState {
  TransferSlice: {
    SelectedWarid: Record<string, any>;
    transferList: Array<{ PART_CODE: string; PAR_CODE: string }>;
    transferDetails: Array<{ PART_CODE: string }>;
    TransferForm: any;
  };
}

// Define types for dropdown options
interface DropdownOption {
  PART_CODE: string;
  PAR_CODE: string;
  WAR_ID?: string;
}

const AddTransfer: FC<AddTransferProps> = ({ title, id }) => {
  const [zero, setZero] = useState<boolean>(false);
  const [eMessage, setEMessage] = useState<string>("");
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false);
  const [error, sendRequest] = useApiFetch();
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const dispatch = useDispatch();
  const SelectedWarid = useSelector(
    (state: RootState) => state.TransferSlice.SelectedWarid
  );
  const transferList = useSelector(
    (state: RootState) => state.TransferSlice.transferList
  );
  const transferDetails = useSelector(
    (state: RootState) => state.TransferSlice.transferDetails
  );
  const TransferForm = useSelector(
    (state: RootState) => state.TransferSlice.TransferForm
  );
  const token =
    typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const getDetail = (data: { Result: any }) => {
    dispatch(addTransferDetails(data.Result));
  };

const handleSelectedOptionChange = (option: any) => {
  const getDetailPayload = {
    data: {
      WAR_ID: option.WAR_ID,
      PAR_ID: option.PAR_CODE, // Changed from option.PAR_ID to option.PAR_CODE
    },
    action: "InventoryWeb",
    method: "GetAutoTransferDetailsList",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  sendRequest(
    Transfer.GetAutoTransferDetailsList,
    "POST",
    getDetailPayload,
    getDetail,
    token
  );
};
  const handleOnFocus = () => {
    // dispatch(getFocused({ title: "Items", focus: true }));
  };

  const handleOnBlur = () => {
    // dispatch(getFocused({ title: "Items", focus: false }));
  };

  const getAvailableOptions = (): DropdownOption[] => {
    return transferList.filter((item) => {
      return !transferDetails?.some(
        (selectedItem) => selectedItem.PART_CODE === item.PAR_CODE
      );
    });
  };

  const availableLotList = getAvailableOptions();

  return (
    <div className="m-2">
      {Object.keys(SelectedWarid).length !== 0 ? (
        <Dropdown
  options={availableLotList}
  optionKey1="PART_CODE"
  optionKey2="PART_CODE"
  showValue=""
  onSelectedOptionChanged={handleSelectedOptionChange}
  onNewOption={() => console.log("New option selected")}
  placeholder={`+ Add Item`}
  inputClassName="w-full focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
  dropdownClassName="w-[340px] bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 text-left"
  customFocusKey="p"
  isDisabled={Object.keys(SelectedWarid).length === 0}
  onClearInputValue={true}
  onHandleFocus={handleOnFocus}
  onHandleBlur={handleOnBlur}
  onDefaultInput=""
  ref={()=>{}}
  onClearValue={() => console.log("Clear value clicked")}
  isCreateOption={false}
/>      ) : (
        <span className="line-through text-gray-400">+ Add Item</span>
      )}
    </div>
  );
};

export default AddTransfer;
