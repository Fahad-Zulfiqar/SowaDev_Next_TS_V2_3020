// import React, { useState } from "react";
// import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
// import { useDispatch } from "react-redux";
// import { setUpdate, setRefreshing } from "../../_redux/GLGroupSlice";
// import useApiFetch from "../../../../../../../customHook/useApiFetch";
// import { Inventory } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
// // import { GlRowData } from "../../../../../../../types/finance/glGroupTypes";



// interface Props {
//   data: any; 
//   // rowData: GlRowData;
//   rowData: any;
// }

// interface OptionType {
//   value: string;
//   label: string;
// }

// const PayableAndReceivable: React.FC<Props> = ({ data, rowData }) => {
//   const prOptions = ["PAYABLE", "RECEIVABLE"];
//   const [groupType, setGroupType] = useState<string>(
//     rowData?.GROUP_TYPE || ""
//   );

//   const token =
//     typeof window !== "undefined"
//       ? localStorage.getItem("tokenSession")
//       : null;

//   const dispatch = useDispatch();
//   const [error, sendRequest] = useApiFetch();

//   const handleSP = (responseData: { CODE: string }) => {
//     if (responseData?.CODE === "SUCCESS") {
//       dispatch(setRefreshing());
//       dispatch(setUpdate(true));
//     }
//   };

//   const preparePayload = (groupType: string) => {
//     return {
//       data: {
//         GLACCGRO_ID: rowData.GLACCGRO_ID,
//         GROUP_TYPE: groupType || "",
//         DESCRIPTION: rowData.DESCRIPTION,
//         CODE: rowData.CODE,
//         ACTIVE_FLAG: rowData.ACTIVE_FLAG,
//         USE_ID: rowData.USE_ID,
//       },
//       action: "InventoryWeb",
//       method: "PostGlAccountGroup",
//       username: "SALES",
//       type: "rpc",
//       tid: "144",
//     };
//   };

//   const handleSelectedOptionChange = (option: OptionType) => {
//     setGroupType(option.label);
//     sendRequest(
//       Inventory.PostGlAccountGroup,
//       "POST",
//       preparePayload(option.label),
//       handleSP,
//       token
//     );
//   };

//   const handleCreateNewOption = (newOption: string) => {
//     console.log("checking new option on click parent", newOption);
//   };

//   const handleOnFocus = () => {};
//   const handleOnBlur = () => {};

//   return (
//     <div className="flex items-center mx-6">
//       <Dropdown
//         options={prOptions.map((option) => ({
//           value: option,
//           label: option,
//         }))}
//         optionKey1="label"
//         optionKey2="value"
//         showValue={groupType || ""}
//         onSelectedOptionChanged={handleSelectedOptionChange}
//         onNewOption={handleCreateNewOption}
//         placeholder="+ Please Select"
//         inputClassName="w-[300px] focus:outline-customLightBlue hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal text-center"
//         dropdownClassName="w-[200px] bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400"
//         customFocusKey="m"
//         onClearInputValue={false}
//         onHandleFocus={handleOnFocus}
//         onHandleBlur={handleOnBlur}
//         onDefaultInput={data}
//       />
//     </div>
//   );
// };

// export default PayableAndReceivable;

import React, { useState } from "react";
import Dropdown, { OptionType } from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import { useDispatch } from "react-redux";
import { setUpdate, setRefreshing } from "../../_redux/GLGroupSlice";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { Inventory } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";

interface Props {
  data: any; 
  rowData: any;
}

const PayableAndReceivable: React.FC<Props> = ({ data, rowData }) => {
  const prOptions = ["PAYABLE", "RECEIVABLE"];
  const [groupType, setGroupType] = useState<string>(
    rowData?.GROUP_TYPE || ""
  );

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;

  const dispatch = useDispatch();
  const [error, sendRequest] = useApiFetch();

  const handleSP = (responseData: { CODE: string }) => {
    if (responseData?.CODE === "SUCCESS") {
      dispatch(setRefreshing());
      dispatch(setUpdate(true));
    }
  };

  const preparePayload = (groupType: string) => {
    return {
      data: {
        GLACCGRO_ID: rowData.GLACCGRO_ID,
        GROUP_TYPE: groupType || "",
        DESCRIPTION: rowData.DESCRIPTION,
        CODE: rowData.CODE,
        ACTIVE_FLAG: rowData.ACTIVE_FLAG,
        USE_ID: rowData.USE_ID,
      },
      action: "InventoryWeb",
      method: "PostGlAccountGroup",
      username: "SALES",
      type: "rpc",
      tid: "144",
    };
  };

  const handleSelectedOptionChange = (option: OptionType) => {
    setGroupType(option.label!);
    sendRequest(
      Inventory.PostGlAccountGroup,
      "POST",
      preparePayload(option.label!),
      handleSP,
      token
    );
  };

  const handleCreateNewOption = (newOption: string) => {
    console.log("checking new option on click parent", newOption);
  };

  const handleOnFocus = () => {};
  const handleOnBlur = () => {};

  return (
    <div className="flex items-center mx-6">
      <Dropdown
        options={prOptions.map((option) => ({
          value: option,
          label: option,
        }))}
        optionKey1="label"
        optionKey2="value"
        showValue={groupType || ""}
        onSelectedOptionChanged={handleSelectedOptionChange}
        onNewOption={handleCreateNewOption}
        placeholder="+ Please Select"
        inputClassName="w-[300px] focus:outline-customLightBlue hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal text-center"
        dropdownClassName="w-[200px] bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400"
        customFocusKey="m"
        onClearInputValue={false}
        onHandleFocus={handleOnFocus}
        onHandleBlur={handleOnBlur}
        onDefaultInput={data}
      />
    </div>
  );
};

export default PayableAndReceivable;