import React from "react";
import UseSelect from "../../../../../../../../../components/misc/pureComponents/textinput/UseSelect";
import InputHook from "../../../../../../../../../components/misc/pureComponents/textinput/InputHook";

// Define the props for InputHook component
interface InputHookProps {
  type: string;
  name: string;
  className: string;
  placeholder?: string;
}

const PMCostLeft: React.FC = () => {
  return (
    <div className="bg-blackflex gap-10 sm:w-full flex-col sm:h-full items-start w-full h-full bg-[#e1eff2] rounded-[6px] shadow-md shadow-blue-50 border border-customgreen px-6 py-3">
      <div className="grid grid-cols-[190px_auto] mb-[12px] mb-4 p-4">
        <label className="font-[500] text-[14px]" htmlFor="code"></label>
        <div className="flex justify-between w-[100%]">
          <div className="w-[75%]">
            <label
              className="p-[90px] font-[500] text-[14px] text-black font-bold"
              htmlFor="code"
            >
              Current
            </label>
          </div>
          <div className="w-[25%]">
            <label
              className="p-[8px] font-[500] text-[14px] flex text-black font-bold"
              htmlFor="code"
            >
              Projected
            </label>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-[190px_auto] mb-[12px]">
        <label className="font-[500] text-[14px]" htmlFor="code">
          Landed Cost
        </label>
        <div className="flex justify-between w-[100%]">
          <div className="w-[40%]">
          <input
  type="text"
  name="mfg-part"
  style={{
    maxWidth: '250px',
    width: '100%',
    backgroundColor: 'white',
    padding: '6px',
    boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',
    outline: 'none',
    fontSize: '12px'
  }}
  placeholder="RO from Cost"
/>          </div>
<div className="flex justify-between w-[100%]">
  <div className="w-[40%]">
    <input
      type="text"
      name="mfg-part"
      style={{
        maxWidth: '250px',
        width: '100%',
        backgroundColor: 'white',
        padding: '6px',
        boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',
        outline: 'none',
        fontSize: '12px'
      }}
      placeholder="RO from Cost"
    />
  </div>
</div>        </div>
      </div>

      <div className="grid grid-cols-[190px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Profit Margin
        </label>
        <div className="flex justify-between w-[100%]">
  <div className="w-[40%]">
    <input
      type="text"
      name="mfg-part"
      style={{
        maxWidth: '250px',
        width: '100%',
        backgroundColor: 'white',
        padding: '6px',
        boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',
        outline: 'none',
        fontSize: '12px'
      }}
      placeholder="RO from Cost"
    />
</div>     
<div className="w-[40%]">
  <input
    type="text"
    name="mfg-part"
    style={{
      maxWidth: '250px',
      width: '100%',
      backgroundColor: 'white',
      padding: '3px',
      boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',
      outline: 'none',
      fontSize: '12px'
    }}
    placeholder="00.00 %"
  />
</div>
</div>
</div>
<div className="grid grid-cols-[190px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          List Cost
        </label>
        <div className="flex justify-between w-[100%]">
  <div className="w-[40%]">
    <input
      type="text"
      name="mfg-part"
      style={{
        maxWidth: '250px',
        width: '100%',
        backgroundColor: 'white',
        padding: '3px',
        boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',
        outline: 'none',
        fontSize: '12px'
      }}
      placeholder="00.00"
    />
  </div>
  <div className="w-[40%]">
  <input
    type="text"
    name="mfg-part"
    style={{
      maxWidth: '250px',
      width: '100%',
      backgroundColor: 'white',
      padding: '3px',
      boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',
      outline: 'none',
      fontSize: '12px'
    }}
    placeholder="00.00"
  />
</div>
        </div>
      </div>

      <div className="grid grid-cols-[190px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
          Effective Date
        </label>
        <div className="flex justify-between w-[100%]">
  <div className="w-[40%]">
    <input
      type="date"
      name="mfg-part"
      style={{
        maxWidth: '250px',
        width: '100%',
        backgroundColor: 'white',
        padding: '3px',
        boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',
        outline: 'none',
        fontSize: '12px'
      }}
    />
  </div>
  <div className="w-[40%]">
  <input
    type="date"
    name="mfg-part"
    style={{
      maxWidth: '250px',
      width: '100%',
      backgroundColor: 'white',
      padding: '3px',
      boxShadow: '0 0 0 0 rgba(0, 0, 0, 0)',
      outline: 'none',
      fontSize: '12px'
    }}
  />
</div>        </div>
      </div>
    </div>
  );
};

export default PMCostLeft;