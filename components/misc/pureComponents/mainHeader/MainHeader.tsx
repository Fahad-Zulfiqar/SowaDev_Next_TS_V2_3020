// import React from "react"
// import { BsThreeDots } from "react-icons/bs"
// import { IoIosInformationCircleOutline } from "react-icons/io"
// import { RiUserAddLine } from "react-icons/ri"
// import { CiStar } from "react-icons/ci"
// import { FaUserCircle } from "react-icons/fa"

// interface MainHeaderProps {
//   heading: string
//   ptext: string
// }

// const MainHeader: React.FC<MainHeaderProps> = ({ heading, ptext }) => {
//   return (
//     <div className="mt-2 flex flex-col">
//       {/* 1st part */}
//       <div>
//         <div className="mx-auto flex w-[95%] items-center justify-between py-1">
//           {/* 1st portion */}
//           <div className="flex items-center">
//             <p className="poppins text-[24px] font-medium leading-7 text-customblack lgdesktop:text-[32px] lgdesktop:leading-10">
//               {heading}
//             </p>
//             <div className="group relative cursor-pointer rounded-md p-2 text-2xl font-bold text-customblack transition-all duration-300 hover:bg-[#DCDFEC]">
//               <IoIosInformationCircleOutline />
//               <div className="absolute z-50 hidden whitespace-normal rounded-md bg-black px-3 py-1.5 font-sans text-sm font-normal text-white focus:outline-none group-hover:flex">
//                 show board discription
//               </div>
//             </div>

//             <div className="group relative cursor-pointer rounded-md p-2 text-2xl font-bold transition-all duration-300 hover:bg-[#DCDFEC]">
//               <CiStar />
//               <div className="absolute z-50 hidden whitespace-normal rounded-md bg-black px-3 py-1.5 font-sans text-sm font-normal text-white focus:outline-none group-hover:flex">
//                 Add to favroiten
//               </div>
//             </div>
//           </div>
//           {/* 2nd portion */}
//           <div className="flex items-center gap-2">
//             <div className="group flex cursor-pointer items-center gap-2 rounded-md px-3 py-1 hover:bg-[#DCDFEC]">
//               <p className="text-sm font-normal leading-6 text-customblack">Activity</p>
//               <FaUserCircle className="rounded-full border border-white text-2xl text-customblack" />
//             </div>
//             {/* 2nd button */}
//             <div className="border-gray group flex cursor-pointer items-center gap-2 rounded-md border px-3 py-1 hover:bg-[#DCDFEC]">
//               <RiUserAddLine className="text-xl text-customblack" />
//               <p className="text-sm font-normal leading-6 text-customblack">Invite / 1</p>
//             </div>
//             {/* icon */}
//             <div
//               title="options"
//               className="group relative cursor-pointer rounded-md p-2 text-2xl font-bold transition-all duration-300 hover:bg-[#DCDFEC]"
//             >
//               <BsThreeDots className="text-[17px] text-customblack" />
//               {/* <PiDotsThreeBold className='text-customblack'/> */}
//             </div>
//           </div>
//         </div>
//         <div className="mx-auto w-[95%] cursor-pointer">
//           <p className="mb-3 text-sm font-normal leading-5 text-grayBlack">
//             {ptext}
//             <span className="text-customblue">Read more</span>
//           </p>
//         </div>
//       </div>
//       {/* 2nd part */}
//       {/* <div className="w-[95%] mx-auto ">
//           <TabsNav />
//         </div> */}
//     </div>
//   )
// }

// export default MainHeader

// // method to call
// {
//   /* <MainHeader
//           heading="Product Master"
//           ptext="Welcome to contacts board! here you can store manage all of your contacts "
//         /> */
// }
import React from "react"
import { BsThreeDots } from "react-icons/bs"
import { IoIosInformationCircleOutline } from "react-icons/io"
import { RiUserAddLine } from "react-icons/ri"
import { CiStar } from "react-icons/ci"
import { FaUserCircle } from "react-icons/fa"

interface MainHeaderProps {
  heading: string
  ptext: string
}

const MainHeader: React.FC<MainHeaderProps> = ({ heading, ptext }) => {
  return (
    <div className="mt-2 flex flex-col">
      {/* Top section */}
      <div className="w-[95%] mx-auto flex flex-col gap-2 md:flex-row md:items-center md:justify-between py-2">
        {/* Left Section */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <p className="poppins text-xl sm:text-2xl md:text-3xl font-medium leading-tight text-customblack">
            {heading}
          </p>

          {/* Info Icon */}
          <div className="group relative cursor-pointer rounded-md p-2 text-xl text-customblack transition-all duration-300 hover:bg-[#DCDFEC]">
            <IoIosInformationCircleOutline />
            <div className="absolute z-50 hidden w-max whitespace-normal rounded-md bg-black px-3 py-1.5 text-sm text-white group-hover:flex">
              Show board description
            </div>
          </div>

          {/* Star Icon */}
          <div className="group relative cursor-pointer rounded-md p-2 text-xl transition-all duration-300 hover:bg-[#DCDFEC]">
            <CiStar />
            <div className="absolute z-50 hidden w-max whitespace-normal rounded-md bg-black px-3 py-1.5 text-sm text-white group-hover:flex">
              Add to favorites
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-wrap items-center justify-start gap-2 sm:gap-3 mt-2 md:mt-0">
          <div className="group flex items-center gap-2 rounded-md px-3 py-1 hover:bg-[#DCDFEC] cursor-pointer">
            <p className="text-sm font-normal text-customblack">Activity</p>
            <FaUserCircle className="text-2xl text-customblack" />
          </div>

          <div className="group flex items-center gap-2 rounded-md border border-gray-300 px-3 py-1 hover:bg-[#DCDFEC] cursor-pointer">
            <RiUserAddLine className="text-xl text-customblack" />
            <p className="text-sm font-normal text-customblack">Invite / 1</p>
          </div>

          <div
            title="options"
            className="group relative cursor-pointer rounded-md p-2 text-2xl transition-all duration-300 hover:bg-[#DCDFEC]"
          >
            <BsThreeDots className="text-[17px] text-customblack" />
          </div>
        </div>
      </div>

      {/* Description Section */}
      <div className="w-[95%] mx-auto">
        <p className="text-sm font-normal text-grayBlack">
          {ptext} <span className="text-customblue cursor-pointer">Read more</span>
        </p>
      </div>
    </div>
  )
}

export default MainHeader
