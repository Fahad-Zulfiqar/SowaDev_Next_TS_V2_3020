"use client"
import { useState, useRef, useEffect, MouseEvent, RefObject } from "react"
import { GoHome } from "react-icons/go"
import { PiExportLight } from "react-icons/pi"

import { SlRefresh } from "react-icons/sl"
import { RxCross2 } from "react-icons/rx"
import { IoIosArrowDown, IoIosArrowUp, IoIosSearch } from "react-icons/io"
import { useDispatch, useSelector } from "react-redux"
import { setEditHead, setHeadReduxT, setRefresh } from "../../redux/Purchase.slice"
import CsvDownloader from "react-csv-downloader"
import { RootState } from "../../../../../../../redux/store"

interface TabData {
  title: string
}

function TabsNav() {
  const [showNav, setShowNav] = useState<boolean>(true)
  const [currTab, setCurrTab] = useState<string>("main-tab")
  const [toggleSearch, setToggleSearch] = useState<boolean>(false)
  const [search, setSearch] = useState<string>("")
  const searchRef = useRef<HTMLInputElement>(null)
  const searchContainerRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [test, setTest] = useState<boolean>(false)
  const [testT, setTestT] = useState<boolean>(true)
  const [fHead, setFHead] = useState<TabData[]>([])
  const [foc, setFoc] = useState<boolean>(false)
  const purchaseHead = useSelector((state: RootState) => state.PurchaseSlices.PurchaseHead)
  const defHead = useSelector((state: RootState) => state.PurchaseSlices.defHead)
  const CsvData = useSelector((state: RootState) => state.PurchaseSlices.CsvData)

  const dispatch = useDispatch()

  function handleClickOutside(event: MouseEvent) {
    // console.log(searchContainerRef.current);
    if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
      setToggleSearch(false) // Close the dropdown
      //   // console.log("I am called");
    }
  }
  const datas = [
    {
      cell1: "row 1 - cell 1",
      cell2: "row 1 - cell 2",
    },
    {
      cell1: "row 2 - cell 1",
      cell2: "row 2 - cell 2",
    },
  ]

  useEffect(() => {
    const handleDocumentClick = (event: globalThis.MouseEvent) => {
      handleClickOutside(event as unknown as MouseEvent)
    }

    if (toggleSearch) {
      document.addEventListener("click", handleDocumentClick)
    } else {
      document.removeEventListener("click", handleDocumentClick)
    }
    return () => {
      document.removeEventListener("click", handleDocumentClick)
    }
  }, [toggleSearch])

  function handleClearSearch() {
    setSearch("")
    searchRef.current?.focus()
  }

  function currTabHandler(tab: string) {
    setCurrTab(tab)
  }
  const setFilter = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fil = purchaseHead.filter((data) => data.title.toLowerCase().includes(e.target.value.toLowerCase()))
    setFHead(fil)
    // console.log('check out filter', e.target.value, fil);
  }

  useEffect(() => {
    setFHead(purchaseHead)
  }, [purchaseHead])

  const EditHead = (i: number) => {
    dispatch(setEditHead(i))
  }

  const setTitleR = (index: number, titleP: string) => {
    const check = purchaseHead.findIndex((data) => data.title == titleP)
    dispatch(setHeadReduxT({ index: check, cat: false, hData: "" }))
    // console.log('check index in tabs' , check);
  }
  return (
    <div className="mx-auto w-full border-b-[1px] border-gray-300 text-[14px] font-normal text-customblack">
      <div className="flex items-center justify-between">
        <div className="flex gap-1">
          <div className={`${currTab == "main-tab" ? "border-b-[2px] border-b-[#0073ea]" : ""} mt-[2px] pb-[3px]`}>
            <button
              className={`line-[24px] relative flex h-[32px] w-[100px] items-center gap-2 rounded-[4px] p-[8px] text-[14px] text-customblack after:absolute after:right-[0px] after:h-[16px] after:border-r-[1px] after:border-solid after:border-[#d0d4e4] after:content-[''] hover:bg-customHover`}
              onClick={() => currTabHandler("main-tab")}
            >
              <GoHome className="text-[18px] text-customIcon" />
              Main Tab
            </button>
          </div>
          <div className={`${currTab == "table" ? "border-b-[2px] border-b-[#0073ea]" : ""} mt-[2px] pb-[3px]`}>
            <button
              className={`line-[24px] relative flex h-[32px] items-center gap-2 rounded-[4px] p-[8px] text-[14px] text-customblack after:absolute after:right-[0px] after:h-[16px] after:border-r-[1px] after:border-solid after:border-[#d0d4e4] after:content-[''] hover:bg-customHover`}
              onClick={() => currTabHandler("table")}
            >
              Table
            </button>
          </div>
        </div>
        {/* 2nd  */}
        <div className="flex gap-[30px] text-[14px]">
          <div className="flex gap-2">
            <div className="flex items-center">
              <div
                onClick={() => dispatch(setRefresh(true))}
                className="flex h-fit cursor-pointer items-center rounded-[4px] border border-transparent p-1 hover:bg-customHover"
              >
                <SlRefresh className="text-[18px] text-customIcon" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex h-[30px] w-[180px] items-center justify-center">
              <div
                className={`flex h-full w-full cursor-pointer items-center gap-2 rounded-[4px] px-2 hover:bg-customHover`}
              >
                <PiExportLight className="text-[20px] text-customIcon" />
                <p className="">Export</p>
                <div className="flex">
                  <div className="relative">
                    <div className="hexagon absolute h-full w-full"></div>
                    <CsvDownloader
                      filename="Purchase order list"
                      // extension=".csv"
                      extension=".xls"
                      separator=";"
                      wrapColumnChar="'"
                      // columns={columns}
                      datas={CsvData}
                    >
                      <img className="w-[30px] p-[6px]" src="/icons/xls.png" />
                    </CsvDownloader>
                  </div>

                  <div className="relative">
                    <div className="hexagon absolute h-full w-full"></div>
                    <CsvDownloader
                      filename="Purchase order list"
                      extension=".csv"
                      // extension=".xls"
                      separator=";"
                      wrapColumnChar="'"
                      // columns={columns}
                      datas={CsvData}
                    >
                      <img className="w-[30px] p-[6px]" src="/icons/csv.png" />
                    </CsvDownloader>
                  </div>

                  <div className="relative flex items-start justify-center">
                    <div className="hexagon absolute h-full w-full"></div>
                    <img className="w-[30px] object-contain p-[6px]" src="/icons/pdf.png" />
                  </div>
                </div>
              </div>
            </div>

            <div
              className="cursor-pointer rounded-full border border-grayBlack p-1 text-customblack"
              onClick={() => setShowNav(!showNav)}
            >
              <IoIosArrowDown className={`${showNav ? "rotate-180" : ""}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TabsNav
