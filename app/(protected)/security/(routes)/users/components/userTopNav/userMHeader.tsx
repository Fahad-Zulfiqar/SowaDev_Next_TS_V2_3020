import { BsThreeDots } from "react-icons/bs";
import { CiStar } from "react-icons/ci";
import { FaUserCircle } from "react-icons/fa";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { RiUserAddLine } from "react-icons/ri";
import { UserMHeaderProps } from "../../types/userTypes";

export default function UserMHeader({ heading, ptext }:UserMHeaderProps) {
    return (
        <div className="mt-2 flex flex-col">
            {/* 1st part */}
            <div>
                <div className="mx-auto flex w-[95%] items-center justify-between py-1">
                    {/* 1st portion */}
                    <div className="flex items-center">
                        <p className="poppins text-[24px] font-medium leading-7 text-customblack lgdesktop:text-[32px] lgdesktop:leading-10">
                            {heading}
                        </p>
                        <div className="group relative cursor-pointer rounded-md p-2 text-2xl font-bold text-customblack transition-all duration-300 hover:bg-[#DCDFEC]">
                            <IoIosInformationCircleOutline />
                            <div className="absolute z-50 hidden whitespace-normal rounded-md bg-black px-3 py-1.5 font-sans text-sm font-normal text-white focus:outline-none group-hover:flex">
                                show board discription
                            </div>
                        </div>

                        <div className="group relative cursor-pointer rounded-md p-2 text-2xl font-bold transition-all duration-300 hover:bg-[#DCDFEC]">
                            <CiStar />
                            <div className="absolute z-50 hidden whitespace-normal rounded-md bg-black px-3 py-1.5 font-sans text-sm font-normal text-white focus:outline-none group-hover:flex">
                                Add to favroite
                            </div>
                        </div>
                    </div>
                    {/* 2nd portion */}
                    <div className="flex items-center gap-2">
                        <div className="group flex cursor-pointer items-center gap-2 rounded-md px-3 py-1 hover:bg-[#DCDFEC]">
                            <p className="text-sm font-normal leading-6 text-customblack">Activity</p>
                            <FaUserCircle className="rounded-full border border-white text-2xl text-customblack" />
                        </div>
                        {/* 2nd button */}
                        <div className="border-gray group flex cursor-pointer items-center gap-2 rounded-md border px-3 py-1 hover:bg-[#DCDFEC]">
                            {/* <Image
                  src="/icons/invite-member.png"
                  alt="invite"
                  height={20}
                  width={20}
                /> */}
                            <RiUserAddLine className="text-xl text-customblack" />
                            <p className="text-sm font-normal leading-6 text-customblack">Invite / 1</p>
                        </div>
                        {/* icon */}
                        <div
                            title="options"
                            className="group relative cursor-pointer rounded-md p-2 text-2xl font-bold transition-all duration-300 hover:bg-[#DCDFEC]"
                        >
                            <BsThreeDots className="text-[17px] text-customblack" />
                            {/* <PiDotsThreeBold className='text-customblack'/> */}
                        </div>
                    </div>
                </div>
                <div className="mx-auto w-[95%] cursor-pointer">
                    <p className="mb-3 text-sm font-normal leading-5 text-grayBlack">
                        {ptext}
                        <span className="text-customblue">Read more</span>
                    </p>
                </div>
            </div>
            {/* 2nd part */}
            {/* <div className="w-[95%] mx-auto ">
          <PurchaseMTabs />
        </div> */}
        </div>
    )
}