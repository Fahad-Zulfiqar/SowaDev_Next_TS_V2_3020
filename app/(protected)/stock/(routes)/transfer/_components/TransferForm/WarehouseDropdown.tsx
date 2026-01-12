"use client";
import React, { useEffect, useState } from "react";
import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import { useDispatch, useSelector } from "react-redux";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import {
  setLocations,
  // setPhysicalCountDetails,
  setSelectedWarid,
  setTransferDetails,
  setTransferList,
  updateWarId,
} from "../../redux/TransferSlice";
import {
  Administration,
  PhysicalCount,
  Transfer,
} from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import VerifyModal from "../../../../../../../components/misc/pureComponents/modal/VerifyModal";

interface WarehouseDropdownProps {
  disable: boolean;
}
interface DropdownProps {
  options: any;
  optionKey1: any;
  optionKey2: any;
  showValue?: any; // Make this property optional
  onSelectedOptionChanged: any;
  onNewOption?: any; // Make this property optional
  placeholder: any;
  inputClassName: any;
  dropdownClassName: any;
  customFocusKey: any;
  // ...
}
const WarehouseDropdown: React.FC<WarehouseDropdownProps> = ({ disable }) => {
  let [error, sendRequest] = useApiFetch();
  const dispatch = useDispatch();
  const checkUpdatelist = useSelector((state: any) => state.TransferSlice.wareHouse);
  const TransferForm = useSelector((state: any) => state.TransferSlice.TransferForm[0]);
  const SelectedWarid = useSelector((state: any) => state.TransferSlice.SelectedWarid);
  const [selectedOption, setSelectedOption] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [initialSelectionMade, setInitialSelectionMade] = useState<boolean>(false);
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const handleOnFocus = () => {
    // console.log('log focus');
  };

  const handleOnBlur = () => {
    // console.log('log blur');
  };

  const transferList = (data: any) => {
    dispatch(setTransferList(data.Result));
  };

  useEffect(() => {
    if (initialSelectionMade && selectedOption !== null) {
      setIsModalOpen(true);
    }
  }, [initialSelectionMade, selectedOption]);

  const handleSelectedOptionChange = (option: any) => {
    setSelectedOption(option);

    if (!initialSelectionMade && selectedOption) {
      setInitialSelectionMade(true);
    }

    const autoTransferList = {
      data: {
        WAR_ID: option.WAR_ID,
      },
      action: "InventoryWeb",
      method: "GetAutoTransferDetailsList",
      type: "rpc",
      tid: "144",
    };

    sendRequest(
      Transfer.GetAutoTransferDetailsList,
      "POST",
      autoTransferList,
      transferList,
      token
    );

    if (!initialSelectionMade && !selectedOption) {
      dispatch(setSelectedWarid(option));
      dispatch(updateWarId(option));
    }
  };

  const handleVerifyCode = () => {
    if (initialSelectionMade) {
      dispatch(setSelectedWarid(selectedOption));
      dispatch(updateWarId(selectedOption));
      dispatch(setTransferDetails([]));
    }
    setIsModalOpen(false);
  };

  const warehouse = SelectedWarid?.WAREHOUSE;

  return (
    <div>
<Dropdown
  options={checkUpdatelist}
  optionKey1="WAREHOUSE"
  optionKey2="WAR_ID"
  onSelectedOptionChanged={handleSelectedOptionChange}
  placeholder="+ Add Warehouse"
  inputClassName=" focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
  dropdownClassName=" bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
  customFocusKey="w"
  isDisabled={disable}
  onClearInputValue={false}
  onHandleFocus={handleOnFocus}
  onHandleBlur={handleOnBlur}
  onDefaultInput={TransferForm?.INVENTORY_FROM}
  showValue={undefined}
  onNewOption={undefined}
  ref={undefined}
  onClearValue={undefined}
  isCreateOption={false}
/>
      {isModalOpen && (
        <VerifyModal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  cancle={"Cancel"}
  verify={"Ok"}
  msg="Products will be deleted, Do you wish to continue?"
  action={handleVerifyCode}
/>      )}
    </div>
  );
};

export default WarehouseDropdown;