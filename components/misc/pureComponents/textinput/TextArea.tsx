import React, { useState, useEffect, ChangeEvent, FocusEvent } from "react"

interface TextAreaProps {
  label?: string // Make it optional with ?
  placeHolder?: string
  isDisabled?: boolean
  onChange?: (e: ChangeEvent<HTMLTextAreaElement>) => void
  isRequired?: boolean
  value?: string
  onBlur?: (e: FocusEvent<HTMLTextAreaElement>) => void
  fieldname?: string
  inputClassName?: string
}

const TextArea: React.FC<TextAreaProps> = ({
  placeHolder = "",
  isDisabled = false,
  onChange,
  isRequired = false,
  value = "",
  onBlur,
  fieldname = "",
  inputClassName = "",
}) => {
  return (
    <div className="py-2">
      <textarea
        className={`w-full ${inputClassName} focus:unset min-h-[100px] border-b bg-white py-[8px] pl-[12px] pr-[36px] outline-none focus:outline-none`}
        rows={3}
        placeholder={placeHolder ?? ""}
        value={value ?? ""}
        name={fieldname ?? ""}
        disabled={isDisabled}
        onChange={onChange ?? (() => {})}
        onBlur={onBlur ?? (() => {})}
        required={isRequired}
      />
    </div>
  )
}

export default TextArea
