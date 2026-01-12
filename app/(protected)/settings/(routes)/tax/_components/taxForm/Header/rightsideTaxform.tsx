"use client";

import React, { useEffect, useState, ChangeEvent } from "react";
import { FaCircleInfo } from "react-icons/fa6";
import UseInput from "../../../../../../../../components/misc/pureComponents/textinput/InputHook";
import UseSelect from "../../../../../../../../components/misc/pureComponents/textinput/UseSelect";
import { useSelector } from "react-redux";
import { Inventory } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant";
import useApiFetch from "../../../../../../../../customHook/useApiFetch";

interface TaxRuleRightProps {
  isError: boolean;
  province: string;
  setProvince: (value: string) => void;
  country: string;
  setCountry: (value: string) => void;
  setCountryName: (value: string) => void;
  taxName: string;
  setTaxName: (value: string) => void;
  taxRate: number;
  settaxRate: (value: number) => void;
}

const TaxRuleRight: React.FC<TaxRuleRightProps> = ({
  isError,
  province,
  setProvince,
  country,
  setCountry,
  setCountryName,
  taxName,
  setTaxName,
  taxRate,
  settaxRate,
}) => {
  const [provinceStateList, setProvinceStateList] = useState<
    { PROSTA_ID: string; PROVIENCE_NAME: string }[]
  >([]);
  const [error, sendRequest] = useApiFetch();

  const handleCountry = (e: ChangeEvent<HTMLSelectElement>) => {
    const selectedId = e.target.value;
    const selectedOption = countryList.find((option) => option.id === selectedId);

    setCountry(selectedOption?.id || "");
    setCountryName(selectedOption?.label || "");
  };

  const handleProvinceState = (e: ChangeEvent<HTMLSelectElement>) => {
    setProvince(e.target.value);
  };

  const handlTaxName = (e: ChangeEvent<HTMLInputElement>) => {
    setTaxName(e.target.value);
  };

  const handleTaxRate = (e: ChangeEvent<HTMLInputElement>) => {
    settaxRate(Number(e.target.value));
  };

  const countryList = [
    { id: "US", label: "United States" },
    { id: "CA", label: "Canada" },
  ];

  const handleProvince = (data: any) => {
    if (data?.Result) {
      setProvinceStateList(data.Result);
    } else {
      console.error("Provinces data is missing or malformed", data);
    }
  };

  const payloadProvince = {
    data: {
      FINZ_FLAG: "",
      OFFSET: "",
      ORDER: "",
      RNUM_FROM: "",
      RNUM_TO: "",
      SEARCH: "",
      VOID_FLAG: "",
    },
    action: "Inventory",
    method: "GetProvinceState",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  const Token =
    typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null;

    useEffect(() => {
      if (country) {
        sendRequest(
          (Inventory as any).GetProvinceState,
          "POST",
          payloadProvince,
          handleProvince,
          Token
        );
      }
    }, [country]);
  return (
    <div className="w-full h-full bg-[#E1EFF2] rounded-[6px] border-customgreen border py-12 px-12 tablet:w-full">
      {/* Country Selection */}
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="country">
          Country
        </label>
        <div className="flex flex-col">
        <UseSelect
  options={countryList}
  optionKeyId="id"
  optionKeyValue="label"
  id="countrySelect"
  value={country}
  onChange={handleCountry}
  onBlur={() => {}}
  placeholder="Please Select"
  disabled={false}
  required={true}
/>          {!country && isError && (
            <div className="items-center flex gap-2 text-[14px] relative text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Country</span>
            </div>
          )}
        </div>
      </div>

      {/* Province Selection */}
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="province">
          Province
        </label>
        <div>
        <UseSelect
  options={provinceStateList}
  optionKeyId="PROSTA_ID"
  optionKeyValue="PROVIENCE_NAME"
  id="provinceSelect"
  value={province}
  onChange={handleProvinceState}
  onBlur={() => {}}
  placeholder={
    provinceStateList.length === 0 ? "Loading provinces..." : "Please Select"
  }
  disabled={false}
  required={true}
/>
          {!province && isError && (
            <div className="items-center flex gap-2 text-[14px] relative text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Province</span>
            </div>
          )}
        </div>
      </div>

      {/* Tax Name */}
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="taxName">
          Name<span className="text-red-600">*</span>
        </label>
        <div className="flex flex-col">
        <UseInput
  type="text"
  id="taxNameInput"
  value={taxName}
  onChange={handlTaxName as any}
  placeholder="Enter Tax Name"
  isRequired={true}
  onClick={() => {}}
  disabled={false}
  onBlur={() => {}}
  name="taxName"
  inputClassName=""
  checked={false}
  // step={1}
/>          {!taxName && isError && (
            <div className="items-center flex gap-2 text-[14px] relative text-customblack">
              <FaCircleInfo />
              <span className="text-red-500">Please Enter Tax Name</span>
            </div>
          )}
        </div>
      </div>

      {/* Tax Rate */}
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="taxRate">
          Rate<span className="text-red-600">*</span> <span>(%)</span>
        </label>
        <div className="flex flex-col">
        <UseInput
  type="number"
  id="taxRateInput"
  value={taxRate}
  onChange={handleTaxRate as any}
  isRequired={true}
  placeholder="Enter Tax Rate"
  onClick={() => {}}
  disabled={false}
  onBlur={() => {}}
  name="taxRate"
  inputClassName=""
  checked={false}
  // step={1}
/>          {!taxRate && isError && (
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

export default TaxRuleRight;
