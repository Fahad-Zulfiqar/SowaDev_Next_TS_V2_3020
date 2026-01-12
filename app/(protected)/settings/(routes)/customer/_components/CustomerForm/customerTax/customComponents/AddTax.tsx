import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import useApiFetch from "../../../../../../../../../customHook/useApiFetch";
import Dropdown from "../../../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import {
  setClearTaxPayload,
  setTaxDetails,
  setTaxPayload,
} from "../../../../_redux/customerSlice";
import { Administration } from "../../../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { RootState } from "../../../../../../../../../redux/store";

// Types
interface TaxOption {
  TAX_ID: number;
  TAX_CODE: string;
  TAX_PERCENTAGE_RATE: number;
  [key: string]: any;
}

interface TaxDetail {
  CODE: string;
  [key: string]: any;
}

interface AddTaxProps {
  title?: string;
  id?: string | number;
}

const AddTax: React.FC<AddTaxProps> = ({ title, id }) => {
  const [error, sendRequest] = useApiFetch();
  const [isSend, setIsSend] = useState(false);
  const dropdownRef = useRef<HTMLInputElement | null>(null);
  const dispatch = useDispatch();

  const taxList = useSelector((state: RootState) => state.customerSlice.taxes);
  const taxPayload = useSelector((state: RootState) => state.customerSlice.taxPayload);
  const taxDetails = useSelector((state: RootState) => state.customerSlice.taxDetails);
  const formIndex = useSelector((state: RootState) => state.customerSlice.formIndex);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const getCustomer = (data: any) => {
    if (data?.CODE === "SUCCESS") {
      dispatch(setTaxDetails(data.Result));
    }
    setIsSend(false);
  };

  const getPayload = {
    data: {
      CUS_ID: formIndex?.CUS_ID,
    },
    action: "Administration",
    method: "GetTaxesList",
    type: "rpc",
    tid: "144",
  };

  const getDetail = (data: any) => {
    if (data.CODE === "SUCCESS") {
      sendRequest(
        Administration.GetCustomerARTaxes,
        "POST",
        getPayload,
        getCustomer,
        token
      );
    }
  };

  const getDetailPayload = {
    data: taxPayload,
    action: "Administration",
    method: "PostCustomerARTaxes",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  useEffect(() => {
    if (isSend) {
      sendRequest(
        Administration.PostCustomerARTaxes,
        "POST",
        getDetailPayload,
        getDetail,
        token
      );
      dispatch(setClearTaxPayload());
    }
  }, [isSend]);

  const handleSelectedOptionChange = (option: any) => {
    const data = {
      TAX_ID: String(option.TAX_ID), // <-- convert number to string
      TAX_PERCENTAGE_RATE: option.TAX_PERCENTAGE_RATE,
    };
    dispatch(setTaxPayload(data));
    setIsSend(true);
  };

  const handleOnFocus = () => {};
  const handleOnBlur = () => {};

  const getAvailableOptions = (): TaxOption[] => {
    return taxList.filter((item: TaxOption) => {
      return !taxDetails?.some(
        (selectedItem: TaxDetail) => selectedItem.CODE === item.TAX_CODE
      );
    });
  };

  const availableTaxList = getAvailableOptions();

  return (
    <div className="m-2">
      <Dropdown
        options={availableTaxList}
        optionKey1="TAX_CODE"
        optionKey2="TAX_CODE"
        onSelectedOptionChanged={handleSelectedOptionChange}
        placeholder={`+ Add Tax`}
        inputClassName="w-full focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
        dropdownClassName="w-[340px] bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 text-left"
        // customFocusKey1="ctrlKey"
        customFocusKey="p"
        onClearInputValue={true}
        onHandleFocus={handleOnFocus}
        onHandleBlur={handleOnBlur}
        ref={dropdownRef}
        isCreateOption={false} showValue={undefined} onNewOption={undefined} isDisabled={undefined} onDefaultInput={undefined} onClearValue={undefined}      />
    </div>
  );
};

export default AddTax;



// import React, { useState, useEffect, useRef } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import useApiFetch from "../../../../../../../../../customHook/useApiFetch";
// import Dropdown from "../../../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
// import {
//   setClearTaxPayload,
//   setTaxDetails,
//   setTaxPayload,
// } from "../../../../_redux/customerSlice";
// import { Administration } from "../../../../../../../../../components/misc/pureComponents/constants/apiConstant";

// const AddTax = ({ title, id }) => {
//   let [error, sendRequest] = useApiFetch();
//   const [isSend, setIsSend] = useState(false);
//   const dropdownRef = useRef(null);
//   const dispatch = useDispatch();
//   const taxList = useSelector((state) => state.customerSlice.taxes);
//   const taxPayload = useSelector((state) => state.customerSlice.taxPayload);
//   const taxDetails = useSelector((state) => state.customerSlice.taxDetails);
//   const formIndex = useSelector((state) => state.customerSlice.formIndex);

//   const token =
//     typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;
//   const getCustomer = (data) => {
//     if (data?.CODE == "SUCCESS") {
//       dispatch(setTaxDetails(data.Result));
//     }
//     setIsSend(false);
//   };
//   const getPayload = {
//     data: {
//       CUS_ID: formIndex?.CUS_ID,
//     },
//     action: "Administration",
//     method: "GetTaxesList",
//     type: "rpc",
//     tid: "144",
//   };
//   const getDetail = (data) => {
//     if (data.CODE == "SUCCESS") {
//       sendRequest(
//         Administration.GetCustomerARTaxes,
//         "POST",
//         getPayload,
//         getCustomer,
//         token
//       );
//     }
//   };
//   const getDetailPayload = {
//     data: taxPayload,
//     action: "Administration",
//     method: "PostCustomerARTaxes",
//     username: "admin",
//     type: "rpc",
//     tid: "144",
//   };

//   useEffect(() => {
//     if (isSend == true) {
//       sendRequest(
//         Administration.PostCustomerARTaxes,
//         "POST",
//         getDetailPayload,
//         getDetail,
//         token
//       );
//       dispatch(setClearTaxPayload());
//     }
//   }, [isSend]);
//   const handleSelectedOptionChange = (option) => {
//     const data = {
//       TAX_ID: option.TAX_ID,
//       TAX_PERCENTAGE_RATE: option.TAX_PERCENTAGE_RATE,
//     };
//     dispatch(setTaxPayload(data));
//     setIsSend(true);

//     // if (taxPayload?.length !== 0) {
//     // }
//   };

//   const handleOnFocus = () => {
//     // dispatch(getFocused({ title: "Items", focus: true }));
//   };
//   const handleOnBlur = () => {
//     // dispatch(getFocused({ title: "Items", focus: false }));
//   };

//   const getAvailableOptions = (list) => {
//     return taxList.filter((item) => {
//       return !taxDetails?.some(
//         (selectedItem) => selectedItem.CODE === item.TAX_CODE
//       );
//     });
//   };

//   const availableTaxList = getAvailableOptions();
//   return (
//     <div className="m-2 ">
//       <Dropdown
//         options={availableTaxList}
//         optionKey1="TAX_CODE"
//         optionKey2="TAX_CODE"
//         onSelectedOptionChanged={handleSelectedOptionChange}
//         placeholder={`+ Add Tax`}
//         inputClassName="w-full focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
//         dropdownClassName="w-[340px] bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 text-left"
//         customFocusKey1="ctrlKey"
//         customFocusKey="p"
//         onClearInputValue={true}
//         onHandleFocus={handleOnFocus}
//         onHandleBlur={handleOnBlur}
//         forwardedRef={dropdownRef}
//         isCreateOption={false}
//       />
//     </div>
//   );
// };

// export default AddTax;
