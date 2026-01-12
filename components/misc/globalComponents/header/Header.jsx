"use client"
import React, { useEffect, useRef, useState } from "react"

import { TbGridDots } from "react-icons/tb"
import { GoBell } from "react-icons/go"

import TopCards from "./TopCards"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { HeaderTooltip } from "./HeaderTooltip"
import { IoExtensionPuzzleOutline } from "react-icons/io5"
import { GoInbox } from "react-icons/go"
import { IoIosSearch } from "react-icons/io"
import { RiQuestionMark } from "react-icons/ri"
import { FaChartBar, FaSearch, FaUserCircle } from "react-icons/fa"
import { TbUserPlus } from "react-icons/tb"
import { setlogout } from "../../../../app/(auth)/login/_components/redux/AuthSlice"
import { useDispatch } from "react-redux"
import { redirect, useSearchParams } from "next/navigation"
// import { useRouter } from "next/router";
import { clearUser } from "../../../../redux/user/userSlice"
import PowerbiModal from "./PowerBi"
import ProductInquiry from "./ProductInquiry"
import NotificationDropdown from "../../../notification/NotificationDropdown"
// import CustomModal from "../../pureComponents/custommodal/CustomModal"

// import { BsFillArrowLeftSquareFill } from "react-icons/bs";
const Header = () => {
  const [showCard, setShowCard] = useState(false)
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isProductInquiryOpen, setIsProductInquiryOpen] = useState(false)
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const dropdownRef = useRef(null)
  const showCardRef = useRef(null)

  const dispatch = useDispatch()

  const handleAvatarClick = () => {
    setIsDropdownOpen((prev) => !prev)
  }

  const handleLogout = () => {
    dispatch(clearUser())
    window.location.href = "/login"
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false)
      }
      if (showCardRef.current && !showCardRef.current.contains(event.target)) {
        setShowCard(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [dropdownRef, showCardRef])

  const route = usePathname()
  const showHeader = route == "/login" ? false : true

  const handleClick = () => {
    setIsModalOpen(true)
  }

  const handleClose = () => {
    setIsModalOpen(false)
  }

  const handleClickProductInquiry = () => {
    setIsProductInquiryOpen(true)
  }

  const handleCloseProductInquiry = () => {
    setIsProductInquiryOpen(false)
  }

  return (
    <>
    <div
      className={`${
        showHeader ? "flex" : "hidden"
      } md:[7vh] sm:[7vh] fixed top-0 z-40 mb-1 h-[7vh] w-full bg-[#E1EFF2] px-3 lg:h-[7vh]`}
    >
      <div className="m-auto flex w-[97%] items-center justify-between">
        <div className="relative" ref={showCardRef} onClick={() => setShowCard((prev) => !prev)}>
          <div className="cursor-pointer rounded-sm p-2 hover:bg-slate-100">
            <TbGridDots className="text-xl font-bold" />
          </div>
          {showCard && (
            <div ref={showCardRef}>
              <TopCards />
            </div>
          )}
        </div>

        <div className="flex items-center sm:justify-end sm:gap-1 md:justify-end md:gap-2 lg:gap-2">
          {/* logos */}
          <div className="flex items-center justify-between">
          <HeaderTooltip content={"Product Inquiry"} position={"bottom"}>
              <div
                className="relative cursor-pointer rounded-sm p-2 text-lg transition-all duration-150 hover:bg-[#DBDEEB]"
                onClick={handleClickProductInquiry}
              >
                <FaSearch color={"#323338"} className="customblack" />
                <span className="absolute bottom-4 left-[1.2rem]"></span>
              </div>
            </HeaderTooltip>
            <HeaderTooltip content={"PowerBI"} position={"bottom"}>
              <div
                className="relative cursor-pointer rounded-sm p-2 text-lg transition-all duration-150 hover:bg-[#DBDEEB]"
                onClick={handleClick}
              >
                <FaChartBar color={"#323338"} className="customblack" />
                <span className="absolute bottom-4 left-[1.2rem]"></span>
              </div>
            </HeaderTooltip>
            <HeaderTooltip content={"notification"} position={"bottom"}>
              <div className="relative cursor-pointer rounded-sm p-2 text-lg transition-all duration-150 hover:bg-[#DBDEEB]" onClick={()=> setIsNotificationOpen(!isNotificationOpen)}>
                <GoBell color={"#323338"} className="customblack font-bold" />
                <span className="absolute bottom-4 left-[1.2rem]">
                  <div className="top-2 inline-flex items-center rounded-full bg-red-500 px-1.5 py-0.5 text-xs font-semibold leading-4 text-white">
                    6
                  </div>
                </span>
              </div>
            </HeaderTooltip>
            <HeaderTooltip position={"bottom"} content={"Update Feed"}>
              <div className="relative cursor-pointer rounded-sm p-2 text-lg transition-all duration-150 hover:bg-[#DBDEEB]">
                <GoInbox color={"#323338"} size={20} />
                <span className="absolute bottom-4 left-[1.2rem]">
                  <div className="top-2 inline-flex items-center rounded-full bg-white px-1.5 py-0.5 text-xs font-semibold leading-4 text-black">
                    6
                  </div>
                </span>
              </div>
            </HeaderTooltip>
            <HeaderTooltip position={"bottom"} content={"Invite Member"}>
              <div className="md:2 cursor-pointer rounded-sm text-lg transition-all duration-150 hover:bg-[#DBDEEB] lg:p-2">
                <TbUserPlus size={20} color={"#323338"} />
              </div>
            </HeaderTooltip>
            <HeaderTooltip content={"Eut marketplace"} position={"bottom"}>
              <div className="m:2 customblack cursor-pointer rounded-sm text-lg transition-all duration-150 hover:bg-[#DBDEEB] lg:p-2">
                <IoExtensionPuzzleOutline color={"#323338"} size={20} />
              </div>
            </HeaderTooltip>
            <div className="m-1 h-[35px] w-[1.3px] bg-[#DBDEEB]" />
            <HeaderTooltip content={"Help"} position={"bottom"}>
              <div className="m:2 cursor-pointer rounded-md text-lg transition-all duration-150 hover:bg-[#DBDEEB] lg:p-2">
                <IoIosSearch color={"#323338"} size={20} />
              </div>
            </HeaderTooltip>
            <HeaderTooltip content={"Search everything"} position={"bottom"}>
              <div className="m:2 cursor-pointer rounded-md text-lg transition-all duration-150 hover:bg-[#DBDEEB] lg:p-2">
                <RiQuestionMark color={"#323338"} />
              </div>
            </HeaderTooltip>
          </div>
          {/* profile */}
          <div>
            <div
              className="flex cursor-pointer items-center justify-center overflow-hidden rounded-full bg-gray-100 dark:bg-gray-600"
              onClick={handleAvatarClick}
            >
              <FaUserCircle color={"#323338"} size={31} className="object-fit" />
            </div>
            {isDropdownOpen && (
              <div
                ref={dropdownRef}
                className="absolute right-0 z-10 mt-2 w-48 rounded-lg border bg-white shadow-lg dark:bg-gray-700"
              >
                <button
                  onClick={handleLogout}
                  className="block w-full px-4 py-2 text-left text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-600"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
        {isModalOpen && <PowerbiModal isOpen={isModalOpen} onClose={handleClose} />}
        {isProductInquiryOpen && <ProductInquiry isOpen={isProductInquiryOpen} onClose={handleCloseProductInquiry} />}
      </div>
    </div>
        {isNotificationOpen && <NotificationDropdown isNotificationOpen= {isNotificationOpen}   setIsNotificationOpen={setIsNotificationOpen} />}
    </>
  )
}

export default Header
