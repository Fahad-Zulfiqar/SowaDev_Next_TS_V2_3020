import { forwardRef, useEffect, useRef, useState } from "react"
import { RxCross2 } from "react-icons/rx"
import { useDispatch, useSelector } from "react-redux"
import { onNextFocus, setIsRemoveLot } from "../../../../app/(protected)/stock/(routes)/purchase/redux/Purchase.slice"
import { RootState } from "../../../../redux/store"
import React from "react"

export interface OptionType {
  [key: string]: any;
  value?: string;
  // label?: string;
}

interface DropdownProps {
  options: OptionType[];
  optionKey1: string | string[];
  optionKey2: string;
  showValue?: string;
  onSelectedOptionChanged: (option: OptionType) => void; 
  onNewOption?: (value: string) => void;
  placeholder?: string;
  inputClassName?: string;
  dropdownClassName?: string;
  customFocusKey?: string;
  isDisabled?: boolean;
  onClearInputValue?: boolean;
  onHandleFocus: () => void;
  onHandleBlur?: () => void;
  onClearValue?: () => void;
  isCreateOption?: boolean;
  onDefaultInput?: string;
}

const Dropdown = forwardRef<HTMLInputElement, DropdownProps>((props, ref) => {
  const {
    options,
    optionKey1,
    optionKey2,
    showValue = "",
    onSelectedOptionChanged,
    onNewOption,
    placeholder,
    inputClassName = "",
    dropdownClassName = "",
    customFocusKey = "",
    isDisabled = false,
    onClearInputValue = false,
    onHandleFocus,
    onHandleBlur = () => {},
    onClearValue = () => {},
    isCreateOption = false,
    onDefaultInput = "",
  } = props

  // State declarations
  const [inputValue, setInputValue] = useState<string>("")
  const [selectedOption, setSelectedOption] = useState<OptionType | null>(null)
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1)
  const [isDropdownFocused, setIsDropdownFocused] = useState<boolean>(false)
  const [filteredOptions, setFilteredOptions] = useState<OptionType[]>(options)
  const [dropdownPosition, setDropdownPosition] = useState<"top" | "bottom">("bottom")

  // Ref handling - simplified approach
  // Main ref will be the forwarded ref if provided, otherwise use internal ref
  const inputRef = useRef<HTMLInputElement>(null)
  const dropdownContainerRef = useRef<HTMLUListElement>(null)

  // Combine forwarded ref with internal ref
  useEffect(() => {
    if (ref) {
      if (typeof ref === "function") {
        ref(inputRef.current)
      } else {
        ref.current = inputRef.current
      }
    }
  }, [ref])

  const dispatch = useDispatch()
  const rowDataa = useSelector((state: RootState) => state.PurchaseSlices.subGridState)

  // Rest of your component logic remains the same
  useEffect(() => {
    const handleDropdownPosition = () => {
      if (inputRef.current) {
        const dropdownRect = inputRef.current.getBoundingClientRect()
        const viewportHeight = window.innerHeight
        setDropdownPosition(dropdownRect.bottom > viewportHeight ? "top" : "bottom")
      }
    }

    if (isDropdownFocused) {
      window.addEventListener("resize", handleDropdownPosition)
      handleDropdownPosition()
    }

    return () => {
      window.removeEventListener("resize", handleDropdownPosition)
    }
  }, [isDropdownFocused])

  const handleClickOutside = (event: MouseEvent) => {
    if (inputRef.current && !inputRef.current.contains(event.target as Node)) {
      setIsDropdownFocused(false)
    }
  }

  useEffect(() => {
    document.addEventListener("click", handleClickOutside)
    return () => {
      document.removeEventListener("click", handleClickOutside)
    }
  }, [])

  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      if (event.altKey && event.key === customFocusKey) {
        event.preventDefault()
        inputRef.current?.focus()
      }
    }

    document.addEventListener("keydown", handleKeyPress)
    return () => {
      document.removeEventListener("keydown", handleKeyPress)
    }
  }, [customFocusKey])

  useEffect(() => {
    handleDefaultInput()
  }, [onDefaultInput])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setInputValue(value)
    setSelectedOption(null)

    if (value.startsWith("?")) {
      setFilteredOptions(options)
    } else {
      const isNumericValue = /^\d+$/.test(value)
      const lowerCaseValue = value.toLowerCase()

      const filtered = options.filter((option) => {
        if (isNumericValue) {
          return (
            option[optionKey1 as string]?.toString().startsWith(lowerCaseValue) ||
            option[optionKey2]?.toString().startsWith(lowerCaseValue)
          )
        } else {
          if (Array.isArray(optionKey1)) {
            return optionKey1.some((key) => option[key]?.toString().toLowerCase().startsWith(lowerCaseValue))
          } else {
            return option[optionKey1]?.toLowerCase().startsWith(lowerCaseValue)
          }
        }
      })

      setFilteredOptions(filtered)
    }
  }

  const handleKeys = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      setHighlightedIndex((prev) => (prev <= 0 ? filteredOptions.length - 1 : prev - 1))
    } else if (e.key === "ArrowDown") {
      setHighlightedIndex((prev) => (prev === filteredOptions.length - 1 ? 0 : prev + 1))
    } else if (e.key === "Backspace") {
      setIsDropdownFocused(true)
      setInputValue("")
      setSelectedOption(null)
    } else if (e.key === "Enter") {
      e.preventDefault()
      if (highlightedIndex >= 0 && highlightedIndex < filteredOptions.length) {
        const selected = filteredOptions[highlightedIndex]
        setSelectedOption(selected)
        if (!onClearInputValue) {
          setInputValue(Array.isArray(optionKey1) ? selected[showValue] : selected[optionKey1])
        } else {
          setInputValue("")
        }
        setIsDropdownFocused(false)
        onSelectedOptionChanged(selected)
      } else {
        handleCreateNewOption(inputValue)
      }
    } else if (e.key === "Tab" && isDropdownFocused) {
      e.preventDefault()
      inputRef.current?.focus()
      setIsDropdownFocused(false)
    }
  }

  const handleCreateNewOption = (newOption: string) => {
    // console.log("Creating new option click:", newOption)
    // onNewOption(newOption)
    // setIsDropdownFocused(false)
    if (onNewOption) {
      onNewOption(newOption);
    } 
    
    setIsDropdownFocused(false);
  }

  const handleOptionClick = (option: OptionType) => {
    if (onClearInputValue) {
      setInputValue("")
    } else {
      setInputValue(Array.isArray(optionKey1) ? option[showValue] : option[optionKey1])
    }

    setSelectedOption(option)
    onSelectedOptionChanged(option)
    setIsDropdownFocused(false)
    dispatch(setIsRemoveLot(true))
  }

  const handleClearSelection = () => {
    setInputValue("")
    setSelectedOption(null)
    onClearValue()
    setIsDropdownFocused(false)
  }

  const handleInputFocus = () => {
    setIsDropdownFocused(true)
    onHandleFocus()
  }

  const handleDefaultInput = () => {
    setInputValue(onDefaultInput || "")
  }

  const handleClick = () => {
    setIsDropdownFocused((prev) => !prev)
  }

  return (
    <div className="relative w-full bg-[#f5f6f8]">
      <div className="relative flex w-full items-center border-gray-300">
        <input
          type="text"
          placeholder={placeholder}
          value={inputValue}
          ref={inputRef} // Using the combined ref here
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          onBlur={onHandleBlur}
          onKeyDown={handleKeys}
          disabled={isDisabled}
          className={`w-full min-w-[80px] rounded-[4px] pl-1 pr-4 text-[14px] ${
            isDisabled ? "bg-white" : "bg-white"
          } ${inputClassName} overflow-hidden overflow-ellipsis`}
        />
        {inputValue && !onDefaultInput && (
          <button type="button" className="absolute right-2 focus:outline-none" onClick={handleClearSelection}>
            <RxCross2 className="text-gray-400" />
          </button>
        )}
      </div>

      {isDropdownFocused && (
        <ul
          ref={dropdownContainerRef}
          className={`absolute z-[502] max-h-[144px] overflow-auto text-[14px] text-customblack ${
            dropdownPosition === "top" ? "bottom-full" : "top-full"
          } ${dropdownClassName}`}
        >
          {filteredOptions
            .filter((option) => option !== selectedOption)
            .map((option, index) => (
              <li
                key={index}
                className={`cursor-pointer overflow-hidden text-ellipsis whitespace-nowrap rounded-[4px] px-2 py-1 ${
                  highlightedIndex === index ? "bg-gray-200" : ""
                }`}
                onClick={() => handleOptionClick(option)}
              >
                {Array.isArray(optionKey1)
                  ? optionKey1.map((key) => <span key={key}>{option[key]} </span>)
                  : option[optionKey1]}
              </li>
            ))}
        </ul>
      )}
    </div>
  )
})

export default Dropdown

// import { useEffect, useRef, useState } from "react"
// import { RxCross2 } from "react-icons/rx"
// import { useDispatch, useSelector } from "react-redux"
// import { onNextFocus, setIsRemoveLot } from "../../../../app/(protected)/stock/(routes)/purchase/redux/Purchase.slice"
// import { RootState } from "../../../../redux/store"

// interface OptionType {
//   [key: string]: any;
//   value: string;
//   label: string;
// }

// interface OptionType2 {
//   value: string;
//   label: string;
// }

// interface DropdownProps {
//   options: OptionType[]
//   optionKey1: string | string[]
//   optionKey2: string
//   showValue?: string
//   onSelectedOptionChanged: (option: OptionType2) => void
//   onNewOption: (value: string) => void
//   placeholder?: string
//   inputClassName?: string
//   dropdownClassName?: string
//   customFocusKey?: string
//   isDisabled?: boolean
//   onClearInputValue?: boolean
//   onHandleFocus: () => void
//   onHandleBlur?: () => void
//   forwardedRef?: React.RefObject<HTMLInputElement>
//   onClearValue?: () => void
//   isCreateOption?: boolean
//   onDefaultInput?: string
// }

// const Dropdown: React.FC<DropdownProps> = ({
//   options,
//   optionKey1,
//   optionKey2,
//   showValue = "",
//   onSelectedOptionChanged,
//   onNewOption,
//   placeholder,
//   inputClassName = "",
//   dropdownClassName = "",
//   customFocusKey = "",
//   isDisabled = false,
//   onClearInputValue = false,
//   onHandleFocus,
//   onHandleBlur = () => {},
//   forwardedRef,
//   onClearValue = () => {},
//   isCreateOption = false,
//   onDefaultInput = "",
// }) => {
//   const [inputValue, setInputValue] = useState<string>("")
//   const [selectedOption, setSelectedOption] = useState<OptionType | null>(null)
//   const [highlightedIndex, setHighlightedIndex] = useState<number>(-1)
//   const [isDropdownFocused, setIsDropdownFocused] = useState<boolean>(false)
//   const [filteredOptions, setFilteredOptions] = useState<OptionType[]>(options)
//   const [dropdownPosition, setDropdownPosition] = useState<"top" | "bottom">("bottom")

//   const dropdownRef = forwardedRef || useRef<HTMLInputElement>(null)
//   const dropdownContainerRef = useRef<HTMLUListElement>(null)
//   const dispatch = useDispatch()
//   const rowDataa = useSelector((state: RootState) => state.PurchaseSlices.subGridState)

//   useEffect(() => {
//     const handleDropdownPosition = () => {
//       if (dropdownRef.current) {
//         const dropdownRect = dropdownRef.current.getBoundingClientRect()
//         const viewportHeight = window.innerHeight
//         setDropdownPosition(dropdownRect.bottom > viewportHeight ? "top" : "bottom")
//       }
//     }

//     if (isDropdownFocused) {
//       window.addEventListener("resize", handleDropdownPosition)
//       handleDropdownPosition()
//     }

//     return () => {
//       window.removeEventListener("resize", handleDropdownPosition)
//     }
//   }, [isDropdownFocused])

//   const handleClickOutside = (event: MouseEvent) => {
//     if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
//       setIsDropdownFocused(false)
//     }
//   }

//   useEffect(() => {
//     document.addEventListener("click", handleClickOutside)
//     return () => {
//       document.removeEventListener("click", handleClickOutside)
//     }
//   }, [])

//   useEffect(() => {
//     const handleKeyPress = (event: KeyboardEvent) => {
//       if (event.altKey && event.key === customFocusKey) {
//         event.preventDefault()
//         dropdownRef.current?.focus()
//       }
//     }

//     document.addEventListener("keydown", handleKeyPress)
//     return () => {
//       document.removeEventListener("keydown", handleKeyPress)
//     }
//   }, [customFocusKey])

//   useEffect(() => {
//     handleDefaultInput()
//   }, [onDefaultInput])

//   const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value
//     setInputValue(value)
//     setSelectedOption(null)

//     if (value.startsWith("?")) {
//       setFilteredOptions(options)
//     } else {
//       const isNumericValue = /^\d+$/.test(value)
//       const lowerCaseValue = value.toLowerCase()

//       const filtered = options.filter((option) => {
//         if (isNumericValue) {
//           return (
//             option[optionKey1 as string]?.toString().startsWith(lowerCaseValue) ||
//             option[optionKey2]?.toString().startsWith(lowerCaseValue)
//           )
//         } else {
//           if (Array.isArray(optionKey1)) {
//             return optionKey1.some((key) =>
//               option[key]?.toString().toLowerCase().startsWith(lowerCaseValue)
//             )
//           } else {
//             return option[optionKey1]?.toLowerCase().startsWith(lowerCaseValue)
//           }
//         }
//       })

//       setFilteredOptions(filtered)
//     }
//   }

//   const handleKeys = (e: React.KeyboardEvent<HTMLInputElement>) => {
//     if (e.key === "ArrowUp") {
//       setHighlightedIndex((prev) => (prev <= 0 ? filteredOptions.length - 1 : prev - 1))
//     } else if (e.key === "ArrowDown") {
//       setHighlightedIndex((prev) => (prev === filteredOptions.length - 1 ? 0 : prev + 1))
//     } else if (e.key === "Backspace") {
//       setIsDropdownFocused(true)
//       setInputValue("")
//       setSelectedOption(null)
//     } else if (e.key === "Enter") {
//       e.preventDefault()
//       if (highlightedIndex >= 0 && highlightedIndex < filteredOptions.length) {
//         const selected = filteredOptions[highlightedIndex]
//         setSelectedOption(selected)
//         if (!onClearInputValue) {
//           setInputValue(Array.isArray(optionKey1) ? selected[showValue] : selected[optionKey1])
//         } else {
//           setInputValue("")
//         }
//         setIsDropdownFocused(false)
//         onSelectedOptionChanged(selected)
//       } else {
//         handleCreateNewOption(inputValue)
//       }
//     } else if (e.key === "Tab" && isDropdownFocused) {
//       e.preventDefault()
//       dropdownRef.current?.focus()
//       setIsDropdownFocused(false)
//     }
//   }

//   const handleCreateNewOption = (newOption: string) => {
//     console.log("Creating new option click:", newOption)
//     onNewOption(newOption)
//     setIsDropdownFocused(false)
//   }

//   const handleOptionClick = (option: OptionType) => {
//     if (onClearInputValue) {
//       setInputValue("")
//     } else {
//       setInputValue(Array.isArray(optionKey1) ? option[showValue] : option[optionKey1])
//     }

//     setSelectedOption(option)
//     onSelectedOptionChanged(option)
//     setIsDropdownFocused(false)
//     dispatch(setIsRemoveLot(true))
//   }

//   const handleClearSelection = () => {
//     setInputValue("")
//     setSelectedOption(null)
//     onClearValue()
//     setIsDropdownFocused(false)
//   }

//   const handleInputFocus = () => {
//     setIsDropdownFocused(true)
//     onHandleFocus()
//   }

//   const handleDefaultInput = () => {
//     setInputValue(onDefaultInput || "")
//   }

//   const handleClick = () => {
//     setIsDropdownFocused((prev) => !prev)
//   }

//   return (
//     <div className="relative w-full bg-[#f5f6f8]">
//       <div className="relative flex w-full items-center border-gray-300">
//         <input
//           type="text"
//           placeholder={placeholder}
//           value={inputValue}
//           ref={dropdownRef}
//           onChange={handleInputChange}
//           onFocus={handleInputFocus}
//           onBlur={onHandleBlur}
//           onKeyDown={handleKeys}
//           disabled={isDisabled}
//           className={`w-full min-w-[80px] rounded-[4px] pl-1 pr-4 text-[14px] ${
//             isDisabled ? "bg-white" : "bg-white"
//           } ${inputClassName} overflow-hidden overflow-ellipsis`}
//         />
//         {inputValue && !onDefaultInput && (
//           <button type="button" className="absolute right-2 focus:outline-none" onClick={handleClearSelection}>
//             <RxCross2 className="text-gray-400" />
//           </button>
//         )}
//       </div>

//       {isDropdownFocused && (
//         <ul
//           ref={dropdownContainerRef}
//           className={`absolute z-[502] max-h-[144px] overflow-auto text-[14px] text-customblack ${
//             dropdownPosition === "top" ? "bottom-full" : "top-full"
//           } ${dropdownClassName}`}
//         >
//           {filteredOptions
//             .filter((option) => option !== selectedOption)
//             .map((option, index) => (
//               <li
//                 key={index}
//                 className={`cursor-pointer overflow-hidden text-ellipsis whitespace-nowrap rounded-[4px] px-2 py-1 ${
//                   highlightedIndex === index ? "bg-gray-200" : ""
//                 }`}
//                 onClick={() => handleOptionClick(option)}
//               >
//                 {Array.isArray(optionKey1)
//                   ? optionKey1.map((key) => <span key={key}>{option[key]} </span>)
//                   : option[optionKey1]}
//               </li>
//             ))}
//         </ul>
//       )}
//     </div>
//   )
// }

// export default Dropdown
