"use client";
import React, { useState } from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { TfiMoreAlt } from "react-icons/tfi";
import { useDispatch } from "react-redux";
import { onDeleteRow } from "../../redux/TransferSlice";

interface MoreOptionProps {
  index: number;
  rowData: Record<string, any>; 
}

const MoreOption: React.FC<MoreOptionProps> = ({ index, rowData }) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const dispatch = useDispatch();

  const togglePopover = (): void => {
    setIsOpen(!isOpen);
  };

  const onDelete = (): void => {
    dispatch(onDeleteRow({ index }));
  };

  return (
    <div className="size-full relative">
      <div className="px-[10px] bg-white flex justify-center items-center">
        <span
          onClick={togglePopover}
          className={`${
            !isOpen ? "bg-transparent" : "bg-[#cce5ff]"
          } p-1 cursor-pointer rounded-md hover:bg-[#dcdfec]`}
        >
          <TfiMoreAlt
            className={`text-[14px] ${
              !isOpen ? "text-transparent" : "text-customblack"
            } group-hover:text-customblack`}
          />
        </span>
      </div>
      {isOpen && (
        <div className="absolute -right-[260px] -top-[25px] mt-2 w-[260px] bg-white border border-gray-300 rounded-lg shadow-lg z-50">
          <div className="p-4">
            <div
              onClick={onDelete}
              className="items-center mr-2 text-customblack text-[14px] flex cursor-pointer p-1 hover:bg-gray-100 rounded-md w-full"
            >
              <RiDeleteBin6Line className="mr-3 text-[16px]" />
              Delete
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MoreOption;
