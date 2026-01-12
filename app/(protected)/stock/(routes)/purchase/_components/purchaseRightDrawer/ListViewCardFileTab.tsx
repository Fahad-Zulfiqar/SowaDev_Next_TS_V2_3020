import React from "react"
import { BiMessageRoundedAdd } from "react-icons/bi"
import { FaUserCircle } from "react-icons/fa"
import { GoArrowDown, GoDownload } from "react-icons/go"
import { IoIosMore, IoMdAdd } from "react-icons/io"
import { IoAddSharp, IoSearch } from "react-icons/io5"
import { PiImagesLight } from "react-icons/pi"
import FileTabDropdown from "./FileTabDropdown"

interface ListViewCardFileTabProps {
  filename: string
  content: ArrayBuffer | Uint8Array
  type: string
  date: string
}

const ListViewCardFileTab: React.FC<ListViewCardFileTabProps> = ({ filename, content, type, date }) => {
  return (
    <div className="mt-4 h-fit w-full justify-around rounded-[4px] border border-gray-300 text-customblack">
      <div className="flex items-center p-[6px]">
        <div className="mr-2">
          {type.startsWith("image/") ? (
            <img
              src={URL.createObjectURL(new Blob([new Uint8Array(content)], { type: type }))}
              alt={filename}
              className="mx-auto h-[84px] w-[94px] rounded-[4px] border border-gray-300 bg-white"
            />
          ) : type === "application/pdf" ? (
            <embed
              // scroll='no'

              src={URL.createObjectURL(new Blob([new Uint8Array(content)], { type: type }))}
              className="mx-auto h-[84px] w-[94px] overflow-hidden rounded-[4px] border border-gray-300 bg-white"
            />
          ) : type.startsWith("video/") ? (
            <video
              controls={false}
              autoPlay
              className="custom-video-controls mx-auto h-[84px] w-[94px] overflow-hidden rounded-[4px] border border-gray-300 bg-white"
            >
              <source src={URL.createObjectURL(new Blob([new Uint8Array(content)], { type: type }))} type={type} />
            </video>
          ) : (
            <p>{filename} - Unsupported item type</p>
          )}
        </div>
        <div className="flex flex-grow flex-col">
          <div className="mb-1 flex items-center justify-between">
            <p className="mr-1 text-[14px] font-semibold leading-[26px] text-customblack">{filename}</p>
            <button className="">
              {/* <IoIosMore /> */}
              <FileTabDropdown />
            </button>
          </div>
          <div className="mb-1 flex items-center">
            <div className="flex rounded-[4px] hover:bg-gray-200">
              <div className="mr-1">
                <PiImagesLight className="text-gray-400" />
              </div>
              <p className="text-[12px] text-gray-400">Files gallery</p>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="mb-1 flex items-center">
              <div className="mr-1">
                <FaUserCircle className="text-[20px]" />
              </div>
              <p className="text-[14px]">{date}</p>
            </div>
            <div className="flex items-center gap-1">
              <button className="mr-1 rounded-[4px] border border-gray-300 p-2">
                <BiMessageRoundedAdd className="text-[20px]" />
              </button>
              <button className="rounded-[4px] border border-gray-300 p-2 text-[14px] opacity-55">V1</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ListViewCardFileTab
