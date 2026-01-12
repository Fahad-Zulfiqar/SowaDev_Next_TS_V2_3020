import { CiDeliveryTruck } from "react-icons/ci"
import { GrLocation } from "react-icons/gr"
import { TbCircleDot } from "react-icons/tb"

interface ShopingDetailsProps {
  index: number
}

const ShopingDetails: React.FC<ShopingDetailsProps> = (props) => {
  return (
    <div
      className={`${props.index.toString() !== "0" ? "border-t-[2px]" : ""} flex flex-col overflow-auto md:gap-0 md:py-[10px] lg:gap-[10px] lg:py-[18px] xl:py-[20px] 2xl:py-[22px] lgdesktop:py-[24px]`}
    >
      <div className="flex items-start justify-between text-sm">
        <div className="flex flex-row items-start gap-2">
          <div className="flex h-[37px] w-[37px] items-center justify-center rounded-lg bg-sky-500 md:h-[25px] md:w-[25px] lg:h-[30px] lg:w-[30px] xl:h-[30px] xl:w-[30px] 2xl:h-[40px] 2xl:w-[40px] lgdesktop:h-[50px] lgdesktop:w-[50px]">
            <CiDeliveryTruck className="h-[20px] w-[20px] font-bold text-white 2xl:h-[35px] 2xl:w-[35px] lgdesktop:h-[45px] lgdesktop:w-[45px]" />
          </div>
          <div className=" ">
            <div className="font-medium text-gray-400 md:text-[8px] lg:text-[10px] xl:text-[16px] 2xl:text-[18px] lgdesktop:text-xl">
              Hector Container Hotel
            </div>

            <div className="font-semibold md:text-[6px] lg:text-[8px] xl:text-[10px] 2xl:text-[12px] lgdesktop:text-[14px]">
              # S236373827
            </div>
          </div>
        </div>
        <span className="text-xs font-bold md:text-[8px] lg:text-[10px] xl:text-[12px] 2xl:text-[14px] lgdesktop:text-xl">
          Canada Port
        </span>
      </div>

      <div className="relative flex flex-col items-start md:gap-1 lg:gap-2 xl:gap-3 2xl:gap-4">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center rounded-full border border-gray-500 md:h-[20px] md:w-[20px] lg:h-[25px] lg:w-[25px] xl:h-[30px] xl:w-[30px] 2xl:h-[35px] 2xl:w-[35px] lgdesktop:h-[40px] lgdesktop:w-[40px]">
            <TbCircleDot className="text-red-900" />
          </div>
          <div className="flex flex-col text-xs md:text-[9px] lg:text-[11px] xl:text-[13px] 2xl:text-[15px] lgdesktop:text-xl">
            <p className="m-0 font-medium text-gray-400">Messina Harbor</p>
            <small className="font-semibold"># S8288219192</small>
          </div>
        </div>
        <div className="flex flex-col gap-4"></div>
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center rounded-full border border-gray-500 md:h-[20px] md:w-[20px] lg:h-[25px] lg:w-[25px] xl:h-[30px] xl:w-[30px] 2xl:h-[35px] 2xl:w-[35px] lgdesktop:h-[40px] lgdesktop:w-[40px]">
            <GrLocation className="text-gray-400" />
          </div>
          <div className="2xl:text-15px flex flex-col text-xs md:text-[9px] lg:text-[11px] xl:text-[13px] lgdesktop:text-xl">
            <p className="m-0 font-medium text-gray-400">ICS 3 Box | $14.96</p>
            <small className="font-semibold"># S2363738273</small>
          </div>
        </div>
        {/* <div
            className="absolute bg-gray-500"
            style={{
              width: "0.5px",
            //   height: "calc(100% - 20px)",
              top: "37%",
              left: "5%",
              bottom: '37%',
              transform: "translateX(-50%)",
            }}
          ></div> */}
      </div>
    </div>
  )
}

export default ShopingDetails
