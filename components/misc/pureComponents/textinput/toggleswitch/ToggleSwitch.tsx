import React, { useState } from "react"

interface ToggleSwitchProps {
  id?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  checked?: boolean
  fieldname?: string
  disabled?: boolean
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  id = "",
  onChange = () => {},
  checked = false,
  fieldname = "",
  disabled = false,
}) => {
  return (
    <div className="flex items-center justify-center">
      <label htmlFor={id} className="flex cursor-pointer items-center">
        <div className="relative">
          <input
            id={id}
            name={fieldname}
            type="checkbox"
            className="hidden"
            // checked={checked}
            checked={checked}
            onChange={onChange}
            disabled={disabled}
          />
          <div className="toggle-line h-3 w-8 rounded-full bg-blue-200 shadow-inner"></div>
          <div
            className={`toggle-dot absolute -top-[2px] left-0 h-4 w-4 rounded-full bg-gray-400 shadow ${
              checked ? "translate-x-full bg-sky-400" : ""
            }`}
          ></div>
        </div>
      </label>
    </div>
  )
}

export default ToggleSwitch
