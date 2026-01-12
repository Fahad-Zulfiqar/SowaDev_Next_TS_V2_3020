"use client";
import { useState, useRef, useEffect } from "react";
import { GoHome } from "react-icons/go";
import { PiExportLight } from "react-icons/pi";
import { FiFilter } from "react-icons/fi";
import { BiHide, BiSortAlt2 } from "react-icons/bi";
import { SlRefresh } from "react-icons/sl";
import { RxCross2 } from "react-icons/rx";
import { IoIosAdd, IoIosArrowDown, IoIosArrowUp, IoIosPulse, IoIosSearch } from "react-icons/io";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from '../../../../../../../redux/store';
import Dropdown from "../../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import useDebounce from "../../../../../../../customHook/useDebounce";
import DateTimePicker from "../../../../../../../components/misc/pureComponents/textinput/DatePicker";
import { FilterState } from "../../../../../../../types/stock/StockState";

type OptionType = {
  PAR_CODE?: string;
  PAR_ID?: string;
  option?: string;
  PO_NUMBER?: string;
  VEN_ID?: any;
  SUPPLIER?: string;
  // Add other possible properties here
};

function FiltrationMGrid() {
  const [showNav, setShowNav] = useState(true);
  const [currTab, setCurrTab] = useState("main-tab");
  const [toggleSearch, setToggleSearch] = useState(false);
  const [search, setSearch] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const searchContainerRef = useRef<HTMLInputElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenF, setIsOpenF] = useState(false);
  const [test, setTest] = useState(false)
  const [testT, setTestT] = useState(true)
  const [fHead, setFHead] = useState<any[]>([])
  const [filterState, setFilterState] = useState<FilterState>()
  const [poFInput, setPoFInput] = useState()
  const [spFInput, setSpFInput] = useState()
  const [skuListS, setSkuListS] = useState<any[]>()
  const [skuFInput, setSkuFInput] = useState()
  const [poListS, setPoListS] = useState<string[]>()
  const [stListS, setStListS] = useState<{ option: string }[] | undefined>()
  const [stFInput, setStFInput] = useState()
  const [spListS, setSpListS] = useState<string[]>()
  const [statusArr, setStatusArr] = useState([{ option: 'Completed' }, { option: 'Ready for Receiving' }, { option: 'Partially Received' }, { option: 'Initiated' }, { option: 'Issued to Vendor' }])
  const debounce = useDebounce(search, 1000);

  const [foc, setFoc] = useState(false)
  const purchaseHead = useSelector((state: RootState) => state.PurchaseSlices.PurchaseHead);
  const defHead = useSelector((state: RootState) => state.PurchaseSlices.defHead);
  const skuList = useSelector((state: RootState) => state.PurchaseSlices.skuList);
  const purchaseMainGrid = useSelector((state: RootState) => state.PurchaseSlices.purchaseMainGrid);
  const serchState = useSelector((state: RootState) => state.PurchaseSlices.serchState);

  const checkUpdatelist = useSelector(
    (state: RootState) => state.PurchaseSlices.VenderList
  );
  //   // ('check head redux' , purchaseHead);
  const dropdownRef = useRef<HTMLInputElement>(null)
  const handleRefocusDropdown = () => {
    if (dropdownRef.current) {
      dropdownRef.current.focus();
      // alert("parent side focus dropdown pressed")
    }
  };

  // // ('check reset reset filter' , filterState);
  const dispatch = useDispatch()

  useEffect(() => {
    toggleSearch ? searchRef.current?.focus() : searchRef.current?.blur();

  }, [toggleSearch]);

  function handleClickOutside(event: { target: any }) {
    // (searchContainerRef.current);
    if (
      searchContainerRef.current &&
      !searchContainerRef.current.contains(event.target as unknown as HTMLElement)
    ) {
      setToggleSearch(false); // Close the dropdown
    }
  }

  useEffect(() => {
    if (toggleSearch) {
      document.addEventListener("click", handleClickOutside);
    } else {
      document.removeEventListener("click", handleClickOutside);
    }
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [toggleSearch]);

  // function handleClearSearch() {
  //   setSearch("");
  //   searchRef.current.focus();
  // }

  function currTabHandler(tab: string) {
    setCurrTab(tab);
  }
  const setFilter = (e: { target: { value: string; }; }) => {
    const fil = purchaseHead.filter((data) => data.title.toLowerCase().includes(e.target.value.toLowerCase()));
    setFHead(fil);
    // ('check out filter', e.target.value, fil);
  };

  // const setFilterSku = (e: { target: { value: string | undefined } }) => {
  //   const value = e.target.value || ''; // Default to empty string if undefined

  //   setSkuFInput(value); // Set the filter input
  //   const fil = skuList.filter((data) =>
  //     data.PAR_CODE.toLowerCase().includes(value.toLowerCase()) // Safely call toLowerCase
  //   );
  //   setSkuListS(fil);
  // };
  // const setFilterPo = (e: { target: { value: string |undefined }; }) =>{
  //   setPoFInput(e.target.value)
  //   const fil = purchaseMainGrid.filter((data) => data.PO_NUMBER.toLowerCase().includes(e.target.value.toLowerCase()));
  //   setPoListS(fil);
  //   // ('check out filter', e.target.value, fil);
  // }

  // const setFilterSt = (e: { target: { value: string | undefined }; }) =>{
  //   setStFInput(e.target.value)
  //   const fil = statusArr.filter((data) => data.option.toLowerCase().includes(e.target.value.toLowerCase()));
  //   setStListS(fil);
  //   // // ('check out filter', e.target.value, fil);
  // }

  // const setFilterSp = (e: { target: { value: string | undefined }; }) =>{
  //   setSpFInput(e.target.value)
  //   const fil = checkUpdatelist.filter((data) => data.SUPPLIER.toLowerCase().includes(e.target.value.toLowerCase()));
  //   setSpListS(fil);
  //   // // ('check out filter', e.target.value, fil);
  // }

  useEffect(() => {
    setFHead(purchaseHead)
  }, [purchaseHead])







  const handleOnFocus = () => {

  }

  const handleOnBlur = () => {

  }
  useEffect(() => {
    if (skuList.length > 0) {
      // Check if arr is not empty
      const sortedArr = [...skuList]; // Create a copy of arr
      sortedArr.sort((a, b) => {
        if (a.PAR_CODE === filterState?.sku) return -1; // 
        if (b.PAR_CODE === filterState?.sku) return 1; // 
        return 0; // Maintain order for other elements
      });
      setSkuListS(sortedArr); // Update the state with the sorted array
    }
  }, [skuList, filterState]);

  useEffect(() => {
    if (purchaseMainGrid.length > 0) {
      // Check if arr is not empty
      const sortedArr = [...purchaseMainGrid]; // Create a copy of arr
      sortedArr.sort((a, b) => {
        if (a.PO_NUMBER === filterState?.Po) return -1; // 
        if (b.PO_NUMBER === filterState?.Po) return 1; // 
        return 0; // Maintain order for other elements
      });
      setPoListS(sortedArr); // Update the state with the sorted array
    }
  }, [purchaseMainGrid, filterState]);


  useEffect(() => {
    if (statusArr.length > 0) {
      // Check if arr is not empty
      const sortedArr = [...statusArr]; // Create a copy of arr
      sortedArr.sort((a, b) => {
        if (a.option === filterState?.St) return -1; // 
        if (b.option === filterState?.St) return 1; // 
        return 0; // Maintain order for other elements
      });
      setStListS(sortedArr); // Update the state with the sorted array
    }
  }, [statusArr, filterState]);

  useEffect(() => {
    if (checkUpdatelist.length > 0) {
      // Check if arr is not empty
      const sortedArr = [...checkUpdatelist]; // Create a copy of arr
      sortedArr.sort((a, b) => {
        if (a.VEN_ID === filterState?.Sp) return -1; // 
        if (b.VEN_ID === filterState?.Sp) return 1; // 
        return 0; // Maintain order for other elements
      });
      setSpListS(sortedArr); // Update the state with the sorted array
    }
  }, [checkUpdatelist, filterState]);

  // ('check filter value' , filterState);



  const setChange = (e: any) => {
    const newState = { ...filterState, sku: e.PAR_CODE };
    setFilterState(newState)
  };

  const setChangeP = (e: any) => {
    const newState = { ...filterState, Po: e.PO_NUMBER };
    setFilterState(newState)

  };

  const setChangeSt = (e: any) => {
    const newState = { ...filterState, St: e.option };
    setFilterState(newState)

  };

  const setChangeSp = (e: any) => {
    const newState = { ...filterState, Sp: e.VEN_ID };
    setFilterState(newState)
    // setFilterState(newState)
    // setSkuFInput()

  };
  const filterStart = () => {
    if (filterState) {
      //   dispatch(gridFilter(filterState))
      setIsOpenF(false)

      // ('filter state hai bhai');
    } else {
      // ('filter state nhi  hai bhai');

    }
  }


  function handleClearSearch() {
    // dispatch(setIsHitApi(true))

    setSearch("");
    searchRef.current?.focus();
  }
  //   useEffect(()=>{
  //    // ('debouncing chulling' , search);
  //     // dispatch(getSearchVal(search))
  //   },[debounce])

  useEffect(() => {
    if (serchState == '') {
      setSearch('')

    }
  }, [serchState])
  return (
    <div className="w-full mx-auto mt-2 mb-2  text-[14px] text-customblack font-normal">
      <div className="flex items-center ">
        <div className="bg-[#0073ea] mr-3 ml-2 flex pl-3 w-[130px] justify-between rounded-md cursor-pointer ">
          <div className="flex  text-white grow text-[14px] items-center border-r border-r-gray-500 py-2 align-middle ">
            <span><IoIosAdd className="text-[20px] text-white" /></span>
            <span className="font-medium ">Edit</span>
          </div>
          <div className="text-white flex items-center px-2 ">
            <IoIosArrowDown className="text-[18px] " />
          </div>
        </div>

        {/* 2nd  */}
        <div className="flex text-[14px] gap-[30px] ">
          <div className=" flex gap-2">
            <div
              ref={searchContainerRef}
              className={` ${toggleSearch ? "!border-[#0073ea] " : "hover:bg-customHover"
                }   border cursor-pointer rounded-[4px]  relative border-transparent lg:flex  p-1 items-center gap-2`}
            >
              <div
                className={`${toggleSearch
                  ? "w-[240px] px-2 relative text-customblack flex items-center justify-between  after:absolute after:right-[0px] after:content-[''] after:h-[16px] after:border-r-[1px] after:border-solid  after:border-grayBlack"
                  : "w-0 p-0 m-0 absolute"
                  } transition-all duration-200`}
              >
                <input
                  type="text"
                  className={` ${toggleSearch
                    ? "h-full w-full focus:outline-none text-[14px] text-customblack"
                    : "hidden"
                    } `}

                  value={search}
                  ref={searchRef}
                  placeholder="Search this board"
                />

                <div
                  onClick={handleClearSearch}
                  className={`${toggleSearch
                    ? `flex hover:border-gray-200 ${search ? "" : "invisible"
                    } border cursor-pointer  border-transparent items-center h-fit`
                    : "hidden"
                    } `}
                >
                  <RxCross2
                    className={`${toggleSearch ? " text-[18px] text-customIcon" : "hidden"
                      }`}
                  />
                </div>
              </div>
              <div
                onClick={() => setToggleSearch((pre) => !pre)}
                className=" text-customblack text-[14px] transition-all flex duration-1000 items-center gap-2 cursor-pointer"
              >
                <IoIosSearch className="text-[18px] text-customIcon" />
                {toggleSearch ? "" : "Search"}
              </div>
            </div>


            <div className=" border cursor-pointer text-14px text-customblack hover:bg-customHover rounded-[4px] border-transparent items-center gap-2 p-1 flex">
              <BiSortAlt2 className="text-[18px] text-customIcon" />
              Sort
            </div>
            <div className="  relative border cursor-pointer text-14px hover:bg-customHover text-customblack rounded-[4px]  border-transparent flex gap-2 items-center p-1">
              <div onClick={() => setIsOpenF(!isOpenF)} className="flex gap-2">
                <FiFilter className="text-[18px] text-customIcon" />
                Filter
              </div>

              {isOpenF && (
                <div className=" absolute -left-[10px] top-8  max-h-fit overflow-auto mt-2 w-[1200px] bg-gray-50 border  rounded-lg shadow-lg z-[60] p-5  ">
                  <div className="flex justify-between items-center mb-8 ">
                    <p className=" font-medium leading-[22px] text-[#323338] text-[16px] ">Filter Orders</p>
                    <div className="flex justify-center">
                      <div className="flex border rounded-full px-3 bg-white overflow-hidden items-center w-fit border-[#d0d4e4]">
                        <input className="px-3 py-4 w-[550px]" placeholder="Search here" type="text" />
                        <IoIosSearch className="text-[30px]" />
                      </div>
                    </div>
                    <div className="flex gap-6 items-center">
                      <div onClick={() => setFilterState} className="flex gap-2">

                        <p className="text-gray-400 text-[14px] mb-5 mt-5  ">Reset</p>
                        <SlRefresh className="text-[20px] text-customIcon ml-4 mb-5 mt-5" />

                      </div>
                      <button onClick={filterStart} className={` border border-[#d0d4e4]  ${filterState ? "text-customblack" : "text-[#d0d4e4]"} py-1 h-fit px-3 rounded-md `} >Apply Filter</button>
                    </div>

                  </div>
                  {/* <p className="text-gray-400 text-[14px] mb-5 mt-5 ">Filter</p> */}





                  <div className="grid grid-cols-3 gap-4">

                    <div className="  flex justify-between items-center text-customblack hover:bg-slate-10 mt-2 px-3  border border-[#d0d4e4]  ">
                      <Dropdown
                        options={skuList}
                        optionKey1="PAR_CODE"
                        optionKey2="PAR_ID"
                        onSelectedOptionChanged={setChange}
                        placeholder="select sku"
                        inputClassName="focus:outline-none w-[350px] hover:bg-transparent py-2 bg-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                        dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md bg-transparent shadow-gray-400"
                        customFocusKey=""
                        isDisabled={false}
                        onClearInputValue={false}
                        onHandleFocus={handleOnFocus}
                        onDefaultInput={filterState?.sku}
                        onHandleBlur={handleOnBlur}
                        ref={dropdownRef}
                        showValue="PAR_CODE"
                        onNewOption={() => { }}
                        onClearValue={() => { }}
                        isCreateOption={false}
                      />
                      {/* <IoIosArrowDown/> */}
                    </div>

                    <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 px-3   border border-[#d0d4e4]  ">
                      <Dropdown
                        options={statusArr}
                        optionKey1="option"
                        optionKey2="option"
                        onSelectedOptionChanged={setChangeSt}
                        placeholder="select Status"
                        inputClassName="focus:outline-none w-[350px] hover:bg-transparent py-2 hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                        dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400"
                        customFocusKey=""
                        isDisabled={false}
                        onClearInputValue={false}
                        onHandleFocus={handleOnFocus}
                        onDefaultInput={filterState?.St}
                        onHandleBlur={handleOnBlur}
                        ref={dropdownRef}
                        showValue="option"
                        onNewOption={() => { }} // no-op if not creating new options
                        onClearValue={() => { }} // no-op if no clear button
                        isCreateOption={false} // disable create option functionality
                      />

                    </div>

                    <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 px-3   border border-[#d0d4e4] ">
                      <Dropdown
                        options={purchaseMainGrid}
                        optionKey1="PO_NUMBER"
                        optionKey2="PO_NUMBER"
                        onSelectedOptionChanged={setChangeP}
                        placeholder="select Order Number"
                        inputClassName="focus:outline-none w-[350px] hover:bg-transparent py-2 hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                        dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400"
                        customFocusKey=""
                        isDisabled={false}
                        onClearInputValue={false}
                        onHandleFocus={handleOnFocus}
                        onDefaultInput={filterState?.Po}
                        onHandleBlur={handleOnBlur}
                        ref={dropdownRef}
                        showValue="PO_NUMBER"
                        onNewOption={() => { }}
                        onClearValue={() => { }}
                        isCreateOption={false}
                      />

                    </div>


                    <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 px-3   border border-[#d0d4e4]  ">
                      <Dropdown
                        options={checkUpdatelist}
                        optionKey1="SUPPLIER"
                        optionKey2="VEN_ID"
                        onSelectedOptionChanged={setChangeSp}
                        placeholder="select Vendor"
                        inputClassName="focus:outline-none w-[350px] hover:bg-transparent py-2 hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal" dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 " customFocusKey="" isDisabled={false}
                        onClearInputValue={false}
                        onHandleFocus={handleOnFocus}
                        onDefaultInput={filterState?.Sp}
                        onHandleBlur={handleOnBlur}
                        ref={dropdownRef}
                        onNewOption={() => { }}
                        onClearValue={() => { }}
                        isCreateOption={false}
                        showValue={undefined}
                      />

                    </div>

                    <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 px-3   border border-[#d0d4e4]  ">
                      <Dropdown
                        options={checkUpdatelist}
                        optionKey1="SUPPLIER"
                        optionKey2="VEN_ID"
                        onSelectedOptionChanged={setChangeSp}
                        placeholder="select Vendor"
                        inputClassName="focus:outline-none w-[350px] hover:bg-transparent py-2 hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
                        dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400"
                        customFocusKey=""
                        isDisabled={false}
                        onClearInputValue={false}
                        onHandleFocus={handleOnFocus}
                        onDefaultInput={filterState?.Sp}
                        onHandleBlur={handleOnBlur}
                        ref={dropdownRef}
                        showValue="SUPPLIER"
                        onNewOption={() => { }}
                        onClearValue={() => { }}
                        isCreateOption={false}
                      />
                    </div>
                    <div className="flex gap-2 justify-between">
                      <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 px-3   border border-[#d0d4e4]  ">
                        <Dropdown options={checkUpdatelist}
                          optionKey1="SUPPLIER"
                          optionKey2="VEN_ID"
                          onSelectedOptionChanged={setChangeSp}
                          placeholder="select Created by"
                          inputClassName="focus:outline-none w-[150px] hover:bg-transparent py-2 hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal" dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 " customFocusKey="" isDisabled={false}
                          onClearInputValue={false}
                          onHandleFocus={handleOnFocus}
                          onDefaultInput=''
                          onHandleBlur={handleOnBlur}
                          ref={dropdownRef}
                          onNewOption={() => { }}
                          onClearValue={() => { }}
                          isCreateOption={false}
                          showValue={undefined}
                        />
                      </div>
                      <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 px-3   border border-[#d0d4e4]  ">
                        <Dropdown
                          options={checkUpdatelist}
                          optionKey1="SUPPLIER"
                          optionKey2="VEN_ID"
                          onSelectedOptionChanged={setChangeSp}
                          placeholder="select Updated by"
                          inputClassName="focus:outline-none w-[150px] hover:bg-transparent  py-2 hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal" dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 " customFocusKey="" isDisabled={false}
                          onClearInputValue={false}
                          onHandleFocus={handleOnFocus}
                          onDefaultInput=''
                          onHandleBlur={handleOnBlur}
                          ref={dropdownRef} showValue={undefined} onNewOption={undefined} onClearValue={undefined} isCreateOption={undefined} />
                      </div>
                    </div>

                    <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 px-3   border border-[#d0d4e4]  ">
                      <Dropdown options={checkUpdatelist}
                        optionKey1="SUPPLIER"
                        optionKey2="VEN_ID"
                        onSelectedOptionChanged={setChangeSp}
                        placeholder="select Receiving Number"
                        inputClassName="focus:outline-none w-[350px] hover:bg-transparent  py-2 hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal" dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 " customFocusKey="" isDisabled={false}
                        onClearInputValue={false}
                        onHandleFocus={handleOnFocus}
                        onDefaultInput=''
                        onHandleBlur={handleOnBlur}
                        ref={dropdownRef} showValue={undefined} onNewOption={undefined} onClearValue={undefined} isCreateOption={undefined} />
                    </div>

                    <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 px-3   border border-[#d0d4e4]  ">
                      <Dropdown
                        options={checkUpdatelist}
                        optionKey1="SUPPLIER"
                        optionKey2="VEN_ID"
                        onSelectedOptionChanged={setChangeSp}
                        placeholder="select Stock Number"
                        inputClassName="focus:outline-none w-[350px] hover:bg-transparent  py-2 hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal" dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 " customFocusKey="" isDisabled={false}
                        onClearInputValue={false}
                        onHandleFocus={handleOnFocus}
                        onDefaultInput=''
                        onHandleBlur={handleOnBlur}
                        ref={dropdownRef} showValue={undefined} onNewOption={undefined} onClearValue={undefined} isCreateOption={undefined} />
                    </div>

                    <div className="flex gap-2 justify-between">
                      <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 px-3   border border-[#d0d4e4]  ">
                        <Dropdown
                          options={checkUpdatelist}
                          optionKey1="SUPPLIER"
                          optionKey2="VEN_ID"
                          onSelectedOptionChanged={setChangeSp}
                          placeholder=" Order date from"
                          inputClassName="focus:outline-none w-[150px] hover:bg-transparent py-2 hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal" dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 " customFocusKey="" isDisabled={false}
                          onClearInputValue={false}
                          onHandleFocus={handleOnFocus}
                          onDefaultInput=''
                          onHandleBlur={handleOnBlur}
                          ref={dropdownRef} showValue={undefined} onNewOption={undefined} onClearValue={undefined} isCreateOption={undefined} />
                      </div>
                      <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 px-3   border border-[#d0d4e4] overflow-hidden ">
                        <Dropdown
                          options={checkUpdatelist}
                          optionKey1="SUPPLIER"
                          optionKey2="VEN_ID"
                          onSelectedOptionChanged={setChangeSp}
                          placeholder=" Order date to"
                          inputClassName="focus:outline-none w-[150px] hover:bg-transparent  py-2 hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal" dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 " customFocusKey="" isDisabled={false}
                          onClearInputValue={false}
                          onHandleFocus={handleOnFocus}
                          onDefaultInput=''
                          onHandleBlur={handleOnBlur}
                          ref={dropdownRef} showValue={undefined} onNewOption={undefined} onClearValue={undefined} isCreateOption={undefined} />
                      </div>
                    </div>
                    <div className="flex gap-2 justify-between">
                      <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 px-3   border border-[#d0d4e4] overflow-hidden ">
                        <Dropdown
                          options={checkUpdatelist}
                          optionKey1="SUPPLIER"
                          optionKey2="VEN_ID"
                          onSelectedOptionChanged={setChangeSp}
                          placeholder=" Product lines from"
                          inputClassName="focus:outline-none w-[150px] hover:bg-transparent  py-2 hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal" dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 " customFocusKey="" isDisabled={false}
                          onClearInputValue={false}
                          onHandleFocus={handleOnFocus}
                          onDefaultInput=''
                          onHandleBlur={handleOnBlur}
                          ref={dropdownRef} showValue={undefined} onNewOption={undefined} onClearValue={undefined} isCreateOption={undefined} />
                      </div>
                      <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 px-3   border border-[#d0d4e4] overflow-hidden ">
                        <Dropdown
                          options={checkUpdatelist}
                          optionKey1="SUPPLIER"
                          optionKey2="VEN_ID"
                          onSelectedOptionChanged={setChangeSp}
                          placeholder=" Product lines to"
                          inputClassName="focus:outline-none w-[150px] hover:bg-transparent  py-2 hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal" dropdownClassName="bg-white w-full border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400 " customFocusKey="" isDisabled={false}
                          onClearInputValue={false}
                          onHandleFocus={handleOnFocus}
                          onDefaultInput=''
                          onHandleBlur={handleOnBlur}
                          ref={dropdownRef} showValue={undefined} onNewOption={undefined} onClearValue={undefined} isCreateOption={undefined} />
                      </div>
                    </div>
                  </div>
                </div>
              )}




            </div>

            <div

              className="  relative border  cursor-pointer text-14px hover:bg-customHover text-customblack rounded-[4px]  border-transparent flex  items-center p-1"
            >
              <div onClick={() => setIsOpen(!isOpen)} className="flex gap-2 ">
                <BiHide className="text-[18px] text-customIcon" />
                Hide
              </div>

              {isOpen && (
                <div className=" absolute -left-[10px] top-8  max-h-[400px] overflow-auto mt-2 w-[360px] bg-gray-50 border  rounded-lg shadow-lg z-[60] p-5  ">
                  <div className="flex justify-between items-center ">
                    <p className=" font-medium leading-[22px] text-[#323338] text-[16px] ">Display columns</p>
                    <button className=" border border-[#d0d4e4] text-[#d0d4e4] py-1 px-3 rounded-md " >Save to this view</button>
                  </div>
                  <div className={`w-full flex border ${foc == true ? 'border-[#007f9b]' : "border-[#323338]"}  text-[#323338] mt-5 py-2 px-3 rounded-md items-center`}>
                    <input onChange={setFilter} onFocus={() => setFoc(true)} onBlur={() => setFoc(false)} placeholder="Find columns text-[14px] to show/hide" className="outline-none grow" type="text" />
                    <IoIosSearch />
                  </div>
                  <div className="mt-5">
                    <p className="text-gray-400 text-[14px] mb-5">Item columns</p>
                    {
                      fHead?.map((data, i) => {
                        return (
                          <div className="flex justify-between my-2">
                            <div className="flex">
                              <input className="cursor-pointer accent-[#007f9b] " checked={data.hidden == true ? true : false} type="checkbox" />
                              <p className="text-[14px] text-customblack ml-3 ">{data.title}</p>
                            </div>
                            <span
                              //  onClick={()=>dispatch(setHeadReduxT({index : i , cat : false}))}

                              className={` ${data.def == true ? "block" : "hidden"} text-[12px]  text-gray-400 hover:bg-customHover px-2 py-[2px] rounded-sm `}>default</span>
                          </div>
                        )
                      })
                    }


                  </div>


                </div>
              )}
            </div>

            <div className="flex items-center">
              <div className="border cursor-pointer hover:bg-customHover rounded-[4px]  border-transparent h-fit flex items-center p-1">
                <IoIosArrowDown className="text-[18px] text-customIcon" />
              </div>
            </div>
            <div className="flex items-center">
              <div className="border cursor-pointer hover:bg-customHover rounded-[4px]  border-transparent flex items-center h-fit p-1">
                <IoIosArrowUp className="text-[18px] text-customIcon" />
              </div>
            </div>

          </div>
          <div className="flex items-center gap-2">



          </div>
        </div>
      </div>
    </div>
  );
}

export default FiltrationMGrid;
