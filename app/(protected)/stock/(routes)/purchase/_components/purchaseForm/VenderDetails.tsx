import React from "react"
import { IoIosArrowBack } from "react-icons/io"
import { CiCalculator2, CiCalendarDate, CiSquareQuestion } from "react-icons/ci"
import { LiaShippingFastSolid } from "react-icons/lia"
import { AiOutlineDeliveredProcedure } from "react-icons/ai"
import { PiInfoBold } from "react-icons/pi"
import { IoDocumentTextOutline } from "react-icons/io5"
import { useDispatch, useSelector } from "react-redux"
import { onHeadVis } from "../../redux/Purchase.slice"

const VenderDetails:React.FC = () => {
  const dispatch = useDispatch()

  return (
    <div className="flex w-[800px] cursor-pointer overflow-hidden rounded-lg border border-gray-300 bg-gray-50 text-[14px] text-customblack shadow-[rgba(7,_65,_210,_0.1)_0px_9px_30px]">
      <div
        onClick={() => dispatch(onHeadVis(false))}
        className="flex cursor-pointer items-center justify-center bg-[#0073EA] px-1"
      >
        {" "}
        <IoIosArrowBack className="text-[20px] text-white" />
      </div>
      <div className="my-5 mr-5 grow border-r border-r-gray-200 pl-5 pr-0">
        <div className="flex py-2 hover:text-customblue">
          <div className="flex w-2/4">
            {" "}
            <CiCalendarDate className="mr-2 h-[18px] w-[18px] text-[18px]" /> Requierd Date :
          </div>
          <div className="w-2/4 text-[16px]">24-mar-2024 </div>
        </div>
        <div className="flex py-2 hover:text-customblue">
          <div className="flex w-2/4">
            {" "}
            <LiaShippingFastSolid className="mr-2 h-[18px] w-[18px] text-[18px]" />
            Ship To :
          </div>
          <div className="w-2/4">Torronto</div>
        </div>
        <div className="flex py-2 hover:text-customblue">
          <div className="flex w-2/4">
            {" "}
            <CiSquareQuestion className="mr-2 h-[18px] w-[18px] text-[18px]" />
            Requested by :
          </div>
          <div className="w-2/4">Natural calm</div>
        </div>
      </div>

      <div className="my-5 mr-5 grow border-r border-r-gray-200 px-0">
        <div className="flex py-2 hover:text-customblue">
          <div className="flex w-2/4">
            {" "}
            <LiaShippingFastSolid className="mr-2 h-[18px] w-[18px] text-[18px]" />
            Ship Via :{" "}
          </div>
          <div className="w-2/4">TCS</div>
        </div>
        <div className="flex py-2 hover:text-customblue">
          <div className="flex w-2/4">
            {" "}
            <AiOutlineDeliveredProcedure className="mr-2 h-[18px] w-[18px] text-[18px]" />
            Ship ins :
          </div>
          <div className="flex w-2/4">Sapliments</div>
        </div>
        <div className="flex py-2 hover:text-customblue">
          <div className="flex w-2/4">
            <PiInfoBold className="mr-2 h-[18px] w-[18px] text-[18px]" />
            FOB :{" "}
          </div>
          <div className="w-2/4">12355</div>
        </div>
      </div>

      <div className="my-5 grow pr-0">
        <div className="flex py-2 hover:text-customblue">
          <div className="flex w-2/4">
            <CiCalculator2 className="mr-2 h-[18px] w-[18px] text-[18px]" />
            Terms :
          </div>
          <div className="w-2/4">$ 1205.5</div>
        </div>
        <div className="flex py-2 hover:text-customblue">
          <div className="flex w-2/4">
            <IoDocumentTextOutline className="mr-2 h-[18px] w-[18px] text-[18px]" />
            Curruncy :
          </div>
          <div className="w-2/4 text-[16px]">$ 305.5</div>
        </div>
        <div className="flex py-2">
          <div className="w-2/4">Tottal</div>
          <div className="w-2/4">$ 1235.5</div>
        </div>
      </div>
    </div>
  )
}

export default VenderDetails
