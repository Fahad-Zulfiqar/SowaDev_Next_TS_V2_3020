"use client"
import { useState, useRef, useEffect, MouseEvent, ChangeEvent } from "react"
import { GoHome } from "react-icons/go"
import { PiExportLight } from "react-icons/pi"
import { FiFilter } from "react-icons/fi"
import { BiHide, BiSortAlt2 } from "react-icons/bi"
import { SlRefresh } from "react-icons/sl"
import { RxCross2 } from "react-icons/rx"
import { IoIosAdd, IoIosArrowDown, IoIosArrowUp, IoIosPulse, IoIosSearch } from "react-icons/io"
import { useDispatch, useSelector } from "react-redux"
import {
  clearVenderListFormData,
  closeModallForm,
  getSearchVal,
  gridFilter,
  openNModall,
  setEditHead,
  setHeadReduxT,
  setIsHitApi,
} from "../../redux/Purchase.slice"
import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown"
import useDebounce from "../../../../../../../customHook/useDebounce"
import DateTimePicker from "../../../../../../../components/misc/pureComponents/textinput/DatePicker"
import DatePicker from "../../../../../../../components/misc/pureComponents/textinput/newDatePicker/DatePicker"
import { FcCalendar } from "react-icons/fc"
import { RootState } from "../../../../../../../redux/store"
import { DropdownOption, FilterState, StatusOption, TabData } from "../../types/PurchaseSubGrid"


function TabsNav() {
  const [showNav, setShowNav] = useState<boolean>(true)
  const [currTab, setCurrTab] = useState<string>("main-tab")
  const [toggleSearch, setToggleSearch] = useState<boolean>(false)
  const [search, setSearch] = useState<string>("")
  const searchRef = useRef<HTMLInputElement>(null)
  const searchContainerRef = useRef<HTMLDivElement>(null)
  const [isOpen, setIsOpen] = useState<boolean>(false)
  const [isOpenF, setIsOpenF] = useState<boolean>(false)
  const [test, setTest] = useState<boolean>(false)
  const [testT, setTestT] = useState<boolean>(true)
  const [fHead, setFHead] = useState<TabData[]>([])
  const [filterState, setFilterState] = useState<FilterState | undefined>(undefined)
  const [poFInput, setPoFInput] = useState<string | undefined>(undefined)
  const [spFInput, setSpFInput] = useState<string | undefined>(undefined)
  const [skuListS, setSkuListS] = useState<DropdownOption[] | undefined>(undefined)
  const [skuFInput, setSkuFInput] = useState<string | undefined>(undefined)
  const [poListS, setPoListS] = useState<DropdownOption[] | undefined>(undefined)
  const [stListS, setStListS] = useState<StatusOption[] | undefined>(undefined)
  const [stFInput, setStFInput] = useState<string | undefined>(undefined)
  const [spListS, setSpListS] = useState<DropdownOption[] | undefined>(undefined)
  const [isDate, setIsDate] = useState<string>("")
  const [isDatePicker, setIsDatePicker] = useState<boolean>(false)
  const [isDate2, setIsDate2] = useState<string>("")
  const [isDatePicker2, setIsDatePicker2] = useState<boolean>(false)

  const [statusArr] = useState<StatusOption[]>([
    { option: "Completed" },
    { option: "Ready for Receiving" },
    { option: "Partially Received" },
    { option: "Initiated" },
    { option: "Issued to Vendor" },
  ])

  const [foc, setFoc] = useState<boolean>(false)
  const debounce = useDebounce(search, 1000)

  const purchaseHead = useSelector((state: RootState) => state.PurchaseSlices.PurchaseHead)
  const defHead = useSelector((state: RootState) => state.PurchaseSlices.defHead)
  const skuList = useSelector((state: RootState) => state.PurchaseSlices.skuList)
  const purchaseMainGrid = useSelector((state: RootState) => state.PurchaseSlices.purchaseMainGrid)
  const serchState = useSelector((state: RootState) => state.PurchaseSlices.serchState)
  const checkUpdatelist = useSelector((state: RootState) => state.PurchaseSlices.VenderList)

  const dropdownRef = useRef<any>(null)
  const dispatch = useDispatch()

  useEffect(() => {
    toggleSearch ? searchRef.current?.focus() : searchRef.current?.blur()
  }, [toggleSearch])

  function handleClickOutside(event: MouseEvent) {
    // console.log(searchContainerRef.current);
    if (searchContainerRef?.current && !searchContainerRef.current?.contains(event.target as Node)) {
      setToggleSearch(false) // Close the dropdown
      //   // console.log("I am called");
    }
  }

  useEffect(() => {
    if (toggleSearch) {
      document.addEventListener("click", handleClickOutside as any)
    } else {
      document.removeEventListener("click", handleClickOutside as any)
    }
    return () => {
      document.removeEventListener("click", handleClickOutside as any)
    }
  }, [toggleSearch])

  // function handleClearSearch() {
  //   setSearch("");
  //   searchRef.current.focus();
  // }

  function currTabHandler(tab: string) {
    setCurrTab(tab)
  }
  const setFilter = (e: ChangeEvent<HTMLInputElement>) => {
    const fil = purchaseHead.filter((data) => data.title.toLowerCase().includes(e.target.value.toLowerCase()))
    setFHead(fil)
    // console.log('check out filter', e.target.value, fil);
  }

  const setFilterSku = (e: ChangeEvent<HTMLInputElement>) => {
    setSkuFInput(e.target.value)
    const fil = skuList.filter((data) => data.PAR_CODE.toLowerCase().includes(e.target.value.toLowerCase()))
    setSkuListS(fil)
    // // console.log('check out filter', e.target.value, fil);
  }
  const setFilterPo = (e: ChangeEvent<HTMLInputElement>) => {
    setPoFInput(e.target.value)
    const fil = purchaseMainGrid.filter((data) => data.PO_NUMBER.toLowerCase().includes(e.target.value.toLowerCase()))
    setPoListS(fil)
    // console.log('check out filter', e.target.value, fil);
  }

  const setFilterSt = (e: ChangeEvent<HTMLInputElement>) => {
    setStFInput(e.target.value)
    const fil = statusArr.filter((data) => data.option.toLowerCase().includes(e.target.value.toLowerCase()))
    setStListS(fil)
    // // console.log('check out filter', e.target.value, fil);
  }

  const setFilterSp = (e: ChangeEvent<HTMLInputElement>) => {
    setSpFInput(e.target.value)
    const fil = checkUpdatelist.filter((data) => data.SUPPLIER.toLowerCase().includes(e.target.value.toLowerCase()))
    setSpListS(fil)
    // // console.log('check out filter', e.target.value, fil);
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

  const handleOnFocus = () => {}

  const handleOnBlur = () => {}
  useEffect(() => {
    if (skuList.length > 0) {
      // Check if arr is not empty
      const sortedArr = [...skuList] // Create a copy of arr
      sortedArr.sort((a, b) => {
        if (a.PAR_CODE === filterState?.sku) return -1 //
        if (b.PAR_CODE === filterState?.sku) return 1 //
        return 0 // Maintain order for other elements
      })
      setSkuListS(sortedArr) // Update the state with the sorted array
    }
  }, [skuList, filterState])

  useEffect(() => {
    if (purchaseMainGrid.length > 0) {
      // Check if arr is not empty
      const sortedArr = [...purchaseMainGrid] // Create a copy of arr
      sortedArr.sort((a, b) => {
        if (a.PO_NUMBER === filterState?.Po) return -1 //
        if (b.PO_NUMBER === filterState?.Po) return 1 //
        return 0 // Maintain order for other elements
      })
      setPoListS(sortedArr) // Update the state with the sorted array
    }
  }, [purchaseMainGrid, filterState])

  useEffect(() => {
    if (statusArr.length > 0) {
      // Check if arr is not empty
      const sortedArr = [...statusArr] // Create a copy of arr
      sortedArr.sort((a, b) => {
        if (a.option === filterState?.St) return -1 //
        if (b.option === filterState?.St) return 1 //
        return 0 // Maintain order for other elements
      })
      setStListS(sortedArr) // Update the state with the sorted array
    }
  }, [statusArr, filterState])

  useEffect(() => {
    if (checkUpdatelist.length > 0) {
      // Check if arr is not empty
      const sortedArr = [...checkUpdatelist] // Create a copy of arr
      sortedArr.sort((a, b) => {
        if (a.VEN_ID === filterState?.Sp) return -1 //
        if (b.VEN_ID === filterState?.Sp) return 1 //
        return 0 // Maintain order for other elements
      })
      setSpListS(sortedArr) // Update the state with the sorted array
    }
  }, [checkUpdatelist, filterState])

  // console.log('check filter value' , filterState);

  const setChange = (e: DropdownOption) => {
    const newState = { ...filterState, sku: e.PAR_CODE }
    setFilterState(newState)
  }

  const setChangeP = (e: DropdownOption) => {
    const newState = { ...filterState, Po: e.PO_NUMBER }
    setFilterState(newState)
  }

  const setChangeSt = (e: DropdownOption) => {
    // const newState = { ...filterState, St: e.option }
    const newState = { ...filterState, St: e.option || "" }
    setFilterState(newState)
  }

  const setChangeSp = (e: DropdownOption) => {
    const newState = { ...filterState, Sp: e.VEN_ID }
    setFilterState(newState)
    // setFilterState(newState)
    // setSkuFInput()
  }
  const filterStart = () => {
    if (filterState) {
      dispatch(gridFilter(filterState))
      setIsOpenF(false)

      // console.log('filter state hai bhai');
    } else {
      // console.log('filter state nhi  hai bhai');
    }
  }
  const newFunc = () => {
    dispatch(openNModall(null))
    dispatch(closeModallForm(null))
    dispatch(clearVenderListFormData(null))
  }

  const changeHandler = (e: ChangeEvent<HTMLInputElement>) => {
    dispatch(setIsHitApi(true))

    setSearch(e.target.value)
    if (e.target.value === "") {
      dispatch(setIsHitApi(false))
    }
  }
  function handleClearSearch() {
    // dispatch(setIsHitApi(true))

    setSearch("")
    searchRef.current?.focus()
  }
  useEffect(() => {
    // console.log('debouncing chulling' , search);
    dispatch(getSearchVal(search))
  }, [debounce])

  useEffect(() => {
    if (serchState == "") {
      setSearch("")
    }
  }, [serchState])

  useEffect(() => {
    const handleKeyDown = (event: Event) => {
      if (event instanceof KeyboardEvent && event.key === "N") {
        newFunc()
      }
    }

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [newFunc])

  const onDateAdd = () => {
    setIsDatePicker(!isDatePicker)
  }

  const onDateChange = (date: string) => {
    setIsDate(date)
    const newState = { ...filterState, Df: date }
    setFilterState(newState)
  }

  const onDateAdd2 = () => {
    setIsDatePicker2(!isDatePicker2)
  }

  const onDateChange2 = (date: string) => {
    setIsDate2(date)
    const newState = { ...filterState, Dt: date }
    setFilterState(newState)
  }

  return (
    <div className="mx-auto mb-2 mt-2 w-full text-[14px] font-normal text-customblack">
      <div className="flex items-center">
        <div
          onClick={newFunc}
          className="ml-2 mr-3 flex w-[130px] cursor-pointer justify-between rounded-md bg-[#0073ea] pl-3"
        >
          <div className="flex grow items-center border-r border-r-gray-500 py-2 align-middle text-[14px] text-white">
            <span>
              <IoIosAdd className="text-[20px] text-white" />
            </span>
            <span className="font-medium">New</span>
          </div>
          <div className="flex items-center px-2 text-white">
            <IoIosArrowDown className="text-[18px]" />
          </div>
        </div>

        {/* 2nd  */}
        <div className="flex gap-[30px] text-[14px]">
          <div className="flex gap-2">
            <div
              ref={searchContainerRef}
              className={` ${
                toggleSearch ? "!border-[#0073ea]" : "hover:bg-customHover"
              } relative cursor-pointer items-center gap-2 rounded-[4px] border border-transparent p-1 lg:flex`}
            >
              <div
                className={`${
                  toggleSearch
                    ? "relative flex w-[240px] items-center justify-between px-2 text-customblack after:absolute after:right-[0px] after:h-[16px] after:border-r-[1px] after:border-solid after:border-grayBlack after:content-['']"
                    : "absolute m-0 w-0 p-0"
                } transition-all duration-200`}
              >
                <input
                  type="text"
                  className={` ${
                    toggleSearch ? "h-full w-full text-[14px] text-customblack focus:outline-none" : "hidden"
                  } `}
                  onChange={changeHandler}
                  value={search}
                  ref={searchRef}
                  placeholder="Search this board"
                />

                <div
                  onClick={handleClearSearch}
                  className={`${
                    toggleSearch
                      ? `flex hover:border-gray-200 ${
                          search ? "" : "invisible"
                        } h-fit cursor-pointer items-center border border-transparent`
                      : "hidden"
                  } `}
                >
                  <RxCross2 className={`${toggleSearch ? "text-[18px] text-customIcon" : "hidden"}`} />
                </div>
              </div>
              <div
                onClick={() => setToggleSearch((pre) => !pre)}
                className="flex cursor-pointer items-center gap-2 text-[14px] text-customblack transition-all duration-1000"
              >
                <IoIosSearch className="text-[18px] text-customIcon" />
                {toggleSearch ? "" : "Search"}
              </div>
            </div>

            <div className="text-14px flex cursor-pointer items-center gap-2 rounded-[4px] border border-transparent p-1 text-customblack hover:bg-customHover">
              <BiSortAlt2 className="text-[18px] text-customIcon" />
              Sort
            </div>
            <div className="text-14px relative flex cursor-pointer items-center gap-2 rounded-[4px] border border-transparent p-1 text-customblack hover:bg-customHover">
              <div onClick={() => setIsOpenF(!isOpenF)} className="flex gap-2">
                <FiFilter className="text-[18px] text-customIcon" />
                Filter
              </div>

              {isOpenF && (
                <div className="absolute -left-[10px] top-8 z-50 mt-2 max-h-fit w-[1200px] overflow-auto rounded-lg border bg-gray-50 p-5 shadow-lg">
                  <div className="mb-8 flex items-center justify-between">
                    <p className="text-[16px] font-medium leading-[22px] text-[#323338]">Filter Orders</p>
                    <div className="flex justify-center">
                      <div className="flex w-fit items-center overflow-hidden rounded-full border border-[#d0d4e4] bg-white px-3">
                        <input className="w-[550px] px-3 py-4" placeholder="Search here" type="text" />
                        <IoIosSearch className="text-[30px]" />
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div onClick={() => setFilterState({})} className="flex gap-2">
                        <p className="mb-5 mt-5 text-[14px] text-gray-400">Reset</p>
                        <SlRefresh className="mb-5 ml-4 mt-5 text-[20px] text-customIcon" />
                      </div>
                      <button
                        onClick={filterStart}
                        className={`border border-[#d0d4e4] ${
                          filterState ? "text-customblack" : "text-[#d0d4e4]"
                        } h-fit rounded-md px-3 py-1`}
                      >
                        Apply Filter
                      </button>
                    </div>
                  </div>
                  {/* <p className="text-gray-400 text-[14px] mb-5 mt-5 ">Filter</p> */}

                  <div className="grid grid-cols-3 gap-4">
                    <div className="hover:bg-slate-10 mt-2 flex items-center justify-between border border-[#d0d4e4] px-3 text-customblack">
                      <Dropdown
                        options={skuList}
                        optionKey1="PAR_CODE"
                        optionKey2="PAR_ID"
                        onSelectedOptionChanged={setChange}
                        placeholder="select sku"
                        inputClassName="focus:outline-none w-[350px] hover:bg-transparent  py-2 bg-transparent
        hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                        dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md bg-transparent shadow-gray-400 "
                        customFocusKey=""
                        isDisabled={false}
                        onClearInputValue={false}
                        onHandleFocus={handleOnFocus}
                        onDefaultInput={filterState?.sku}
                        onHandleBlur={handleOnBlur}
                        ref={dropdownRef}
                      />
                      {/* <IoIosArrowDown/> */}
                    </div>

                    <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
                      <Dropdown
                        options={statusArr}
                        optionKey1="option"
                        optionKey2="option"
                        onSelectedOptionChanged={setChangeSt}
                        placeholder="select Status"
                        inputClassName="focus:outline-none w-[350px] hover:bg-transparent  py-2 
        hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                        dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
                        customFocusKey=""
                        isDisabled={false}
                        onClearInputValue={false}
                        onHandleFocus={handleOnFocus}
                        onDefaultInput={filterState?.St}
                        onHandleBlur={handleOnBlur}
                        ref={dropdownRef}
                      />
                    </div>

                    <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
                      <Dropdown
                        options={purchaseMainGrid}
                        optionKey1="PO_NUMBER"
                        optionKey2="PO_NUMBER"
                        onSelectedOptionChanged={setChangeP}
                        placeholder="select Order Number"
                        inputClassName="focus:outline-none w-[350px] hover:bg-transparent  py-2 
        hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                        dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
                        customFocusKey=""
                        isDisabled={false}
                        onClearInputValue={false}
                        onHandleFocus={handleOnFocus}
                        onDefaultInput={filterState?.P}
                        onHandleBlur={handleOnBlur}
                        ref={dropdownRef}
                      />
                    </div>

                    <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
                      <Dropdown
                        options={checkUpdatelist}
                        optionKey1="SUPPLIER"
                        optionKey2="VEN_ID"
                        onSelectedOptionChanged={setChangeSp}
                        placeholder="select Vendor"
                        inputClassName="focus:outline-none w-[350px] hover:bg-transparent  py-2 
        hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                        dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
                        customFocusKey=""
                        isDisabled={false}
                        onClearInputValue={false}
                        onHandleFocus={handleOnFocus}
                        onDefaultInput={filterState?.Sp}
                        onHandleBlur={handleOnBlur}
                        ref={dropdownRef}
                      />
                    </div>

                    <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
                      <Dropdown
                        options={checkUpdatelist}
                        optionKey1="SUPPLIER"
                        optionKey2="VEN_ID"
                        onSelectedOptionChanged={setChangeSp}
                        placeholder="select Warehouse"
                        inputClassName="focus:outline-none w-[350px] hover:bg-transparent  py-2 
        hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                        dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
                        customFocusKey=""
                        isDisabled={false}
                        onClearInputValue={false}
                        onHandleFocus={handleOnFocus}
                        onDefaultInput=""
                        onHandleBlur={handleOnBlur}
                        ref={dropdownRef}
                      />
                    </div>
                    <div className="flex justify-between gap-2">
                      <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
                        <Dropdown
                          options={checkUpdatelist}
                          optionKey1="SUPPLIER"
                          optionKey2="VEN_ID"
                          onSelectedOptionChanged={setChangeSp}
                          placeholder="select Created by"
                          inputClassName="focus:outline-none w-[150px] hover:bg-transparent  py-2 
        hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                          dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
                          customFocusKey=""
                          isDisabled={false}
                          onClearInputValue={false}
                          onHandleFocus={handleOnFocus}
                          onDefaultInput=""
                          onHandleBlur={handleOnBlur}
                          ref={dropdownRef}
                        />
                      </div>
                      <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
                        <Dropdown
                          options={checkUpdatelist}
                          optionKey1="SUPPLIER"
                          optionKey2="VEN_ID"
                          onSelectedOptionChanged={setChangeSp}
                          placeholder="select Updated by"
                          inputClassName="focus:outline-none w-[150px] hover:bg-transparent  py-2 
        hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                          dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
                          customFocusKey=""
                          isDisabled={false}
                          onClearInputValue={false}
                          onHandleFocus={handleOnFocus}
                          onDefaultInput=""
                          onHandleBlur={handleOnBlur}
                          ref={dropdownRef}
                        />
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
                      <Dropdown
                        options={checkUpdatelist}
                        optionKey1="SUPPLIER"
                        optionKey2="VEN_ID"
                        onSelectedOptionChanged={setChangeSp}
                        placeholder="select Receiving Number"
                        inputClassName="focus:outline-none w-[350px] hover:bg-transparent  py-2 
        hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                        dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
                        customFocusKey=""
                        isDisabled={false}
                        onClearInputValue={false}
                        onHandleFocus={handleOnFocus}
                        onDefaultInput=""
                        onHandleBlur={handleOnBlur}
                        ref={dropdownRef}
                      />
                    </div>

                    <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
                      <Dropdown
                        options={checkUpdatelist}
                        optionKey1="SUPPLIER"
                        optionKey2="VEN_ID"
                        onSelectedOptionChanged={setChangeSp}
                        placeholder="select Stock Number"
                        inputClassName="focus:outline-none w-[350px] hover:bg-transparent  py-2 
        hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                        dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
                        customFocusKey=""
                        isDisabled={false}
                        onClearInputValue={false}
                        onHandleFocus={handleOnFocus}
                        onDefaultInput=""
                        onHandleBlur={handleOnBlur}
                        ref={dropdownRef}
                      />
                    </div>

                    <div className="flex justify-between gap-2">
                      <div className="mt-2 flex items-center justify-between border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
                        {/* <Dropdown
                          options={checkUpdatelist}
                          optionKey1="SUPPLIER"
                          optionKey2="VEN_ID"
                          onSelectedOptionChanged={setChangeSp}
                          placeholder=" Order date from"
                          inputClassName="focus:outline-none w-[150px] hover:bg-transparent  py-2 
        hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                          dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
                          customFocusKey=""
                          isDisabled={false}
                          onClearInputValue={false}
                          onHandleFocus={handleOnFocus}
                          onDefaultInput=""
                          onHandleBlur={handleOnBlur}
                          forwardedRef={dropdownRef}
                        /> */}
                        <div
                          id="date"
                          className="block w-[150px] rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900"
                          onClick={onDateAdd}
                        >
                          <div className="flex w-full items-center justify-between">
                            <span>{isDate ? isDate : "MM/DD/YYYY"}</span>
                            <FcCalendar />
                          </div>
                        </div>
                        {isDatePicker && (
                          <div className="absolute">
                            <DatePicker
                              onDateChange={onDateChange}
                              setIsDatePicker={setIsDatePicker}
                              setPastYears={0}
                            />
                          </div>
                        )}
                      </div>
                      <div className="mt-2 flex items-center justify-between overflow-hidden border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
                        {/* <Dropdown
                          options={checkUpdatelist}
                          optionKey1="SUPPLIER"
                          optionKey2="VEN_ID"
                          onSelectedOptionChanged={setChangeSp}
                          placeholder=" Order date to"
                          inputClassName="focus:outline-none w-[150px] hover:bg-transparent  py-2 
        hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                          dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
                          customFocusKey=""
                          isDisabled={false}
                          onClearInputValue={false}
                          onHandleFocus={handleOnFocus}
                          onDefaultInput=""
                          onHandleBlur={handleOnBlur}
                          forwardedRef={dropdownRef}
                        /> */}

                        <div
                          id="date"
                          className="mt-2 border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100"
                          onClick={onDateAdd2}
                        >
                          <div className="flex w-full items-center justify-between">
                            <span>{isDate2 ? isDate2 : "MM/DD/YYYY"}</span>
                            <FcCalendar />
                          </div>
                        </div>
                        {isDatePicker2 && (
                          <div className="absolute">
                            <DatePicker
                              onDateChange={onDateChange2}
                              setIsDatePicker={setIsDatePicker2}
                              setPastYears={0}
                            />
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex justify-between gap-2">
                      <div className="mt-2 flex items-center justify-between overflow-hidden border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
                        <Dropdown
                          options={checkUpdatelist}
                          optionKey1="SUPPLIER"
                          optionKey2="VEN_ID"
                          onSelectedOptionChanged={setChangeSp}
                          placeholder=" Product lines from"
                          inputClassName="focus:outline-none w-[150px] hover:bg-transparent  py-2 
        hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                          dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
                          customFocusKey=""
                          isDisabled={false}
                          onClearInputValue={false}
                          onHandleFocus={handleOnFocus}
                          onDefaultInput=""
                          onHandleBlur={handleOnBlur}
                          ref={dropdownRef}
                        />
                      </div>
                      <div className="mt-2 flex items-center justify-between overflow-hidden border border-[#d0d4e4] px-3 text-customblack hover:bg-slate-100">
                        <Dropdown
                          options={checkUpdatelist}
                          optionKey1="SUPPLIER"
                          optionKey2="VEN_ID"
                          onSelectedOptionChanged={setChangeSp}
                          placeholder=" Product lines to"
                          inputClassName="focus:outline-none w-[150px] hover:bg-transparent  py-2 
        hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                          dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 "
                          customFocusKey=""
                          isDisabled={false}
                          onClearInputValue={false}
                          onHandleFocus={handleOnFocus}
                          onDefaultInput=""
                          onHandleBlur={handleOnBlur}
                          ref={dropdownRef}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* {isOpenF && (
                <div className=" absolute -left-[10px] top-8  max-h-[400px] overflow-auto mt-2 w-[800px] bg-white border  rounded-lg shadow-lg z-50 p-5  ">
              <div className="flex justify-between items-center ">
                <div className="flex">
                <p className=" font-medium leading-[22px] text-[#323338] text-[16px] mr-3 ">Quick filter</p>
                <p  className=" font-light leading-[22px] text-gray-400 text-[14px] ">Showning of all 24 Orders</p>
                </div>
                <button onClick={filterStart} className={` border border-[#d0d4e4]  ${filterState ? "text-customblack" : "text-[#d0d4e4]"} py-1 px-3 rounded-md `} >Apply Filter</button>
              </div>
              <div onClick={()=>setFilterState({})} className="flex">
              <p className="text-gray-400 text-[14px] mb-5 mt-5  ">Filter</p>
              <SlRefresh  className="text-[14px] text-customIcon ml-4 mb-5 mt-5"/>
              </div>
<div className="flex">
<div>
  <p className="text-[#677968] text-[14px]">Sku</p>
  <input onChange={setFilterSku} className="outline-none my-3 " value={skuFInput} placeholder="Search Sku" type="text"  />
  <div className="max-h-[300px] h-[200px] overflow-auto ">
  {
    skuListS.map((dataS)=>{
      return(
        <div onClick={()=>setChange(dataS.PAR_CODE , 'sku')} className={`py-2 px-3 my-1  hover:bg-[#eeeeee] ${filterState?.sku ==  dataS.PAR_CODE ? "bg-[#eeeeee]" : "bg-[#F5F6F8]" } text-[14px] text-customblack`}>{dataS.PAR_CODE}</div>
      )
    })
  }
  </div>
  
</div>
<div className=" pl-5 ">
  <p className="text-[#677968] text-[14px]">Po Number</p>
  <input onChange={setFilterPo} className="outline-none my-3 " value={poFInput} placeholder="Search Po number" type="text"  />
  <div className="max-h-[300px] h-[200px] overflow-auto ">
  {
    poListS.map((dataP)=>{
      return(
        <div onClick={()=>setChange(dataP.PO_NUMBER , 'Po')} className={`py-2 px-3 my-1 ${filterState?.Po ==  dataP.PO_NUMBER ? "bg-[#eeeeee]" : "bg-[#F5F6F8]" } hover:bg-[#eeeeee] text-[14px] text-customblack`}>{dataP.PO_NUMBER}</div>
      )
    })
  }
  </div>

  
  
</div>

<div className=" pl-5 ">
  <p className="text-[#677968] text-[14px]">Status</p>
  <input onChange={setFilterSt}   className="outline-none my-3 " placeholder="Search Status" type="text" value={stFInput}  />
  <div className="max-h-[300px] h-[200px] overflow-auto ">
  {
    stListS.map((dataP)=>{
      return(
        <div onClick={()=>setChange(dataP.option , 'St')} className={`py-2 px-3 my-1 ${filterState?.St ==  dataP.option ? "bg-[#eeeeee]" : "bg-[#F5F6F8]" } hover:bg-[#eeeeee] text-[14px] line-clamp-1 text-customblack`}>{dataP.option}</div>
      )
    })
  }
  </div>

  
  
</div>


<div className=" pl-5 ">
  <p className="text-[#677968] text-[14px]">Suplier</p>
  <input onChange={setFilterSp} className="outline-none my-3 " value={spFInput} placeholder="Search Status" type="text"  />
  <div className="max-h-[300px] h-[200px] overflow-auto ">
  {
    spListS.map((dataP)=>{
      return(
        <div onClick={()=>setChange(dataP.VEN_ID , 'Sp')} className={`py-2 px-3 my-1  ${filterState?.Sp ==  dataP.VEN_ID ? "bg-[#eeeeee]" : "bg-[#F5F6F8]" } hover:bg-[#eeeeee] text-[14px] line-clamp-1 text-customblack`}>{dataP.SUPPLIER}</div>
      )
    })
  }
  </div>

  
  
</div>
</div>
                
                </div>
              )} */}
            </div>

            <div className="text-14px relative flex cursor-pointer items-center rounded-[4px] border border-transparent p-1 text-customblack hover:bg-customHover">
              <div onClick={() => setIsOpen(!isOpen)} className="flex gap-2">
                <BiHide className="text-[18px] text-customIcon" />
                Hide
              </div>

              {isOpen && (
                <div className="absolute -left-[10px] top-8 z-50 mt-2 max-h-[400px] w-[360px] overflow-auto rounded-lg border bg-gray-50 p-5 shadow-lg">
                  <div className="flex items-center justify-between">
                    <p className="text-[16px] font-medium leading-[22px] text-[#323338]">Display columns</p>
                    <button className="rounded-md border border-[#d0d4e4] px-3 py-1 text-[#d0d4e4]">
                      Save to this view
                    </button>
                  </div>
                  <div
                    className={`flex w-full border ${
                      foc == true ? "border-[#007f9b]" : "border-[#323338]"
                    } mt-5 items-center rounded-md px-3 py-2 text-[#323338]`}
                  >
                    <input
                      onChange={setFilter}
                      onFocus={() => setFoc(true)}
                      onBlur={() => setFoc(false)}
                      placeholder="Find columns text-[14px] to show/hide"
                      className="grow outline-none"
                      type="text"
                    />
                    <IoIosSearch />
                  </div>
                  <div className="mt-5">
                    <p className="mb-5 text-[14px] text-gray-400">Item columns</p>
                    {fHead?.map((data, i) => {
                      return (
                        <div className="my-2 flex justify-between">
                          <div className="flex">
                            <input
                              onClick={() => EditHead(i)}
                              className="cursor-pointer accent-[#007f9b]"
                              checked={data.hidden == true ? true : false}
                              type="checkbox"
                            />
                            <p className="ml-3 text-[14px] text-customblack">{data.title}</p>
                          </div>
                          <span
                            //  onClick={()=>dispatch(setHeadReduxT({index : i , cat : false}))}
                            onClick={() => setTitleR(i, data.title)}
                            className={` ${
                              data.def == true ? "block" : "hidden"
                            } rounded-sm px-2 py-[2px] text-[12px] text-gray-400 hover:bg-customHover`}
                          >
                            default
                          </span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center">
              <div className="flex h-fit cursor-pointer items-center rounded-[4px] border border-transparent p-1 hover:bg-customHover">
                <IoIosArrowDown className="text-[18px] text-customIcon" />
              </div>
            </div>
            <div className="flex items-center">
              <div className="flex h-fit cursor-pointer items-center rounded-[4px] border border-transparent p-1 hover:bg-customHover">
                <IoIosArrowUp className="text-[18px] text-customIcon" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2"></div>
        </div>
      </div>
    </div>
  )
}

export default TabsNav
