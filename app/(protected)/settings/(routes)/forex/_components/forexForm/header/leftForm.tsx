import React, { ChangeEvent } from "react";
import UseInput from "../../../../../../../../components/misc/pureComponents/textinput/InputHook";
import TextArea from "../../../../../../../../components/misc/pureComponents/textinput/TextArea";
import { HtCodeLeftProps } from "../../../types/ForexTypes";

const HtCodeLeft: React.FC<HtCodeLeftProps> = ({
  code,
  setCode,
  name,
  setName,
  desc,
  setDesc,
  notes,
  setNotes,
}) => {
  const handleCode = (e: ChangeEvent<HTMLInputElement>) => {
    setCode(e.target.value);
  };
  const handleName = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };
  const handleDesc = (e: ChangeEvent<HTMLInputElement>) => {
    setDesc(e.target.value);
  };
  const handleNotes = (e: ChangeEvent<HTMLInputElement>) => {
    setNotes(e.target.value);
  };
  return (
    <div className="w-full h-full mx-auto bg-[#E1EFF2] rounded-[6px] border-customgreen  border py-10 px-20 tablet:w-full">
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className=" p-[8px] font-[500] text-[14px]" htmlFor="code">
          Code
        </label>
        <div className="flex flex-col">
          <UseInput
            type="text"
            isRequired={true}
            value={code}
            onChange={() => handleCode}
            // disabled={!!CusteditDetForm?.CUSTOMER_CODE}
            placeholder=" Code" id={undefined} onClick={undefined} disabled={undefined} onBlur={undefined} name={undefined} inputClassName={undefined} checked={undefined} step={undefined}          />
        </div>
      </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Name
        </label>
        <div className="flex flex-col">
          <UseInput
            type="text"
            placeholder="Name"
            onChange={() => handleName}
            value={name} id={undefined} onClick={undefined} disabled={undefined} isRequired={undefined} onBlur={undefined} name={undefined} inputClassName={undefined} checked={undefined} step={undefined}            
          // isRequired={true}
          />
        </div>
      </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Description
        </label>
        <div className="flex flex-col">
          <UseInput
            type="text"
            placeholder="Description"
            onChange={() => handleDesc}
            value={desc} id={undefined} onClick={undefined} disabled={undefined} isRequired={undefined} onBlur={undefined} name={undefined} inputClassName={undefined} checked={undefined} step={undefined}          // isRequired={true}
          />
        </div>
      </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Notes
        </label>
        <div className="flex flex-col">
          <TextArea
           
            placeHolder="Notes"
            onChange={()=>handleNotes}
            value={notes} isDisabled={undefined} isRequired={undefined} onBlur={undefined} fieldname={undefined} inputClassName={undefined}          // isRequired={true}
          />
        </div>
      </div>
    </div>
  );
};

export default HtCodeLeft;
