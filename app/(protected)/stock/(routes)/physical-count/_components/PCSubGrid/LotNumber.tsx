import React, { useEffect, useRef, useState } from "react";
import Tooltip from "../../../../../../../components/misc/pureComponents/tooltip/Tooltip";
import { FaCircleInfo } from "react-icons/fa6";
import Popover from "../../../../../../../components/misc/pureComponents/popovers/Popover";
import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import { useDispatch, useSelector } from "react-redux";
import {
  UpdateSubLot,
  readyGridPayLoad,
  setRefresh,
} from "../../redux/physicalCountSlice";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { PhysicalCount } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { RootState } from "../../../../../../../redux/store";

interface Props {
  data?: string;
  rowData: {
    PHYCOU_ID: number;
    PHYCOUDET_ID: number;
    NON_STOCK_ITEM_FLAG?: string;
    LOT_NUMBER?: string;
    [key: string]: any;
  };
  index: number;
  id: number;
}

interface LotItem {
  LOT_NUMBER: string;
  EXPIRY_DATE: string;
  INVPARLOT_ID: number;
  OH_QUANTITY: number;
  [key: string]: any;
}

const LotNumber: React.FC<Props> = ({ rowData, index, id }) => {
  const focRef = useRef<HTMLInputElement>(null);
  const [isPopup, setIsPopup] = useState<boolean>(false);
  const dispatch = useDispatch();
  const [isSend, setIsSend] = useState<boolean>(false);
  const [error, sendRequest] = useApiFetch();

  const payload = useSelector((state: RootState) => state.physicalCount.subPayload);
  const LotList = useSelector((state: RootState) => state.physicalCount.LotList);
  const physicalCountForm = useSelector(
    (state: RootState) => state.physicalCount.physicalCountForm[0]
  );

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
        token || undefined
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
        token || undefined
      );
    }
  }, [isSend]);

  const setPopup = () => setIsPopup(!isPopup);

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
    dispatch(readyGridPayLoad({ id }));
    setIsSend(true);
  };

  return (
    <div className="w-full h-full flex relative justify-between bg-[#E1EFF2] pr-[3px] items-center">
      {rowData?.NON_STOCK_ITEM_FLAG === "N" ? (
        <Dropdown
          options={LotList}
          optionKey1="LOT_NUMBER"
          optionKey2="LOT_NUMBER"
          onSelectedOptionChanged={setChange}
          placeholder="select lot"
          inputClassName="focus:outline-none w-full hover:bg-transparent 
            over:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal py-[3px] text-center"
          dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400"
          customFocusKey="p"
          isDisabled={
            physicalCountForm?.PC_STATUS === "NEW" ||
            physicalCountForm?.PC_STATUS === "Initiated"
              ? false
              : true
          }
          onClearInputValue={false}
          onHandleFocus={handleOnFocus}
          onDefaultInput={rowData?.LOT_NUMBER}
          onHandleBlur={handleOnBlur}
          ref={focRef}
          isCreateOption={true}
          showValue={undefined}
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
      <div className="ml-1">
        <span
          onClick={setPopup}
          className={`cursor-pointer ${
            !rowData?.LOT_NUMBER ? "invisible" : ""
          }`}
        >
          <FaCircleInfo />
        </span>

        {isPopup && <Popover rowData={rowData} setIsPopup={setIsPopup} />}
      </div>
    </div>
  );
};

export default LotNumber;








// import React, { useEffect, useRef, useState } from "react";
// import Tooltip from "../../../../../../../components/misc/pureComponents/tooltip/Tooltip";
// import { FaCircleInfo } from "react-icons/fa6";
// import Popover from "../../../../../../../components/misc/pureComponents/popovers/Popover";
// import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
// import { useDispatch, useSelector } from "react-redux";
// import { UpdateLot, UpdateSubLot, readyGridPayLoad } from "../../redux/physicalCountSlice";
// import useApiFetch from "../../../../../../../customHook/useApiFetch";
// import { PhysicalCount } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";

// const LotNumber = ({ data, rowData, index, id }) => {
//   const focRef = useRef(null);
//   const [isPopup, setIsPopup] = useState(false);
//   const dispatch = useDispatch();
//   const [isSend, setIsSend] = useState(false);
//   let [error, sendRequest] = useApiFetch();

//   const payload = useSelector((state) => state.physicalCount.subPayload);
//   const physicalCountForm = useSelector((state) => state.physicalCount.physicalCountForm[0]);

//   const token =
//     typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;


//   const getDetail = (data) => {
//     if(data.CODE == "SUCCESS") {
//       dispatch(setRefresh(true));
//     }
//   }

//   const getForm = (data) => {
//     if(data.CODE == "SUCCESS") {
//       sendRequest(
//         PhysicalCount.PostPhysicalCountDetail,
//         "POST",
//         payload.detailPayload,
//         getDetail,
//         token
//       );
//     }
//   }

//   useEffect(() => {
//     if (isSend == true) {
//       sendRequest(
//         PhysicalCount.PostPhysicalCount,
//         "POST",
//         payload.formPayload,
//         getForm,
//         token
//       );
//     }
//   }, [isSend]);

//   const setPopup = () => {
//     setIsPopup(!isPopup);
//   };

//   const LotList = useSelector((state) => state.physicalCount.LotList);

//   const handleOnFocus = () => {};

//   const handleOnBlur = () => {
//   };

//   const setChange = (e) => {
//     const data = {
//       LN: e.LOT_NUMBER,
//       ED: e.EXPIRY_DATE,
//       LI: e.INVPARLOT_ID,
//       OH: e.OH_QUANTITY,
//       ind: index,
//       PId: rowData.PHYCOU_ID,
//       RId: rowData.PHYCOUDET_ID,
//     };
//     dispatch(UpdateSubLot(data));
//     dispatch(readyGridPayLoad({ id: id }));
//     setIsSend(true)
//   };

//   return (
//     <div className="w-full h-full flex relative justify-between bg-[#E1EFF2] pr-[3px] items-center">
//       {/* <div
//         style={{ backgroundColor: `${color}` }}
//         className={`p-[2px] mr-[2px] h-full`}
//       ></div> */}

//       <>
//         {rowData?.NON_STOCK_ITEM_FLAG === "N" ? (
//           <Dropdown
//             options={LotList}
//             optionKey1="LOT_NUMBER"
//             optionKey2="LOT_NUMBER"
//             onSelectedOptionChanged={setChange}
//             placeholder="select lot"
//             inputClassName="focus:outline-none w-full hover:bg-transparent 
//           over:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal py-[3px] text-center"
//             dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
//             customFocusKey="p"
//             isDisabled={(physicalCountForm.PC_STATUS == "NEW" || physicalCountForm.PC_STATUS  == "Initiated") ? false : true}
//             onClearInputValue={false}
//             onHandleFocus={handleOnFocus}
//             onDefaultInput={rowData?.LOT_NUMBER}
//             onHandleBlur={handleOnBlur}
//             forwardedRef={focRef}
//             isCreateOption={true}
//           />
//         ) : (
//           <div className="flex items-center justify-center w-full">
//             <Tooltip content="non-stock item dont need Lot#">
//               <FaCircleInfo />
//             </Tooltip>
//           </div>
//         )}
//       </>
//       <div className="ml-1">
//         {
//           <span
//             onClick={setPopup}
//             className={`cursor-pointer ${!rowData?.LOT_NUMBER && "invisible"}`}
//           >
//             <FaCircleInfo />
//           </span>
//         }

//         {isPopup && <Popover rowData={rowData} setIsPopup={setIsPopup} />}
//       </div>
//     </div>
//   );
// };

// export default LotNumber;
