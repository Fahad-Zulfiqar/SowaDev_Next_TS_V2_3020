import { useState } from "react"
import {
  StylesConfig,
  DropdownIndicatorProps,
  CSSObjectWithLabel,
  ControlProps,
  OptionProps,
  SingleValue,
  ActionMeta,
} from "react-select"
import CreatableSelect from "react-select/creatable"

interface CreatableDropdownProps {
  value: any[]
  handleCreateOption: (option: string) => void
  slectedOption: (newValue: SingleValue<OptionType>, actionMeta: ActionMeta<OptionType>) => void
}

interface OptionType {
  value: string
  label: string
}

const CreatAbleDropdown: React.FC<CreatableDropdownProps> = ({ value, handleCreateOption, slectedOption }) => {
  const customStyles: StylesConfig<OptionType, false> = {
    dropdownIndicator: (provided: CSSObjectWithLabel, state: DropdownIndicatorProps<OptionType, false>) => ({
      ...provided,
      display: "none", // hide the dropdown indicator (arrow)
    }),
    control: (provided: CSSObjectWithLabel, state: ControlProps<OptionType, false>) => ({
      height: "32px",
      boxShadow: state.isFocused ? "none" : provided.boxShadow,
      ":hover": {
        borderColor: "lightGray",
      },
    }),
    option: (provided: CSSObjectWithLabel, state: OptionProps<OptionType, false>) => ({
      ...provided, //additional pending...
      ":hover": {
        backgroundColor: "lightGray", // Hover styling
      },
    }),
  }
  const [options, setOptions] = useState<OptionType[]>([
    // pending for review
    { value: "Nutraunex", label: "Nutraunex" },
    { value: "Supplier", label: "Supplier" },
    { value: "Getz", label: "Getz" },
  ])

  console.log("creatable......")

  return (
    <CreatableSelect
      // className="w-full z-50  min-w-[200px] bg-white border-b border-b-gray-300 text-[14px] outline-none "
      classNames={{
        control: ({ isFocused }) =>
          `hover:border hover:border-gray-300 rounded-md ${isFocused ? "bg-gray-100 border-gray-300 outline-none" : ""} flex items-center`,
        container: () => "w-full",
        indicatorSeparator: () => "hidden",
        dropdownIndicator: () => "hidden",
        // option:({isHovered,isSelected})=>`${isSelected?"bg-blue-300 text-white":""} p-[0.5vw]`     original component ... pending for review
        option: ({ isSelected }) => `${isSelected ? "bg-blue-300 text-white" : ""} p-[0.5vw]`,
      }}
      // options={value}   original... pending for review
      value={options}
      menuPlacement="top"
      // styles={{
      //   control: (provided, state) => ({
      //     ...provided,
      //     borderBottom: state.isFocused ? '1px solid #007bff' : '1px solid #ccc', // Bottom border color
      //     borderRadius: 0,
      //     border:'none',
      //     boxShadow: 'none',

      //   }),
      // }}
      styles={customStyles}
      isClearable
      isSearchable
      placeholder="Add purchase"
      onCreateOption={handleCreateOption}
      onChange={slectedOption}
    />
  )
}

export default CreatAbleDropdown

//method to use

//   const [options,setOptions]= useState([
//   { value: 'Nutraunex', label: 'Nutraunex' },
//   { value: 'Supplier', label: 'Supplier' },
//   { value: 'Getz', label: 'Getz' },
// ])

// const handleCreateOption=(inputValue)=> {
//         const newOption = {
//             value: inputValue,
//             label: inputValue,
//         }
//         setOptions([...options,newOption])
// }

//             <CreatableDropdown value={options} handleCreateOption={handleCreateOption}/>
