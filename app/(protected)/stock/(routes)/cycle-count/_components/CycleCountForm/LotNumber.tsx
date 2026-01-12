import React, { useRef, useState } from "react";
import Tooltip from "../../../../../../../components/misc/pureComponents/tooltip/Tooltip";
import { FaCircleInfo } from "react-icons/fa6";
import Popover from "../../../../../../../components/misc/pureComponents/popovers/Popover";
import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import { useDispatch, useSelector } from "react-redux";
// import { UpdateLot } from "../../redux/CycleCountSlice";
import { UpdateLot } from "../../redux/CycleCountSlice";
// Define types for props
interface LotNumberProps {
  data: any; // Define a more specific type if possible
  rowData: {
    NON_STOCK_ITEM_FLAG: string;
    LOT_NUMBER?: string; // Optional if it may not always be present
  };
  index: number;
}

const LotNumber: React.FC<LotNumberProps> = ({ data, rowData, index }) => {
  const focRef = useRef<HTMLDivElement | null>(null);
  const [isPopup, setIsPopup] = useState<boolean>(false);
  const dispatch = useDispatch();

  const setPopup = () => {
    setIsPopup(!isPopup);
  };

  const CycleCountForm = useSelector(
    (state: any) => state.CycleCountSlice.CycleCountForm[0]
  );

  const LotList = useSelector((state: any) => state.CycleCountSlice.LotList);

  const handleOnFocus = () => {};

  const handleOnBlur = () => {};

  const setChange = (e: any) => {
    const data = {
      LN: e.LOT_NUMBER,
      ED: e.EXPIRY_DATE,
      LI: e.INVPARLOT_ID,
      OH: e.OH_QUANTITY,
      ind: index,
    };
    dispatch(UpdateLot(data));
  };

  return (
    <div className="w-full h-full flex relative justify-between bg-[#E1EFF2] pr-[3px] items-center">
      <>
        {rowData?.NON_STOCK_ITEM_FLAG === "N" ? (
          <Dropdown
  options={LotList}
  optionKey1="LOT_NUMBER"
  optionKey2="LOT_NUMBER"
  showValue={rowData?.LOT_NUMBER} // Add this property
  onSelectedOptionChanged={setChange}
  onNewOption={() => {}} // Add this property
  placeholder="select lot"
  inputClassName="focus:outline-none w-full hover:bg-transparent 
  hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal py-[3px] text-center"
  dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
  customFocusKey="p"
  isDisabled={
    CycleCountForm.PC_STATUS === "NEW"
      ? false
      : CycleCountForm.PC_STATUS === "Initiated"
      ? false
      : true
  }
  onClearInputValue={false}
  onHandleFocus={handleOnFocus}
  onDefaultInput={rowData?.LOT_NUMBER}
  onHandleBlur={handleOnBlur}
  // ref={focRef}
  onClearValue={() => {}} // Add this property
  isCreateOption={true}
/>        ) : (
          <div className="flex items-center justify-center w-full">
            <Tooltip content="non-stock item don't need Lot#">
              <FaCircleInfo />
            </Tooltip>
          </div>
        )}
      </>
      <div className="ml-1">
        {
          <span
            onClick={setPopup}
            className={`cursor-pointer ${!rowData?.LOT_NUMBER && "invisible"}`}
          >
            <FaCircleInfo />
          </span>
        }

        {isPopup && <Popover rowData={rowData} setIsPopup={setIsPopup} />}
      </div>
    </div>
  );
};

export default LotNumber; 