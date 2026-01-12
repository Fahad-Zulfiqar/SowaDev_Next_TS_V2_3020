// import React from 'react'
// import { BsThreeDots } from "react-icons/bs";
// import {PiDotsThreeBold} from "react-icons/pi";
// import { IoIosInformationCircleOutline } from "react-icons/io";
// import {RiUserAddLine} from "react-icons/ri"
// import { CiStar } from "react-icons/ci";
// import { FaUserCircle} from "react-icons/fa";
// import Image from "next/image";
// // import TabsNav from './TabsNav';
// // import TabsNav from '../../../../../../../components/misc/globalComponents/landingNavebar/TabsNav';
// import TabsNav from './ReceivingMTabs'
// import { StockOrderMHeadProps } from '../../../../../../../types/stock/StockState';


// const ReceivingMHeader: React.FC<StockOrderMHeadProps>=({heading,ptext})=> {
//   return (
//     <div className='flex flex-col mt-2'>

//          {/* 1st part */}
//          <div>
//           <div className="py-1 flex items-center justify-between w-[95%] mx-auto">
//             {/* 1st portion */}
//             <div className="flex  items-center">
//               <p className="poppins font-medium text-customblack text-[24px] leading-7 lgdesktop:text-[32px] lgdesktop:leading-10">{heading}</p>
//               <div className="p-2 relative group rounded-md cursor-pointer font-bold text-customblack text-2xl hover:bg-[#DCDFEC] transition-all duration-300">
//                 <IoIosInformationCircleOutline />
//                 <div className=" hidden group-hover:flex absolute z-50 whitespace-normal  rounded-md bg-black py-1.5 px-3 font-sans text-sm font-normal text-white focus:outline-none">
//                   show board discription
//                 </div>
//               </div>

//               <div className="p-2 relative group rounded-md cursor-pointer font-bold text-2xl hover:bg-[#DCDFEC] transition-all duration-300">
//                 <CiStar />
//                 <div className=" hidden group-hover:flex absolute z-50 whitespace-normal  rounded-md bg-black py-1.5 px-3 font-sans text-sm font-normal text-white focus:outline-none">
//                   Add to favroite
//                 </div>
//               </div>
//             </div>
//             {/* 2nd portion */}
//             <div className="flex items-center gap-2">
//               <div className="flex items-center hover:bg-[#DCDFEC] px-3 rounded-md py-1 cursor-pointer gap-2 group">
//                 <p className=" text-customblack font-normal leading-6 text-sm">Activity</p>
//                 <FaUserCircle className='text-customblack text-2xl border rounded-full border-white'/>

//               </div>
//               {/* 2nd button */}
//               <div className="flex items-center hover:bg-[#DCDFEC] px-3 rounded-md py-1 cursor-pointer gap-2 group border border-gray">
//                 {/* <Image
//                   src="/icons/invite-member.png"
//                   alt="invite"
//                   height={20}
//                   width={20}
//                 /> */}
//                 <RiUserAddLine className='text-customblack text-xl '/>
//                 <p className="text-customblack font-normal leading-6 text-sm">Invite / 1</p>
//               </div>
//               {/* icon */}
//               <div
//                 title="options"
//                 className="p-2 relative group rounded-md cursor-pointer font-bold text-2xl hover:bg-[#DCDFEC] transition-all duration-300"
//               >
//                 <BsThreeDots className='text-customblack text-[17px]'/>
//                 {/* <PiDotsThreeBold className='text-customblack'/> */}
//               </div>
//             </div>
//           </div>
//           <div className=" w-[95%] mx-auto cursor-pointer">
//             <p className='text-grayBlack text-sm font-normal leading-5 mb-3'>
//             {ptext}
//               <span className="text-customblue">Read more</span>
//             </p>
//           </div>
//         </div>
//          {/* 2nd part */}
//          <div className="w-[95%] mx-auto ">
//           <TabsNav />
//         </div>
//     </div>
//   )
// }

// export default ReceivingMHeader
import React from 'react'
import { BsThreeDots } from "react-icons/bs";
import { IoIosInformationCircleOutline } from "react-icons/io";
import { RiUserAddLine } from "react-icons/ri"
import { CiStar } from "react-icons/ci";
import { FaUserCircle } from "react-icons/fa";
// import Image from "next/image"; // Uncomment if needed
import TabsNav from './ReceivingMTabs'


const ReceivingMHeader: React.FC = ({ heading, ptext }:any) => {
  return (
    <div className='flex flex-col mt-2'>

      {/* Top section */}
      <div>
        <div className="py-1 flex flex-col md:flex-row items-start md:items-center justify-between w-[95%] mx-auto gap-4 md:gap-0">
          
          {/* Left section */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <p className="poppins font-medium text-customblack text-[20px] sm:text-[24px] lgdesktop:text-[32px] leading-6 sm:leading-7 lgdesktop:leading-10">
              {heading}
            </p>

            <div className="p-1 sm:p-2 relative group rounded-md cursor-pointer text-customblack text-xl sm:text-2xl hover:bg-[#DCDFEC] transition-all duration-300">
              <IoIosInformationCircleOutline />
              <div className="hidden group-hover:flex absolute z-50 top-full left-0 whitespace-normal rounded-md bg-black py-1.5 px-3 text-sm text-white">
                Show board description
              </div>
            </div>

            <div className="p-1 sm:p-2 relative group rounded-md cursor-pointer text-xl sm:text-2xl hover:bg-[#DCDFEC] transition-all duration-300">
              <CiStar />
              <div className="hidden group-hover:flex absolute z-50 top-full left-0 whitespace-normal rounded-md bg-black py-1.5 px-3 text-sm text-white">
                Add to favorites
              </div>
            </div>
          </div>

          {/* Right section */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center hover:bg-[#DCDFEC] px-2 sm:px-3 rounded-md py-1 cursor-pointer gap-2 group">
              <p className="text-customblack font-normal text-sm">Activity</p>
              <FaUserCircle className='text-customblack text-xl sm:text-2xl border rounded-full border-white' />
            </div>

            <div className="flex items-center hover:bg-[#DCDFEC] px-2 sm:px-3 rounded-md py-1 cursor-pointer gap-2 group border border-gray">
              <RiUserAddLine className='text-customblack text-lg sm:text-xl' />
              <p className="text-customblack font-normal text-sm">Invite / 1</p>
            </div>

            <div title="options" className="p-1 sm:p-2 relative group rounded-md cursor-pointer text-xl hover:bg-[#DCDFEC] transition-all duration-300">
              <BsThreeDots className='text-customblack text-[16px] sm:text-[17px]' />
            </div>
          </div>
        </div>

        {/* Description text */}
        <div className="w-[95%] mx-auto cursor-pointer mt-2">
          <p className='text-grayBlack text-sm font-normal leading-5 mb-3'>
            {ptext}
            <span className="text-customblue"> Read more</span>
          </p>
        </div>
      </div>

      {/* Tabs section */}
      <div className="w-[95%] mx-auto mt-2">
        <TabsNav />
      </div>
    </div>
  )
}

export default ReceivingMHeader
