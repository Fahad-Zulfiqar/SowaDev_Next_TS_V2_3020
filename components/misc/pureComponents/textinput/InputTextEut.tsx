import React, { useState, useEffect } from "react";


interface InputTextEutProps {
  placeHolder?: string;
  isDisabled?: boolean;
  initialValue?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  value?: string | number;
  name?: string;
  classes?: string;
  label?: string;
}

const InputTextEut:React.FC<InputTextEutProps> = ({
  placeHolder,
  isDisabled,
  initialValue,
  onChange,
  type="",
  value,
  name="",
  classes = "",
  label=""
}) => {
  return (
    <div className="py-2">
      <input
        className={`w-full bg-white border-b border-b-gray-300 pl-2 py-1 text-[14px] outline-none mb-2 ${classes} ${
          isDisabled == true ? "bg-[#F6FAFB]  cursor-not-allowed" : ""
        }`}
        type={type ? type : "text"}
        placeholder={placeHolder}
        // value={value??""}
        value={typeof value === "number" && isNaN(value) ? "" : value ?? (type === "number" ? 0 : "")}

        onChange={onChange=()=>{}}
        disabled={isDisabled}
      />
    </div>
  );
};

export default InputTextEut;

//method to call in parent
//  const [inputValue, setInputValue] = useState('');
//    const handleInputChange = (e) => {
//   setInputValue(e.target.value);
// };
{
  /* <InputTextEut
        placeHolder="Enter text..."
        initialValue={inputValue}
        onChange={handleInputChange}
        value={inputValue}
      /> */
}
