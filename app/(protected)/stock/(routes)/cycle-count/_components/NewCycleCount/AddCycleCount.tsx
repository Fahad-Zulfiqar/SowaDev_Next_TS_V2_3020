import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import Modal from "./../../../../../../../components/misc/pureComponents/modal/Modal";
import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
// import { addCycleCountDetails } from "../../redux/CycleCountSlice";
import { addCycleCountDetails } from "../../redux/CycleCountSlice";
import { PhysicalCount } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";

// Define types for props
interface AddCycleCountProps {
  title: string;
  id: string;
}

const AddCycleCount: React.FC<AddCycleCountProps> = ({ title, id }) => {
  const [zero, setZero] = useState<boolean>(false);
  const [eMessage, setEMessage] = useState<string>("");
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false);
  let [error, sendRequest] = useApiFetch();
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const dispatch = useDispatch();
  
  const SelectedWarid = useSelector((state: any) => state.CycleCountSlice.SelectedWarid); // Replace 'any' with the actual type if known
  const transferList = useSelector((state: any) => state.CycleCountSlice.transferList); // Replace 'any' with the actual type if known
  const physicalCountDetails = useSelector((state: any) => state.CycleCountSlice.physicalCountDetails); // Replace 'any' with the actual type if known

  const token: string | null = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  // useEffect(() => {
  //   const hasZeroCount = rowData.some((item) => parseInt(item.QUANTITY) === 0);
  //   // const hasZeroLot = dataDetails.some(item => item.LOT_NUMBER === null);

  //   // setLotZero(hasZeroLot)
  //   setZero(hasZeroCount);
  // }, [rowData]);

  const getDetail = (data: any) => { // Replace 'any' with the actual type if known
    dispatch(addCycleCountDetails(data.Result));
  }

  const handleSelectedOptionChange = (option: { WAR_ID: string; PAR_ID: string }) => {
    const getDetailPayload = {
      data: {
        WAR_ID: option.WAR_ID,
        PAR_ID: option.PAR_ID,
      },
      action: "InventoryWeb",
      method: "GetAutoCycleCountDetList",
      username: "admin",
      type: "rpc",
      tid: "144",
    };

    sendRequest?.(
      PhysicalCount.GetAutoCycleCountDetList,
      "POST",
      getDetailPayload as any,
      getDetail,
      token as null | undefined
        );
    };

  const handleOnFocus = () => {
    // dispatch(getFocused({ title: "Items", focus: true }));
  };
  const handleOnBlur = () => {
    // dispatch(getFocused({ title: "Items", focus: false }));
  };

  const getAvailableOptions = (list: any[]) => {
    return transferList.filter((item: any) => { 
      return !physicalCountDetails?.some(
        (selectedItem: any) => selectedItem.PART_CODE === item.PAR_CODE 
      );
    });
  };

  const availableLotList = getAvailableOptions(transferList);

  return (
    <div className="m-2">
      {Object.keys(SelectedWarid).length === 0 ? (
        <span className="line-through text-gray-400">+ Add Item</span>
      ) : (
<Dropdown
  options={availableLotList}
  optionKey1="PART_CODE"
  optionKey2="PART_CODE"
  showValue=""
  onSelectedOptionChanged={(option: any) => handleSelectedOptionChange(option)}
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
  // forwardedRef={dropdownRef}
  onClearValue={() => console.log("Clear value clicked")}
  isCreateOption={false}
/>
      )}

      {isEMessage && (
        <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />
      )}
    </div>
  );
};

export default AddCycleCount;
