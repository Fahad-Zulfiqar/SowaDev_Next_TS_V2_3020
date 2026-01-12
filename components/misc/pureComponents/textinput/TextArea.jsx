import React, { useState, useEffect } from "react";

const TextArea = ({
  placeHolder = "",
  isDisabled = false,
  onChange = () => {},
  isRequired = false,
  value = "",
  onBlur = () => {},
  fieldname = "",
  inputClassName = "",
}) => {
  return (
    <div className="py-2">
      <textarea
        className={`w-full ${inputClassName} bg-white focus:outline-none outline-none focus:unset min-h-[100px] border-b py-[8px] pl-[12px] pr-[36px]`}
        rows="3"
        placeholder={placeHolder??""}
        value={value ?? ""}
        name={fieldname??""} 
        disabled={isDisabled}
        onChange={onChange ?? (() => {})}
        onBlur={onBlur ?? (() => {})} 
        required={isRequired} 
      />
    </div>
  );
};

export default TextArea;
