"use client";
import React, { useState } from "react";
// import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import Dropdown from "../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import { useDispatch, useSelector } from "react-redux";
// import useApiFetch from "../../../../../../../customHook/useApiFetch";
import useApiFetch from "../../../../../../customHook/useApiFetch";
import {
  setLocations,
  setPhysicalCountDetails,
  setSelectedWarid,
  setTransferList,
} from "../../redux/CycleCountSlice";
import { Administration, PhysicalCount } from "../../../../../../components/misc/pureComponents/constants/apiConstant";
import VerifyModal from "./../../../../../../components/misc/pureComponents/modal/VerifyModal";

// Define types for props
interface WarehouseDropdownProps {
  disable: boolean;
}

const WarehouseDropdown: React.FC<WarehouseDropdownProps> = ({ disable }) => {
  let [error, sendRequest] = useApiFetch();
  const dispatch = useDispatch();
  const checkUpdatelist = useSelector(
    (state: any) => state.CycleCountSlice.wareHouse
  );
  const CycleCountForm = useSelector(
    (state: any) => state.CycleCountSlice.CycleCountForm[0]
  );
  const [selectedOption, setSelectedOption] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const handleOnFocus = () => {
    // Handle focus event
  };

  const handleOnBlur = () => {
    // Handle blur event
  };

  const getLocations = (res: any) => {
    if (res?.CODE === "SUCCESS") {
      let secOptions: string[] = [];
      let rowOptions: string[] = [];
      let binOptions: string[] = [];

      let locList = res?.Result?.Results.map((item: any) => {
        let location = item.LOCATION;
        const hasAlphabets = /[A-Za-z]{2,}/.test(location);
        if (location === "SOSROSBOS") {
          location = "OS";
        } else if (hasAlphabets) {
          location = location.replace(/[SRB]/g, "");
        }
        if (!secOptions.includes(item?.SECTION)) {
          secOptions.push(item?.SECTION);
        }
        if (!rowOptions.includes(item?.ROW)) {
          rowOptions.push(item?.ROW);
        }
        if (!binOptions.includes(item?.BIN)) {
          binOptions.push(item?.BIN);
        }
        return { ...item, value: item.LOCATION, label: location };
      });

      const customSort = (a: string, b: string) => {
        if (a === "OS") return 1; // "OS" goes to the end
        if (b === "OS") return -1; // "OS" goes to the end

        // Sort numbers in ascending order
        return a.localeCompare(b);
      };

      secOptions = secOptions.sort(customSort);
      rowOptions = rowOptions.sort(customSort);
      binOptions = binOptions.sort(customSort);
      dispatch(
        setLocations({
          sec: secOptions,
          row: rowOptions,
          bin: binOptions,
          loc: locList,
        })
      );
    }
  };

  const transferList = (data: any) => {
    dispatch(setTransferList(data.Result));
  };

  const handleSelectedOptionChange = (option: any) => {
    const warehouseLocationPayload = {
      action: "Administration",
      data: {
        ACTIVE_FLAG: "Y",
        SEARCH: "",
        ORDER: "LOCATION ASC",
        RNUM_FROM: "1",
        RNUM_TO: "100000",
        OFFSET: "",
        WAR_ID: option.WAR_ID,
      },
      method: "GetWarehouseLocationList",
      tid: "144",
      type: "rpc",
      username: "admin",
    };

    const autoTransferList = {
      data: {
        WAR_ID: option.WAR_ID,
      },
      action: "InventoryWeb",
      method: "GetAutoTransferDetailsList",
      type: "rpc",
      tid: "144",
    };
    function sendRequest(
      url: string,
      method: string,
      payload: any,
      action: any,
      token: string | null | undefined
    ): void {
      // function implementation
    }
    if (sendRequest) {
      sendRequest(
        PhysicalCount.GetPhysicalCountList,
        "POST",
        autoTransferList as any,
        transferList,
        token ?? undefined
      );    
      sendRequest(
        Administration.GetWareHouseLocations,
        "POST",
        warehouseLocationPayload as any,
        getLocations,
        token as string | null
      );
    }    setSelectedOption(option);
    dispatch(setSelectedWarid(option));
  };

  const handleVerifyCode = () => {
    setIsModalOpen(false);
  };

  return (
    <div>
<Dropdown
  options={checkUpdatelist}
  optionKey1="WAREHOUSE"
  optionKey2="WAR_ID"
  showValue={CycleCountForm?.INVENTORY} // Add this property
  onSelectedOptionChanged={handleSelectedOptionChange}
  onNewOption={() => {}} // Add this property
  placeholder="+ Add Warehouse"
  inputClassName="focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
  dropdownClassName="bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400"
  customFocusKey="w"
  isDisabled={disable}
  onClearInputValue={false}
  onHandleFocus={handleOnFocus}
  onDefaultInput={CycleCountForm?.INVENTORY}
  onHandleBlur={handleOnBlur}
  ref={null} // Add this property
  onClearValue={() => {}} // Add this property
  isCreateOption={false}
/>{isModalOpen && (
  <VerifyModal
    isOpen={isModalOpen} // Add this property
    onClose={() => setIsModalOpen(false)}
    cancle={"cancel"}
    verify={"Verify"}
    msg="Products will be deleted, Do you wish to continue?"
    action={handleVerifyCode}
  />
)}    </div>
  );
};

export default WarehouseDropdown; 