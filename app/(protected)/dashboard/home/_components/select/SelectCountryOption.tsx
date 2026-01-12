import React from "react"

interface SelectCountryOptionProps {
  country: string
  flag: string
  setSelectedCountry: (option: { country: string; flag: string }) => void
}

const SelectCountryOption: React.FC<SelectCountryOptionProps> = (props) => {
  function setSelectedCountry() {
    props.setSelectedCountry({ country: props.country, flag: props.flag })
  }
  return (
    <li
      className="flex items-center border p-[5px] hover:rounded-none hover:p-[6px] md:h-[25px] md:gap-[2px] lg:h-[30px] lg:gap-[4px] xl:h-[35px] xl:gap-[6px] 2xl:h-[40px] 2xl:gap-2"
      onClick={setSelectedCountry}
    >
      <img
        src={props.flag}
        className="h-[96%] w-[30px] object-cover md:w-[20px] lg:w-[24px] xl:w-[26px]"
        alt={props.country}
      />
      <span className="block capitalize md:text-[10px] lg:text-[12px] xl:text-[14px] 2xl:text-[16px]">
        {props.country}
      </span>
    </li>
  )
}

export default SelectCountryOption
