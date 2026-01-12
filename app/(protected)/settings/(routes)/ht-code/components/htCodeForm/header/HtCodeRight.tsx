import React from "react";
import ToggleSwitch from "../../../../../../../../components/misc/pureComponents/textinput/toggleswitch/ToggleSwitch";
import UseInput from "../../../../../../../../components/misc/pureComponents/textinput/InputHook";


interface HtCodeRightProps {
  active: boolean;
  setActive: (value: boolean) => void;
  forex: string;
  setForex: (value: string) => void;
  overheads: string;
  setOverheads: (value: string) => void;
  lcCode: string;
  setLcCode: (value: string) => void;
  transportFee: string;
  setTransportFee: (value: string) => void;
}

const HtCodeRight: React.FC<HtCodeRightProps> = ({
  active,
  setActive,
  forex,
  setForex,
  overheads,
  setOverheads,
  lcCode,
  setLcCode,
  transportFee,
  setTransportFee,
}) => {
  const handleActive = (event: { target: { checked: any; }; }) => {
    setActive(event.target.checked);
  };
  const handleForex = (e: { target: { value: any; }; }) => {
    setForex(e.target.value);
  };
  const handleLcCode = (e: { target: { value: any; }; }) => {
    setLcCode(e.target.value);
  };
  const handleTransportFee = (e: { target: { value: any; }; }) => {
    setTransportFee(e.target.value);
  };
  const handleOverheads = (e: { target: { value: any; }; }) => {
    setOverheads(e.target.value);
  };
  return (
    <div className="w-full h-full mx-auto bg-[#E1EFF2] rounded-[6px] border-customgreen  border py-10 px-20 tablet:w-full">
      <div className="grid grid-cols-[170px_auto] items-center mb-[12px]">
        <div></div>
        <div className="flex items-center justify-between flex-wrap">
          <div className="grid grid-cols-[130px_auto]">
            <label className=" p-[8px] font-[500] text-[14px]" htmlFor="code">
              Active
            </label>
            <ToggleSwitch
              id="active"
              checked={active}
              onChange={handleActive} fieldname={undefined} disabled={undefined}              
            />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className=" p-[8px] font-[500] text-[14px]" htmlFor="code">
          LC Code
        </label>
        <div className="flex flex-col">
          <UseInput
            type="text"
            isRequired={true}
            value={lcCode}
            onChange={() => handleLcCode}
            // disabled={!!CusteditDetForm?.CUSTOMER_CODE}
            placeholder=" LC Code" id={undefined} onClick={undefined} disabled={undefined} onBlur={undefined} name={undefined} inputClassName={undefined} checked={undefined} step={undefined}          />
        </div>
      </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Forex
        </label>
        <div className="flex flex-col">
          <UseInput
            type="text"
            placeholder="Forex"
            onChange={() => handleForex}
            value={forex} id={undefined} onClick={undefined} disabled={undefined} isRequired={undefined} onBlur={undefined} name={undefined} inputClassName={undefined} checked={undefined} step={undefined}            // isRequired={true}
          />
        </div>
      </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Transportation Fee
        </label>
        <div className="flex flex-col">
          <UseInput
            type="text"
            placeholder="Transportation Fee"
            onChange={() => handleTransportFee}
            value={transportFee} id={undefined} onClick={undefined} disabled={undefined} isRequired={undefined} onBlur={undefined} name={undefined} inputClassName={undefined} checked={undefined} step={undefined}            // isRequired={true}
          />
        </div>
      </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Overheads
        </label>
        <div className="flex flex-col">
          <UseInput
            type="text"
            placeholder="Overheads"
            onChange={() => handleOverheads}
            value={overheads} id={undefined} onClick={undefined} disabled={undefined} isRequired={undefined} onBlur={undefined} name={undefined} inputClassName={undefined} checked={undefined} step={undefined}            // isRequired={true}
          />
        </div>
      </div>
    </div>
  );
};

export default HtCodeRight;
