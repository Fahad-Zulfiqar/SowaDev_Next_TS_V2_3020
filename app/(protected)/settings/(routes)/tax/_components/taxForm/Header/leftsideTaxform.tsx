"use client";

import React, { useEffect, useState, ChangeEvent } from "react";
import { FaCircleInfo } from "react-icons/fa6";
import UseInput from "../../../../../../../../components/misc/pureComponents/textinput/InputHook";
import { ItemMaster } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant";
import useApiFetch from "../../../../../../../../customHook/useApiFetch";
import ToggleSwitch from "../../../../../../../../components/misc/pureComponents/textinput/toggleswitch/ToggleSwitch";
type UseInputProps = {
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  // other props...
};

interface TaxLeftFormProps {
  active: boolean;
  setActive: (value: boolean) => void;
  taxName1: string;
  setTaxName1: (value: string) => void;
  taxRate1: number;
  settaxRate1: (value: number) => void;
  isError: boolean;
}

const TaxLeftForm: React.FC<TaxLeftFormProps> = ({
  active,
  setActive,
  taxName1,
  setTaxName1,
  taxRate1,
  settaxRate1,
  isError,
}) => {
  const [error, sendRequest] = useApiFetch();
  const [accessToken, setAccessToken] = useState<string | null>(null);

  const handleActive = (e: ChangeEvent<HTMLInputElement>) => {
    setActive(e.target.checked);
  };

  const handleTaxName2 = (e: ChangeEvent<HTMLInputElement>) => {
    setTaxName1(e.target.value);
  };

  const handlTaxeRate2 = (e: ChangeEvent<HTMLInputElement>) => {
    settaxRate1(Number(e.target.value));
  };

  // Uncomment and use this if needed
  // useEffect(() => {
  //   const Token =
  //     typeof localStorage !== "undefined"
  //       ? localStorage.getItem("tokenSession")
  //       : null;
  //   setAccessToken(Token);
  // }, []);

  // Uncomment and use this if needed
  // const handleCode = (e: ChangeEvent<HTMLInputElement>) => {
  //   setWarCode(e.target.value);

  //   const payloadUniqueCust = {
  //     data: {
  //       CODE: e.target.value.toString(),
  //       TYPE: "WAREHOUSE_NAME",
  //     },
  //     method: "GetCodeUniqueValidation",
  //     tid: "144",
  //     type: "rpc",
  //     username: "admin",
  //   };
  //   sendRequest(
  //     ItemMaster.GetCodeUniqueValidation,
  //     "POST",
  //     payloadUniqueCust,
  //     getCustCode,
  //     accessToken
  //   );
  // };

  // Uncomment and use this if needed
  // const getCustCode = (data: any) => {
  //   if (data?.Result[0].VALIDATION_RESULT === "TRUE") {
  //     setValidation(true);
  //   } else {
  //     setValidation(false);
  //   }
  // };

  return (
    <div className="w-full h-full mx-auto bg-[#E1EFF2] rounded-[6px] border-customgreen border py-10 px-20 tablet:w-full">
      <div className="grid grid-cols-[130px_auto]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="active">
          Active
        </label>
        <ToggleSwitch
  id="active"
  checked={active}
  onChange={handleActive}
  fieldname="active"
  disabled={false}
/>      </div>

      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="taxName">
          Name<span className="text-red-600">*</span>
        </label>
        <div className="flex flex-col">
        <UseInput
  type="text"
  id="taxNameInput"
  onChange={handleTaxName2 as any}
  value={taxName1}
  isRequired={true}
  placeholder="Enter Tax Name"
  onClick={() => {}}
  disabled={false}
  onBlur={() => {}}
  name="taxName"
  inputClassName=""
  checked={false}
  step={"1"}
/>          {!taxName1 && isError && (
            <div className="items-center flex gap-2 text-[14px] relative text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Tax Name</span>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="taxRate">
          Rate<span className="text-red-600">*</span> <span>(%)</span>
        </label>
        <div className="flex flex-col">
        <UseInput
  type="number"
  id="taxRateInput"
  isRequired={true}
  value={taxRate1}
  onChange={handlTaxeRate2 as any}
  placeholder="Enter Tax Rate"
  onClick={() => {}}
  disabled={false}
  onBlur={() => {}}
  name="taxRate"
  inputClassName=""
  checked={false}
  step={"1"}
/>          {!taxRate1 && isError && (
            <div className="items-center flex gap-2 text-[14px] relative text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Tax Rate</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaxLeftForm;