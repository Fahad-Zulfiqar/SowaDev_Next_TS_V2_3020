import React from "react"
import logo from "../../../assets/logo1.png"
import { ControlPointOutlined, MoreHoriz, NotificationsNone } from "@mui/icons-material"
import SelectCountry from "./SelectCountry"
const Header:React.FC = () => {
  return (
    <header className="flex h-[3.07692vw] w-full select-none items-center justify-between px-[2.051vw] pt-[0.77vw] text-[1.026vw]">
      <div className="logo z-1 flex items-center gap-[0.5128vw]">
        <img src={logo.src} alt="" className="w-[2.05128vw]" />
        <h2 className="flex gap-[0.5128vw]">
          <span className="text-[1.026vw]">
            <span className="font-bold">EUT</span>
            <span className="text-green-400">SOL</span>
          </span>
          <span className="text-[1.026vw] text-gray-400">Distribution Management</span>
        </h2>
      </div>
      <div className="flex items-center gap-[1.025vw]">
        <div className="icons flex gap-[0.5128vw]">
          <MoreHoriz className="icon" />
          <ControlPointOutlined className="icon" />
          <div>
            <NotificationsNone className="icon" />
            <div className="absolute right-[19.5vw] top-[1.2vw] flex h-[0.7vw] w-[0.7vw] items-center justify-center rounded-full bg-red-600 text-[0.5vw] text-white">
              2
            </div>
          </div>
        </div>
        <div className="country h-[1.5vw]">
          <SelectCountry />
        </div>
        <div className="logo">
          <div className="flex h-[2.05128vw] w-[2.05128vw] items-center justify-center rounded-full bg-gray-400 text-[1.282vw] font-bold text-red-800">
            T
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
