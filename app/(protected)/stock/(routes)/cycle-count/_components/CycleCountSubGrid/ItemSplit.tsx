import React, { useRef } from "react";
import { FaRegSquarePlus } from "react-icons/fa6";
import { useDispatch, useSelector } from "react-redux";
// import {
//   UpdateSku,
//   UpdateSubSku,
//   UpdateSubSplit,
//   setLotList,
// } from "../../redux/CycleCountSlice";
import {
  UpdateSku,
  UpdateSubSku,
  UpdateSubSplit,
  setLotList,
} from  "../../redux/CycleCountSlice"
import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import useApiFetch from "../../../../../../../customHook/useApiFetch";

interface ItemSplitProps {
  data: any; 
  rowData: {
    PHYCOU_ID: string; 
    PHYCOUDET_ID: string; 
    PART_NUMBER: string; 
  };
  index: number; 
  id: string; 
}

const ItemSplit: React.FC<ItemSplitProps> = ({ data, rowData, index, id }) => {
  const dispatch = useDispatch();
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  let [error, sendRequest] = useApiFetch();

  const partList = useSelector((state: any) => state.CycleCountSlice.partList);
  const CycleCountForm = useSelector(
    (state: any) => state.CycleCountSlice.CycleCountForm[0]
  );

  const split = () => {
    dispatch(UpdateSubSplit({ RID: rowData.PHYCOUDET_ID, PID: id }));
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
      PId: rowData.PHYCOU_ID,
      RId: rowData.PHYCOUDET_ID,
    };
    dispatch(UpdateSubSku(data));
    const payload: { data: any, action: string, method: string, username: string, type: string, tid: string } | null | undefined = {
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
    }
      return (
    <div className="w-full h-full flex justify-center items-center pr-2 ">
      <div className="w-full">
      <Dropdown
  options={partList}
  optionKey1="PAR_CODE"
  optionKey2="PAR_ID"
  showValue={""} // Add this prop
  onSelectedOptionChanged={handleSelectedOptionChange}
  onNewOption={() => {}} // Add this prop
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
  onDefaultInput={rowData?.PART_NUMBER}
  // ref={dropdownRef}
  isCreateOption={false}
  onHandleFocus={() => {}} 
  onHandleBlur={() => {}} 
  onClearValue={() => {}} 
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