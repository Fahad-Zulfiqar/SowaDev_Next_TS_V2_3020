import React, { useEffect, useRef, useState } from "react";
import { IoIosMore, IoIosSearch } from "react-icons/io";
import { HiOutlineUserCircle } from "react-icons/hi2";
import { FiFilter } from "react-icons/fi";
import { BiHide, BiSortAlt2 } from "react-icons/bi";
import { RxCross2 } from "react-icons/rx"; // Missing import for RxCross2
import WarehouseDropdown from "./WarehouseDropdown";
import AssignDropDown from './AssignDropDown';
// import { readySubGridPayLoad, setPCModal, setRefresh, setSessionId, updateVoid } from "../../redux/CycleCountSlice";
import  { readySubGridPayLoad, setPCModal, setRefresh, setSessionId, updateVoid } from "../../redux/CycleCountSlice"
import { useDispatch, useSelector } from "react-redux";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { PhysicalCount, SessionManagement } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import FormBtnDropdown from './FormBtnDropdown';

// Define types for the component state and props
interface CycleCountFormHeaderProps {}

const CycleCountFormHeader: React.FC<CycleCountFormHeaderProps> = () => {
  const dispatch = useDispatch();
  const [toggleSearch, setToggleSearch] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");
  const [isSend, setIsSend] = useState<boolean>(false);
  const searchRef = useRef<HTMLInputElement | null>(null);
  const [error, sendRequest] = useApiFetch();
  const payload = useSelector((state: any) => state.CycleCountSlice.subPayload);
  const sessionId = useSelector((state: any) => state.CycleCountSlice.sessionId);

  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const getDetail = (data: any) => {
    if (data.CODE === "SUCCESS") {
      dispatch(setPCModal(false));
      dispatch(setRefresh(true));
    }
  };

  const getForm = (data: any) => {
    if (data.CODE === "SUCCESS") {
      if (sendRequest) {
        sendRequest(
          PhysicalCount.PostPhysicalCountDetail,
          "POST",
          payload.detailPayload,
          getDetail,
          token as null | undefined
        );
      }
    }
  };

  useEffect(() => {
    if (isSend) {
      if (sendRequest) {
        sendRequest(
          PhysicalCount.PostPhysicalCount,
          "POST",
          payload.formPayload,
          getForm,
          token as null | undefined
        );
      }
    }
  }, [isSend]);

  const generateKillSessionPayload = () => ({
    action: "Inventory",
    data: { EDISCRSES_ID: sessionId },
    method: "PostKillScreenSessions",
    tid: "144",
    type: "rpc",
    username: "admin",
  });

  const killSessionRes = (data: any) => {
    if (data.CODE === "SUCCESS") {
      dispatch(setSessionId(""));
    }
  };

  const onApply = () => {
    const data = {}; // Replace with the actual data you need to pass
    dispatch(readySubGridPayLoad(data));
    const killSessionPayload: any = {
      action: 'some string value',
      data: { EDISCRSES_ID: 'some value' },
      method: 'some string value',
      tid: 'some string value',
      type: 'some string value',
      username: 'some string value'
    };
    if (sendRequest) {
      sendRequest(
        SessionManagement.PostKillScreenSessions,
        "POST",
        killSessionPayload,
        killSessionRes,
        token as null | undefined
      );
    }
    setIsSend(true);
  };
  
  const onVoid = (notes: string) => {
    const data = {}; // Replace with the actual data you need to pass
    dispatch(updateVoid(notes));
    dispatch(readySubGridPayLoad(data));
    const killSessionPayload: any = {
      action: 'some string value',
      data: { EDISCRSES_ID: 'some value' },
      method: 'some string value',
      tid: 'some string value',
      type: 'some string value',
      username: 'some string value'
    };
    if (sendRequest) {
      sendRequest(
        SessionManagement.PostKillScreenSessions,
        "POST",
        killSessionPayload,
        killSessionRes,
        token as null | undefined
      );
    }
    setIsSend(true);
  };  
  return (
    <div className="flex w-full justify-between px-2 bg-white py-2 mb-2 rounded-t-md">
      <div className="flex items-center">
        <FormBtnDropdown onApply={onApply} onVoid={onVoid} />
        <div className="border-b border-b-gray-300 border-l-green-400 border-l-4 py-1">
          <WarehouseDropdown disable={true} />
        </div>
        <div className="border-b border-b-gray-300 border-l-blue-400 border-l-4 py-1 ml-3">
          <AssignDropDown />
        </div>
      </div>
      <div className="flex py-2">
        <div className="flex items-center gap-3 ml-[8px]">
          <div
            className={`${
              toggleSearch ? "!border-[#0073ea] " : "hover:bg-customLightGray"
            } border cursor-pointer rounded-[4px] border-transparent lg:flex p-[2px] items-center gap-2`}
          >
            <div
              className={`${
                toggleSearch
                  ? "w-[240px] px-2 relative after:absolute after:right-[0px] after:content-[''] after:h-[16px] after:border-r-[1px] after:border-solid after:border-grayBlack"
                  : "w-0 px-0"
              } transition-all duration-200 text-customblack flex items-center justify-between`}
            >
              <input
                type="text"
                className={`h-full w-full focus:outline-none ${
                  toggleSearch ? "" : "hidden"
                } text-[14px] text-customblack`}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                ref={searchRef}
                placeholder="Search this board"
              />
              {search && (
                <div
                  onClick={() => setSearch("")}
                  className={`${
                    toggleSearch ? "flex" : "hidden"
                  } hover:border-gray-200 border cursor-pointer border-transparent items-center h-fit`}
                >
                  <RxCross2 className="text-[14px]" />
                </div>
              )}
            </div>
            <div
              onClick={() => setToggleSearch((prev) => !prev)}
              className="text-customblack text-[14px] transition-all flex duration-1000 items-center gap-2 cursor-pointer"
            >
              <IoIosSearch className="text-[18px] text-customblack" />
              {toggleSearch ? "" : "Search"}
            </div>
          </div>
          <div className="flex items-center gap-3 lg:hidden md:flex sm:flex mt-1">
            <IoIosMore className="text-[18px]" />
          </div>
          <div className="text-customblack text-[14px] hidden items-center gap-2 lg:flex md:hidden sm:hidden hover:bg-customLightGray rounded-[4px] p-[2px]">
            <HiOutlineUserCircle className="text-[18px] text-grayBlack" />
            Person
          </div>
          <div className="text-customblack text-[14px] hidden items-center gap-2 lg:flex md:hidden sm:hidden hover:bg-customLightGray rounded-[4px] p-[2px]">
            <FiFilter className="text-[15px] text-grayBlack" />
            Filter
          </div>
          <div className="text-customblack text-[14px] hidden items-center gap-2 lg:flex md:hidden sm:hidden hover:bg-customLightGray rounded-[4px] p-[2px]">
            <BiSortAlt2 className="text-[18px] text-grayBlack" />
            Sort
          </div>
          <div className="text-customblack text-[14px] hidden items-center gap-2 lg:flex md:hidden sm:hidden hover:bg-customLightGray rounded-[4px] p-[2px]">
            <BiHide className="text-[18px] text-grayBlack" />
            Hide
          </div>
          <div className="text-customblack text-[14px] hidden items-center gap-2 lg:flex md:hidden sm:hidden hover:bg-customLightGray rounded-[4px] p-[2px]">
            <IoIosMore className="text-[18px] text-grayBlack" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CycleCountFormHeader;
