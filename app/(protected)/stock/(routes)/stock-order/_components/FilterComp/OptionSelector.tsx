import React, { useState } from "react"
// import {Option} from "../../../../../../../types/stock/StockState";

interface Option {
  [key: string]: any
}

interface OptionSelectorProps {
  list: Option[]
  onChangeFun: (value: string) => void
  listName: string
  selectedItem?: string
  propertyName: string
}

const OptionSelector: React.FC<OptionSelectorProps> = ({
  list,
  onChangeFun,
  listName,
  selectedItem = "",
  propertyName,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    //setSearchTerm(e.target.value);
    onChangeFun(e.target.value)
    setIsOpen(true)
  }

  const handleOptionClick = (option: string) => {
    //setSearchTerm(option);
    onChangeFun(option)
    setIsOpen(false)
  }

  const handleInputClick = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className="relative w-full">
      <input
        type="text"
        value={selectedItem}
        onChange={handleInputChange}
        onClick={handleInputClick}
        placeholder={listName}
        className="w-full cursor-pointer rounded border px-4 py-2 focus:border-0 focus:outline-none"
      />
      {isOpen && (
        <ul className="absolute left-0 right-0 mt-1 max-h-32 overflow-y-auto rounded border border-gray-300 bg-white">
          {list
            .filter((option) => (option[propertyName] as string).toLowerCase().startsWith(selectedItem.toLowerCase()))
            .slice(0, 4) // Limit to 4 options
            .map((option, index) => (
              <li
                key={index}
                onClick={() => handleOptionClick(option[propertyName] as string)}
                className="cursor-pointer px-4 py-2 hover:bg-gray-100"
              >
                {option[propertyName]}
              </li>
            ))}
          {list
            .filter((option) => (option[propertyName] as string).toLowerCase().startsWith(selectedItem.toLowerCase()))
            .slice(4) // Display the rest of the options in scrollable view
            .map((option, index) => (
              <li
                key={index + 4}
                onClick={() => handleOptionClick(option[propertyName] as string)}
                className="cursor-pointer px-4 py-2 hover:bg-gray-100"
              >
                {option[propertyName]}
              </li>
            ))}
          {list.filter((option) =>
            (option[propertyName] as string).toLowerCase().startsWith(selectedItem.toLowerCase())
          ).length === 0 && <li className="px-4 py-2">No matching options</li>}
        </ul>
      )}
    </div>
  )
}

export default OptionSelector
