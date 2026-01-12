import React, { useRef } from "react";
import { FaRegSquarePlus } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
// import { UpdateSku, setLotList, splitRow } from "../../redux/CycleCountSlice";
import { UpdateSku, setLotList, splitRow } from "../../redux/CycleCountSlice"
import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import useApiFetch from "../../../../../../../customHook/useApiFetch";

// Define types for props
interface ItemSplitProps {
  data: any; // Define a more specific type if possible
  rowData: {
    PHYCOUDET_ID: string;
    PART_NUMBER?: string; // Optional if it may not always be present
  };
  index: number;
}

const ItemSplit: React.FC<ItemSplitProps> = ({ data, rowData, index }) => {
  const dispatch = useDispatch();
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const [error, sendRequest] = useApiFetch();

  const partList = useSelector((state: any) => state.CycleCountSlice.partList);
  const CycleCountForm = useSelector(
    (state: any) => state.CycleCountSlice.CycleCountForm[0]
  );

  const split = () => {
    dispatch(splitRow(rowData.PHYCOUDET_ID));
  };

  const getLotList = (data: any) => {
    dispatch(setLotList(data.Result));
  };

  const accessToken =
    typeof localStorage !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;

  const handleSelectedOptionChange = (option: any) => {
    const data = {
      PC: option.PAR_CODE,
      SM: option.SKU_MANUFACTURE,
      PI: option.PAR_ID,
      ind: index,
    };
    dispatch(UpdateSku(data));
    const lotlistPayload = {
      data: {
        SEARCH: "",
        ORDER: "CODE ASC",
        RNUM_FROM: "1",
        RNUM_TO: "100",
        ACTIVE_FLAG: "Y",
        PAR_ID: option.PAR_ID,
      },
      action: "Administration",
      method: "GetPartLotList",
      username: "admin",
      type: "rpc",
      tid: "144",
    };
    function sendRequest(
      url: string,
      method: string,
      payload: { data: any, action: string, method: string, username: string, type: string, tid: string },
      action: any,
      accessToken?: string
    ): void {
      // function implementation
    }
    // Check if sendRequest is defined before calling it
    if (sendRequest && lotlistPayload !== null && lotlistPayload !== undefined) {
      sendRequest(
        Administration.GetPartLotList,
        "POST",
        lotlistPayload,
        getLotList,
        accessToken?.toString()
      );
    }
  }      
  return (
    <div className="w-full h-full flex justify-center items-center pr-2 ">
      <div className="w-full">
      <Dropdown
  options={partList}
  optionKey1="PAR_CODE"
  optionKey2="PAR_ID"
  onSelectedOptionChanged={handleSelectedOptionChange}
  placeholder="select sku"
  inputClassName="focus:outline-none w-full text-center hover:bg-transparent 
  hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
  dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
  customFocusKey="s"
  isDisabled={
    CycleCountForm.PC_STATUS === "NEW"
      ? false
      : CycleCountForm.PC_STATUS === "Initiated"
      ? false
      : true
  }
  onClearInputValue={false}
  onHandleFocus={() => {}}
  onDefaultInput={rowData?.PART_NUMBER}
  onHandleBlur={() => {}}
  // forwardedRef={dropdownRef}
  isCreateOption={false}
  // showValue={false}
  onNewOption={() => {}}
  onClearValue={() => {}} // Add this line
/>  
    </div>
      {CycleCountForm.PC_STATUS === "NEW" ||
      CycleCountForm.PC_STATUS === "Initiated" ? (
        <div className={`px-4 border-l h-full  items-center flex `}>
          <FaRegSquarePlus
            onClick={split}
            className="text-[22px] text-[#676879] hover:text-[#579BFC] cursor-pointer "
          />
        </div>
      ) : (
        <div className={`px-4 border-l h-full  items-center flex `}>
          <FaRegSquarePlus className="text-[22px] text-[#676879] hover:text-[#579BFC] cursor-pointer " />
        </div>
      )}
    </div>
  );
};

export default ItemSplit; 