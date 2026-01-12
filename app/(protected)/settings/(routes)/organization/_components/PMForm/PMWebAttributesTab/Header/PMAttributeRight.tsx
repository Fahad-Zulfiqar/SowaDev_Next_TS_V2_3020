import { useRef } from 'react';

import { FaPencil } from 'react-icons/fa6';
import { FaAngleDown } from 'react-icons/fa';
import React, { useState, ChangeEvent } from 'react';
import UseInput from './../../../../../../../../../components/misc/pureComponents/textinput/InputHook';
import ToggleSwitch from '../../../../../../../../../components/misc/pureComponents/textinput/toggleswitch/ToggleSwitch';
import QuillEditor from './../../../../../../../../../components/misc/pureComponents/editor/QuillEditor';

// Defining the functional component with the correct types
const PMAttributeRight: React.FC = () => {

    // Defining state with types
    const [inputValue, setInputValue] = useState<string>('');

    // Handling the change event with proper typing for the event
    const inputRef = useRef<HTMLInputElement>(null);

    const handleInputChange = () => {
      if (inputRef.current) {
        setInputValue(inputRef.current.value);
      }
    };    // Editor handler function
    const editorHandler = (html: string, text: string): void => {
        //console.log(html, text)
    };

    return (
        <div className="w-full h-[340px] mx-auto bg-[#E1EFF2] rounded-[6px] border-customgreen border p-10 tablet:w-full">
            <div className="grid grid-cols-[1fr_150px] items-center gap-[18px] mb-[12px]">
            <UseInput
  value={inputValue}
  onChange={handleInputChange}
  type="text"
  id=""
  onClick={() => console.log("Input clicked")}
  disabled={false}
  isRequired={false}
  onBlur={() => console.log("Input blurred")}
  name="my-input"
  inputClassName="my-input-class"
  checked={false}
  step={"1"}
/>              <div className="flex items-center gap-[18px]">
                <ToggleSwitch
  id="my-toggle-switch"
  onChange={() => console.log("Toggle switch changed")}
  fieldname="my-field"
  disabled={false}
/>                    <p>Active</p>
                </div>
            </div>
            <QuillEditor
  toolid={"drawerHome"}
  func={editorHandler}
  data={{}}
/>        </div>
    );
};

export default PMAttributeRight;
