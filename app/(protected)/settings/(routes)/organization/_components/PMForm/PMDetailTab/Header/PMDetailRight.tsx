import React, { useState } from "react";
import { FaAngleDown } from "react-icons/fa";
import { FaPencil } from "react-icons/fa6";
import UseInput from '../../../../../../../../../components/misc/pureComponents/textinput/InputHook'
import ToggleSwitch from '../../../../../../../../../components/misc/pureComponents/textinput/toggleswitch/ToggleSwitch'
import UseSelect from "../../../../../../../../../components/misc/pureComponents/textinput/UseSelect";

// Define the type of your options (if it's not defined already)
interface Option {
  value: string;
  label: string;
}

const PMDetailRight = () => {
  const [value, setValue] = useState<string>(''); // Proper typing for value

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => { // Correct event type for input change
    setValue(e.target.value);
    console.log("Input Changed:", e.target.value);
  };

  const options: Option[] = [ // Define options with types
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  const [selectedValue, setSelectedValue] = useState<string>(''); // Proper typing for selectedValue

  const handleSelectChange = (selectedOption: any) => { // Typing for selected option
    setSelectedValue(selectedOption.value);
    console.log("Select Changed:", selectedOption.value);
  };

  return (
    <div className="w-full h-full bg-[#E1EFF2] rounded-[6px] border-customgreen border py-10 px-10 tablet:w-full">
      {/* Toggle switches */}
      <div className="grid grid-cols-[150px_auto] items-center mb-[12px]">
        <div></div>
        <div className="flex items-center justify-between flex-wrap">
          <div className="grid grid-cols-[130px_auto]">
            <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">Active</label>
e          </div>
        </div>
      </div>

      {/* Select Inputs with TypeScript typing */}
      <div className="grid grid-cols-[auto_auto] gap-4 mb-[12px]">
        <div className="grid grid-cols-[150px_auto] relative">
          <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">Type</label>
          <UseSelect
            id="type-select"
            options={options}
            optionKeyId="value"
            optionKeyValue="label"
            value={selectedValue}
            onChange={handleSelectChange}
            onBlur={() => {}}
            placeholder="Select Type"
            disabled={false}
            required={true}
          />
        </div>
        <div className="grid grid-cols-[150px_auto] relative">
          <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">Class</label>
          <UseSelect
            id="class-select"
            options={options}
            optionKeyId="value"
            optionKeyValue="label"
            value={selectedValue}
            onChange={handleSelectChange}
            onBlur={() => {}}
            placeholder="Select Class"
            disabled={false}
            required={true}
          />
        </div>
      </div>

      {/* Additional form fields... */}
      <div className="grid grid-cols-[auto_auto] gap-4 mb-[12px]">
        <div className="grid grid-cols-[150px_auto] relative">
          <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">Group</label>
          <UseSelect
            id="group-select"
            options={options}
            optionKeyId="value"
            optionKeyValue="label"
            value={selectedValue}
            onChange={handleSelectChange}
            onBlur={() => {}}
            placeholder="Select Group"
            disabled={false}
            required={true}
          />
        </div>
        <div className="grid grid-cols-[150px_auto] relative">
          <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">Sub Group</label>
          <UseSelect
            id="sub-group-select"
            options={options}
            optionKeyId="value"
            optionKeyValue="label"
            value={selectedValue}
            onChange={handleSelectChange}
            onBlur={() => {}}
            placeholder="Select Sub Group"
            disabled={false}
            required={true}
          />
        </div>
      </div>

      {/* Item dimensions */}
      <div className="grid grid-cols-[150px_auto] mb-[12px]">
        <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">Item L X W X H</label>
        <div className="grid grid-cols-[auto_auto_auto_34%] text-[14px] gap-4 relative">
        <UseInput
  type="number"
  placeholder="Length"
  id="length"
  onClick={() => console.log('onClick')}
  disabled={false}
  isRequired={false}
  value=""
  onBlur={() => console.log('onBlur')}
  name="length"
  inputClassName="input-class"
  checked={false}
  step={"1"}
/>

<UseInput
  type="number"
  placeholder="Width"
  id="width"
  onClick={() => console.log('onClick')}
  disabled={false}
  isRequired={false}
  value=""
  onBlur={() => console.log('onBlur')}
  name="width"
  inputClassName="input-class"
  checked={false}
  step={"1"}
/>

<UseInput
  type="number"
  placeholder="Height"
  id="height"
  onClick={() => console.log('onClick')}
  disabled={false}
  isRequired={false}
  value=""
  onBlur={() => console.log('onBlur')}
  name="height"
  inputClassName="input-class"
  checked={false}
  step={"1"}
/>          <UseSelect
            id="item-dim-select"
            options={options}
            optionKeyId="value"
            optionKeyValue="label"
            value={selectedValue}
            onChange={handleSelectChange}
            onBlur={() => {}}
            placeholder="Select Dimension"
            disabled={false}
            required={true}
          />
        </div>
      </div>

      {/* Other sections... */}
    </div>
  );
};

export default PMDetailRight;
