import React, { useEffect, useRef, useState, ChangeEvent } from "react";
import Tooltip from "../../../../../../../components/misc/pureComponents/tooltip/Tooltip";
import { FaCircleInfo } from "react-icons/fa6";
import Popover from "../../../../../../../components/misc/pureComponents/popovers/Popover";
import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import { useDispatch, useSelector } from "react-redux";
import {
  UpdateLot,
  UpdateSubLot,
  readyGridPayLoad,
  setRefresh,
} from "../../redux/TransferSlice";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { PhysicalCount } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";

interface LotNumberProps {
  data: any;
  rowData: any;
  index: number;
  id: string;
}

const LotNumber: React.FC<LotNumberProps> = ({ data, rowData, index, id }) => {
  const focRef = useRef<HTMLInputElement | null>(null);
  const [isPopup, setIsPopup] = useState<boolean>(false);
  const [isSend, setIsSend] = useState<boolean>(false);
  const dispatch = useDispatch();
  const [error, sendRequest] = useApiFetch();

  const payload = useSelector((state: any) => state.TransferSlice.subPayload);
  const TransferForm = useSelector(
    (state: any) => state.TransferSlice.TransferForm[0]
  );
  const LotList = useSelector((state: any) => state.TransferSlice.LotList);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const getDetail = (data: any) => {
    if (data.CODE === "SUCCESS") {
      dispatch(setRefresh(true));
    }
  };

  const getForm = (data: any) => {
    if (data.CODE === "SUCCESS") {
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
    if (isSend) {
      sendRequest(
        PhysicalCount.PostPhysicalCount,
        "POST",
        payload.formPayload,
        getForm,
        token
      );
    }
  }, [isSend]);

  const setPopup = () => {
    setIsPopup(!isPopup);
  };

  const handleOnFocus = () => {
    // Handle focus logic if needed
  };

  const handleOnBlur = () => {
    // Handle blur logic if needed
  };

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
    dispatch(readyGridPayLoad({ id }));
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
  onSelectedOptionChanged={setChange}
  placeholder="select lot"
  inputClassName="focus:outline-none w-full hover:bg-transparent
  over:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal py-[3px] text-center"
  dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
  customFocusKey="p"
  isDisabled={
    TransferForm.TRANSFER_STATUS === "NEW" ||
    TransferForm.TRANSFER_STATUS === "Initiated"
      ? false
      : true
  }
  onClearInputValue={false}
  onHandleFocus={handleOnFocus}
  onDefaultInput={rowData?.LOT_NUMBER}
  onHandleBlur={handleOnBlur}
  ref={focRef}
  isCreateOption={true}
  showValue=""
  onNewOption={() => {}}
  onClearValue={() => {}}
/>
        ) : (
          <div className="flex items-center justify-center w-full">
            <Tooltip content="non-stock item don't need Lot#">
              <FaCircleInfo />
            </Tooltip>
          </div>
        )}
      </>
      <div className="ml-1">
        <span
          onClick={setPopup}
          className={`cursor-pointer ${!rowData?.LOT_NUMBER && "invisible"}`}
        >
          <FaCircleInfo />
        </span>
        {isPopup && <Popover rowData={rowData} setIsPopup={setIsPopup} />}
      </div>
    </div>
  );
};

export default LotNumber;
