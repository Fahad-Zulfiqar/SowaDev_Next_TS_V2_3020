import React, { useState, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import useApiFetch from "../../../../../../../../../customHook/useApiFetch";
import Dropdown from "../../../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import {
  Administration,
  ItemMaster,
} from "../../../../../../../../../components/misc/pureComponents/constants/apiConstant";
import {
  setGetUpsale,
  setPartNameOverride,
} from "../../../../redux/pmSlice";
import { RootState } from "../../../../../../../../../redux/store";

interface AddUpSaleProps {
  title: string;
  id: string;
}

interface PartItem {
  PAR_ID: string;
  PAR_CODE: string;
  [key: string]: any;
}

interface Option {
  PAR_ID: string;
  PAR_CODE: string;
}

const AddUpSale: React.FC<AddUpSaleProps> = ({ title, id }) => {
  const [error, sendRequest] = useApiFetch();
  const [isSend, setIsSend] = useState<boolean>(false);
  const [upSale, setUpSale] = useState<string>("");
  const dropdownRef = useRef(null);
  const dispatch = useDispatch();

  const partList: PartItem[] = useSelector(
    (state: RootState) => state.pmSlices.partList
  );
  const getUpsale: PartItem[] = useSelector(
    (state: RootState) => state.pmSlices.getUpsale
  );
  const formIndex = useSelector((state: RootState) => state.pmSlices.formIndex);

  const token =
    typeof window !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;

  const getCustomer = (data: any) => {
    if (data?.CODE === "SUCCESS") {
      dispatch(setGetUpsale(data?.Result));
    }
    setIsSend(false);
  };

  const getPayload = {
    data: {
      PAR_ID: formIndex?.PAR_ID,
    },
    action: "Administration",
    method: "GetPartNameOverrides",
    type: "rpc",
    tid: "144",
  };

  const getDetail = (data: any) => {
    if (data.CODE === "SUCCESS") {
      sendRequest(
        ItemMaster.GetRelatedProductList,
        "POST",
        getPayload,
        getCustomer,
        token
      );
    }
  };

  const getDetailPayload = {
    data: [
      {
        CHILD_PAR_ID: upSale,
        ACTIVE_FLAG: "Y",
        PARENT_PAR_ID: formIndex?.PAR_ID,
      },
    ],
    action: "Administration",
    method: "PostRelatedProduct",
    username: "SALES",
    type: "rpc",
    tid: "144",
  };

  useEffect(() => {
    if (isSend) {
      sendRequest(
        ItemMaster.PostRelatedProduct,
        "POST",
        getDetailPayload,
        getDetail,
        token
      );
    }
  }, [isSend]);

  const handleSelectedOptionChange = (option: Option) => {
    setUpSale(option?.PAR_ID);
    setIsSend(true);
  };

  const getAvailableOptions = (list: PartItem[]): PartItem[] => {
    return list.filter(
      (item) =>
        !getUpsale?.some(
          (selectedItem) => selectedItem.CODE === item.PAR_CODE
        )
    );
  };

  const availableTaxList = getAvailableOptions(partList);

  return (
    <div className="m-2">
      <Dropdown
        options={availableTaxList}
        optionKey1="PAR_CODE"
        optionKey2="PAR_CODE"

        onSelectedOptionChanged={handleSelectedOptionChange}
        placeholder={`+ Add UpSale`}
        inputClassName="w-fit focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
        dropdownClassName="w-[340px] bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 text-left"
        // customFocusKey1="ctrlKey"
        customFocusKey="p"
        onClearInputValue={true}
        onHandleFocus={() => {}}
        onHandleBlur={() => {}}
        // forwardedRef={dropdownRef}
        isCreateOption={false}
      />
    </div>
  );
};

export default AddUpSale;




// import React, { useState, useEffect, useRef } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import useApiFetch from "../../../../../../../../../customHook/useApiFetch";
// import Dropdown from "../../../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
// import {
//   Administration,
//   ItemMaster,
// } from "../../../../../../../../../components/misc/pureComponents/constants/apiConstant";
// import { setGetUpsale, setPartNameOverride } from "../../../../redux/pmSlice";

// const AddUpSale = ({ title, id }) => {
//   let [error, sendRequest] = useApiFetch();
//   const [isSend, setIsSend] = useState(false);

//   const [upSale, setUpSale] = useState("");
//   const dropdownRef = useRef(null);
//   const dispatch = useDispatch();
//   const partList = useSelector((state) => state.pmSlices.partList);
//   const getUpsale = useSelector((state) => state.pmSlices.getUpsale);
//   //   const custPartPayload = useSelector(
//   //     (state) => state.pmSlices.custPartPayload
//   //   );
//   //   const partNameOverride = useSelector(
//   //     (state) => state.pmSlices.partNameOverride
//   //   );
//   const formIndex = useSelector((state) => state.pmSlices.formIndex);

//   const token =
//     typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;
//   const getCustomer = (data) => {
//     if (data?.CODE == "SUCCESS") {
//       dispatch(setGetUpsale(data?.Result));
//     }
//     setIsSend(false);
//   };
//   const getPayload = {
//     data: {
//       PAR_ID: formIndex?.PAR_ID,
//     },
//     action: "Administration",
//     method: "GetPartNameOverrides",
//     type: "rpc",
//     tid: "144",
//   };
//   const getDetail = (data) => {
//     if (data.CODE == "SUCCESS") {
//       sendRequest(
//         ItemMaster.GetRelatedProductList,
//         "POST",
//         getPayload,
//         getCustomer,
//         token
//       );
//     }
//   };
//   const getDetailPayload = {
//     data: [
//       {
//         // REL_PAR_ID: "",
//         CHILD_PAR_ID: upSale,
//         ACTIVE_FLAG: "Y",
//         PARENT_PAR_ID: formIndex?.PAR_ID,
//       },
//     ],
//     action: "Administration",
//     method: "PostRelatedProduct",
//     username: "SALES",
//     type: "rpc",
//     tid: "144",
//   };

//   useEffect(() => {
//     if (isSend == true) {
//       // console.log("upsale: ",getDetailPayload)
//       sendRequest(
//         ItemMaster.PostRelatedProduct,
//         "POST",
//         getDetailPayload,
//         getDetail,
//         token
//       );
//     }
//   }, [isSend]);

//   const handleSelectedOptionChange = (option) => {
//     setUpSale(option?.PAR_ID);
//     setIsSend(true);
//   };

//   const handleOnFocus = () => {
//     // dispatch(getFocused({ title: "Items", focus: true }));
//   };
//   const handleOnBlur = () => {
//     // dispatch(getFocused({ title: "Items", focus: false }));
//   };

//   const getAvailableOptions = (list) => {
//     return partList.filter((item) => {
//       return !getUpsale?.some(
//         (selectedItem) => selectedItem.CODE === item.PAR_CODE
//       );
//     });
//   };

//   const availableTaxList = getAvailableOptions(partList);
//   return (
//     <div className="m-2 ">
//       <Dropdown
//         options={availableTaxList}
//         optionKey1="PAR_CODE"
//         optionKey2="PAR_CODE"
//         onSelectedOptionChanged={handleSelectedOptionChange}
//         placeholder={`+ Add UpSale`}
//         inputClassName="w-fit focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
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

// export default AddUpSale;
