"use client"
import React, { useState, useEffect, useRef } from "react"
import { MdKeyboardArrowDown as KeyboardArrowDown, MdKeyboardArrowUp as KeyboardArrowUp } from "react-icons/md"
import SelectCountryOption from "./SelectCountryOption"

interface CountryOption {
  country: string
  flag: string
}

const selectCountryOptionsData: CountryOption[] = [
  { country: "Canada", flag: "/media/dashboard/canadaFlag.png" },
  { country: "Pakistan", flag: "/media/dashboard/pakFlag.png" },
  { country: "Russia", flag: "/media/dashboard/russiaFlag.png" },
]

const SelectCountry: React.FC = () => {
  // const selectedCountry = useSelector((state) => state.selectedCountry);
  const [selectCountryToggle, setSelectCountryToggle] = useState<boolean>(false)
  const [selectedCountry, setSelectedCountry] = useState<CountryOption>(selectCountryOptionsData[0])
  const [selectCountryInput, setSelectCountryInput] = useState<string>(selectCountryOptionsData[0].country)
  const [selectCountryFilteredOptions, setSelectCountryFilteredOptions] = useState<CountryOption[]>([
    ...selectCountryOptionsData,
  ])
  const inputRef = useRef<HTMLInputElement>(null)
  const selectCountryRef = useRef<HTMLDivElement>(null)

  const selectCountryToggleHandler = () => {
    console.log("i am called")
    setSelectCountryToggle((pre) => !pre)
  }

  useEffect(() => {
    setSelectCountryInput(selectedCountry.country)
  }, [selectedCountry])

  useEffect(() => {
    if (selectCountryInput) {
      const filteredOptions = selectCountryOptionsData.filter((option) => {
        return option.country.toLocaleLowerCase().trim().includes(selectCountryInput.toLowerCase().trim())
      })
      setSelectCountryFilteredOptions(filteredOptions)
    } else {
      setSelectCountryFilteredOptions(selectCountryOptionsData)
    }
  }, [selectCountryInput])

  const handleClickOutside = (event: MouseEvent) => {
    if (selectCountryRef.current && !selectCountryRef.current.contains(event.target as Node)) {
      console.log("i am also called handle click outside")
      setSelectCountryToggle(false) // Close the dropdown
    }
  }
  useEffect(() => {
    if (selectCountryToggle) {
      inputRef.current?.focus()
      document.addEventListener("click", handleClickOutside)
    } else {
      inputRef.current?.blur()
      console.log("I am  called in else block of code")
      document.removeEventListener("click", handleClickOutside)
    }
    return () => {
      document.removeEventListener("click", handleClickOutside)
    }
  }, [selectCountryToggle])

  return (
    <div
      ref={selectCountryRef}
      className="relative w-[13vw] cursor-pointer md:h-[25px] lg:h-[30px] xl:h-[35px] 2xl:h-[40px]"
      onClick={selectCountryToggleHandler}
    >
      <div
        style={{ border: selectCountryToggle ? "1.8px solid black" : "1.8px solid white" }}
        className="mb-[8px] flex h-full w-full items-center rounded-[4px]"
      >
        <div className="selectCountryOption flex h-full w-full items-center gap-2 p-[5px]">
          <img
            src={selectedCountry ? selectedCountry.flag : ""}
            className="h-[96%] object-cover md:w-[20px] lg:w-[24px] xl:w-[26px] 2xl:w-[30px]"
            alt="canada flag"
          />
          <span className="block capitalize md:text-[10px] lg:text-[12px] xl:text-[14px] 2xl:text-[16px]">
            <input
              type="text"
              value={selectCountryInput}
              ref={inputRef}
              className="h-full w-[70%] focus:outline-none"
              onChange={(e) => setSelectCountryInput(e.target.value)}
            />
            {/* {selectedCountry ? selectedCountry.country : ""} */}
          </span>
        </div>
        <div className="">
          {selectCountryToggle ? (
            <KeyboardArrowUp className="!text-[1.7vw]" />
          ) : (
            <KeyboardArrowDown className="!text-[1.7vw]" />
          )}
        </div>
      </div>
      {selectCountryToggle && (
        <ul className="z-400 absolute w-full bg-sky-700 pb-0 shadow-md">
          {selectCountryFilteredOptions.map((option) => {
            return (
              <SelectCountryOption
                country={option.country}
                flag={option.flag}
                setSelectedCountry={setSelectedCountry}
              />
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default SelectCountry
