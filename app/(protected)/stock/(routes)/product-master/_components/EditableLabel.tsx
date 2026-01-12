"use client"
import { KeyboardEvent, useState } from "react"

interface EditableLabelProps {
  value: string
  onChange: (value: string) => void
  showAsterisk?: boolean
  className?: string
}

const EditableLabel: React.FC<EditableLabelProps> = ({ value, onChange, showAsterisk = false, className = "" }) => {
  const [isEditing, setIsEditing] = useState<boolean>(false)
  const [tempValue, setTempValue] = useState<string>(value)

  const handleSave = () => {
    if (tempValue.trim() !== "") {
      onChange(tempValue)
    }
    setIsEditing(false)
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSave()
    }
  }

  return (
    <div className={`flex items-center p-[8px] text-[14px] font-[500] ${className}`}>
      <div className="flex h-[24px] items-center gap-1">
        {isEditing ? (
          <>
            <input
              className="min-w-[40px] rounded border border-gray-300 px-1 py-0 text-[14px] leading-normal outline-none"
              style={{ height: "40px" }}
              autoFocus
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
              onBlur={handleSave}
              onKeyDown={handleKeyDown}
            />
            {showAsterisk && <span className="text-red-600">*</span>}
          </>
        ) : (
          <>
            <button
              type="button"
              className="cursor-pointer rounded px-0.5 hover:bg-gray-100"
              style={{ height: "20px" }}
              onClick={() => setIsEditing(true)}
            >
              {value}
            </button>
            {showAsterisk && <span className="text-red-600">*</span>}
          </>
        )}
      </div>
    </div>
  )
}

export default EditableLabel
