import { CiGrid41 } from "react-icons/ci"
import { LiaPlaneSolid, LiaShipSolid } from "react-icons/lia"
import ShopingDetails from "../shopingDetails/ShopingDetails"
import { useState } from "react"

const dummyArr: number[] = [1, 2, 3]

type ViewMode = "shippingQue" | "squareIcon"

const RightSideContent:React.FC = () => {
  const [currButton, setCurrButton] = useState<ViewMode>("shippingQue")

  return (
    <div className="item-start flex flex-col px-[13px] py-[13px] md:pl-[10px] md:pr-[3px] lgdesktop:p-[18px]">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col items-start">
          <p className="m-0 font-semibold md:text-sm 2xl:text-2xl lgdesktop:text-3xl">Shipment History</p>
          <span className="text-sm font-light text-gray-400 md:text-[10px] 2xl:text-[16px] lgdesktop:text-lg">
            59 active shipments
          </span>
        </div>
        <div className="flex items-center justify-between border-b-2">
          <p
            onClick={() => setCurrButton("shippingQue")}
            className={`${currButton === "shippingQue" && "border-b-2 !border-sky-500"} mt-3 border-b-2 border-white p-1 text-sm font-medium 2xl:text-[16px] lgdesktop:text-xl`}
          >
            Shipping Que
          </p>
          <div
            className={`${currButton === "squareIcon" && "border-b-2 !border-sky-500"} mt-2 border-b-2 border-white p-1`}
          >
            <div
              onClick={() => setCurrButton("squareIcon")}
              className={`flex h-[24px] w-[24px] items-center justify-center rounded-sm border-[0.1px] bg-gray-100 lgdesktop:h-[30px] lgdesktop:w-[30px]`}
            >
              <CiGrid41 />
            </div>
          </div>
        </div>
      </div>
      <div>
        {currButton == "shippingQue" &&
          dummyArr.map((item, index: number) => <ShopingDetails key={index} index={index} />)}
        {currButton === "squareIcon" && "Square Icon details"}
      </div>
    </div>
  )
}

export default RightSideContent
