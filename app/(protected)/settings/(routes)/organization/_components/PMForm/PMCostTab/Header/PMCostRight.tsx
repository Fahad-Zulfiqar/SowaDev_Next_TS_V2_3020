import React from 'react';
import InputHook from '../../../../../../../../../components/misc/pureComponents/textinput/InputHook';
import UseSelect from '../../../../../../../../../components/misc/pureComponents/textinput/UseSelect';
import { FaAngleDown } from 'react-icons/fa';
import { FaPencil } from 'react-icons/fa6';

interface PMCostRightProps {}

type PmcostRightProps = {
    // define the props here
  };
  
  const PMCostRight: React.FC<PmcostRightProps> = () => {
    // component code here
  // const options = [
  //   { value: 'options1', label: 'history' }
  // ];

  return (
    <div>
      <div className="gap-10 flex-col md:flex-row items-start w-full h-full bg-[#e1eff2] rounded-[6px] shadow-md shadow-blue-50 border border-customgreen p-8">
        <div className="grid grid-cols-[190px_auto] mb-[12px] mt-4">
          <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
            Last Price
          </label>
          <select
  id="code"
  className="bg-white focus:outline-none focus:unset border-b py-[8px] pl-[12px] pr-[36px]"
>
  <option className="text-right border-1">history</option>
</select>
        </div>
        <div className="flex items-center mt-4">
          <div className="flex items-center">
            <label
              className="min-w-[190px] p-[8px] font-[500] text-[14px]"
              htmlFor="code"
            >
              Average Price
            </label>
            <InputHook
  type="text"
  id="code"
  placeholder="CALC RO"
  onClick={() => console.log('onClick')}
  disabled={false}
  isRequired={false}
  value=""
  onBlur={() => console.log('onBlur')}
  name="code"
  inputClassName="input-hook"
  checked={false}
  step={"1"}
/>          </div>
          <div className="grid grid-cols-[190px_auto] mb-[12px]">
            <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
              Std Price
            </label>
            <InputHook
  type="text"
  id="code"
  inputClassName="bg-white focus:outline-none focus:unset border-b py-[8px] pl-[12px] pr-[36px]"
  placeholder="CALC RO"
  onClick={() => console.log('onClick')}
  disabled={false}
  isRequired={false}
  value=""
  onBlur={() => console.log('onBlur')}
  name="code"
  checked={false}
  step={"1"}
/>          </div>
        </div>
        <div className="grid grid-cols-[190px_auto] mb-[12px] relative">
          <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
            GL Group
          </label>
          <div className="bg-white text-[14px] focus:outline-none focus:unset border-b py-[8px] pl-[12px] pr-[36px]">
  <UseSelect
    options={[
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' },
    ]}
    optionKeyId="value"
    optionKeyValue="label"
    id="code"
    value=""
    onChange={() => console.log('onChange')}
    onBlur={() => console.log('onBlur')}
    placeholder="Slect"
    disabled={false}
    required={false}
  />
</div>        </div>
        <div className="grid grid-cols-[190px_auto] mb-[12px] relative">
          <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
            GLA/C#
          </label>
          <div className="bg-white text-[14px] focus:outline-none focus:unset border-b py-[8px] pl-[12px] pr-[36px]">
  <UseSelect
    id="code"
    options={[
      { value: 'option1', label: 'Option 1' },
      { value: 'option2', label: 'Option 2' },
    ]}
    optionKeyId="value"
    optionKeyValue="label"
    value=""
    onChange={() => console.log('onChange')}
    onBlur={() => console.log('onBlur')}
    placeholder="Select an option"
    disabled={false}
    required={false}
  />
</div>        </div>
        <div className="grid grid-cols-[190px_auto] mb-[12px]">
          <label className="p-[8px] font-[500] text-[14px]" htmlFor="code">
            Notes
          </label>
          <textarea
            id="code"
            className="bg-white focus:outline-none focus:unset h-[100px] border-b py-[8px] pl-[12px] pr-[36px]"
          />
        </div>
      </div>
    </div>
  );
};

export default PMCostRight;