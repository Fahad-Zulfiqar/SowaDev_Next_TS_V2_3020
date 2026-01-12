import React, { useEffect, useRef, useState } from "react";
import Tooltip from "../../../../../../components/misc/pureComponents/tooltip/Tooltip";
import { FaCircleInfo } from "react-icons/fa6";
import Popover from "../../../../../../components/misc/pureComponents/popovers/Popover";
import Dropdown from "../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import { useDispatch, useSelector } from "react-redux";
import { setRefresh } from "../../redux/CycleCountSlice";
import {
  UpdateLot,
  UpdateSubLot,
  readyGridPayLoad,
} from "../../redux/CycleCountSlice";
import useApiFetch from "../../../../../../customHook/useApiFetch";
import {
  PhysicalCount,
} from "../../../../../../components/misc/pureComponents/constants/apiConstant";
interface LotNumberProps {
  data: any; // Replace 'any' with the actual type if known
  rowData: {
    NON_STOCK_ITEM_FLAG: string;
    LOT_NUMBER?: string;
    PHYCOU_ID: string;
    PHYCOUDET_ID: string;
  };
  index: number;
  id: string;
}

interface OptionType {
  LOT_NUMBER: string;
  EXPIRY_DATE: string;
  INVPARLOT_ID: string;
  OH_QUANTITY: number;
  // Add any other properties that might be in your LotList items
}

interface DropdownProps {
  options: OptionType[];
  optionKey1: string;
  optionKey2: string;
  showValue: string;
  onSelectedOptionChanged: (option: OptionType) => void;
  onNewOption: (value: string) => void;
  onClearValue: () => void;
  placeholder: string;
  inputClassName: string;
  dropdownClassName: string;
  customFocusKey: string;
  isDisabled: boolean;
  onClearInputValue: boolean;
  onHandleFocus: () => void;
  onHandleBlur: () => void;
  onDefaultInput?: string;
  forwardedRef: React.RefObject<HTMLDivElement>;
  isCreateOption: boolean;
}

const LotNumber: React.FC<LotNumberProps> = ({ data, rowData, index, id }) => {
  const focRef = useRef<HTMLDivElement | null>(null);
  const [isPopup, setIsPopup] = useState<boolean>(false);
  const dispatch = useDispatch();
  const [isSend, setIsSend] = useState<boolean>(false);
  let [error, sendRequest] = useApiFetch();

  const payload = useSelector((state: any) => state.CycleCountSlice.subPayload); // Replace 'any' with the actual type if known
  const CycleCountForm = useSelector((state: any) => state.CycleCountSlice.CycleCountForm[0]); // Replace 'any' with the actual type if known

  const token =
    typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const getDetail = (data: { CODE: string }) => {
    if (data.CODE === "SUCCESS") {
      dispatch(setRefresh(true));
    }
  };

  const getForm = (data: { CODE: string }) => {
    if (sendRequest) {
      sendRequest(
        PhysicalCount.PostPhysicalCountDetail,
        "POST",
        payload.detailPayload,
        getDetail,
        (token ?? undefined) as null | undefined
      );    }
  };

  useEffect(() => {
    if (isSend && sendRequest) {
      sendRequest(
        PhysicalCount.PostPhysicalCount,
        "POST",
        payload.formPayload,
        getForm,
        (token ?? undefined) as null | undefined
      );
    }
  }, [isSend]);
    const setPopup = () => {
    setIsPopup(!isPopup);
  };

  const LotList = useSelector((state: any) => state.CycleCountSlice.LotList); // Replace 'any' with the actual type if known

  const handleOnFocus = () => {};

  const handleOnBlur = () => {};

  const setChange = (e: any) => {
    const data = {
      LN: e.LOT_NUMBER,
      ED: e.EXPIRY_DATE,
      LI: e.INVPARLOT_ID,
      OH: e.OH_QUANTITY,
      ind: index,
      PId: rowData.PHYCOU_ID,
      RId: rowData.PHYCOUDET_ID,
    };
    dispatch(UpdateSubLot(data));
    dispatch(readyGridPayLoad({ id: id }));
    setIsSend(true);
  };

  return (
    <div className="w-full h-full flex relative justify-between bg-[#E1EFF2] pr-[3px] items-center">
      <>
        {rowData?.NON_STOCK_ITEM_FLAG === "N" ? (
          <Dropdown
  options={LotList}
  optionKey1="LOT_NUMBER"
  optionKey2="LOT_NUMBER"
  showValue="LOT_NUMBER"
  onSelectedOptionChanged={setChange}
  // onNewOption={newOption}
  placeholder="select lot"
  inputClassName="focus:outline-none w-full hover:bg-transparent 
  over:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal py-[3px] text-center"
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
  onHandleBlur={handleOnBlur}
  onDefaultInput={rowData?.LOT_NUMBER}
  // ref={focRef}
  isCreateOption={true}
/>        ) : (
          <div className="flex items-center justify-center w-full">
            <Tooltip content="non-stock item dont need Lot#">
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