import React from "react"
import { IoIosMore, IoMdAdd } from "react-icons/io"
import { BiMessageRoundedAdd } from "react-icons/bi"
import { MdAccessTime } from "react-icons/md"
import { PiImagesLight } from "react-icons/pi"
import FileTabDropdown from "./FileTabDropdown"

interface GridViewCardFileTabProps {
  filename: string
  content: ArrayBuffer | Uint8Array
  type: string
  date?: string // Made optional since it's not used in the component
}

const GridViewCardFileTab: React.FC<GridViewCardFileTabProps> = ({ filename, content, type, date }) => {
  return (
    <div className="overflow-hidden">
      <div className="mt-4 h-fit w-[200px] overflow-hidden rounded-[4px] bg-gray-100 p-1 text-customblack">
        <div className="relative overflow-hidden">
          {type.startsWith("image/") ? (
            <img
              src={URL.createObjectURL(new Blob([new Uint8Array(content)], { type: type }))}
              alt={filename}
              className="mx-auto h-[84px] w-full rounded-[4px] border border-gray-300 bg-white"
            />
          ) : type === "application/pdf" ? (
            <embed
              // scroll='no'

              src={URL.createObjectURL(new Blob([new Uint8Array(content)], { type: type }))}
              className="mx-auto h-[84px] w-full overflow-hidden rounded-[4px] border border-gray-300 bg-white"
            />
          ) : type.startsWith("video/") ? (
            <video
              controls={false}
              autoPlay
              className="custom-video-controls mx-auto h-[84px] w-full overflow-hidden rounded-[4px] border border-gray-300 bg-white"
            >
              <source src={URL.createObjectURL(new Blob([new Uint8Array(content)], { type: type }))} type={type} />
            </video>
          ) : (
            <p>{filename} - Unsupported item type</p>
          )}

          <button className="absolute right-0 top-0">
            <FileTabDropdown />
          </button>
          <div className="absolute bottom-0 left-0 flex gap-1">
            <button className="rounded-[4px] border border-gray-300 bg-white p-1">
              <BiMessageRoundedAdd className="text-[20px]" />
            </button>
            <button className="rounded-[4px] border border-gray-300 bg-white p-1 text-[14px] opacity-55">V1</button>
          </div>
        </div>
      </div>
      <div className="flex w-[200px] bg-white">
        <div className="flex w-full flex-col">
          <div className="relative flex items-center justify-between">
            <p className="mr-1 text-[14px] font-semibold leading-[26px] text-customblack">{filename}</p>
            <div className="right-0">
              <MdAccessTime className="text-customblack" />
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex rounded-[4px] hover:bg-gray-200">
              <div className="mr-1">
                <PiImagesLight className="text-gray-400" />
              </div>
              <p className="text-[12px] text-gray-400">Files gallery</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GridViewCardFileTab
