import React from "react"

interface UseInputProps {
  type?: string
  placeholder?: string
  id?: string
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
  onClick?: React.MouseEventHandler<HTMLInputElement>;
  disabled?: boolean
  isRequired?: boolean
  value?: string | number
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  name?: string
  inputClassName?: string
  checked?: boolean
  step?: string
}

const UseInput: React.FC<UseInputProps> = ({
  type = "",
  placeholder = "",
  id,
  onChange = () => {},
  onClick = () => {},
  disabled,
  isRequired,
  value,
  onBlur = () => {},
  name,
  inputClassName,
  checked,
  step,
}) => {
  return (
    <input
      id={""}
      name={""}
      type={type}
      disabled={disabled}
      {...(isRequired ? { required: true } : {})}
      // value={value}
      // value={value ?? (type === "number" ? 0 : "")}
      value={typeof value === "number" && isNaN(value) ? "" : (value ?? (type === "number" ? 0 : ""))}
      onChange={onChange}
      onClick={() => {}}
      onBlur={() => {}}
      placeholder={placeholder}
      checked={checked}
      step={"0.01"}
      className={`focus:unset w-full border-b px-3 py-2 focus:outline-none ${
        disabled == true ? "cursor-not-allowed bg-[#F6FAFB]" : ""
      } ${inputClassName}`}
    />
  )
}

export default UseInput
