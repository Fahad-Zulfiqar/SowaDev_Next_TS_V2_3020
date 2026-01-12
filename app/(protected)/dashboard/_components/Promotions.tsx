import React from "react"
import Image from "next/image"
const Promotions:React.FC = () => {
  return (
    <div>
      {/* header header  */}
      <div className="m-auto flex w-[93%] items-center justify-between py-2">
        <div className="flex items-center gap-2">
          <div className="h-[3.2rem] w-[3.2rem] rounded-md border border-gray-500 p-2">
            <img
              width="auto"
              height="auto"
              className=""
              src="/icons/promotion-icon.png"
              alt=""
            />
          </div>
          <div>
            <h1 className="text-xl font-bold">Promotions</h1>
            <p className="font-base bg-green text-[15px]">Total:32</p>
          </div>
        </div>
        <div className="cursor-pointer rounded-lg border bg-gray-50 p-2 text-center">
          <p className="text-blue-600">Show More</p>
        </div>
      </div>
      <div className="m-auto h-[350px] w-[97%] rounded-xl bg-gray-200 shadow-md">
        {/* down rows */}
        <div className="m-auto flex w-[90%] items-center justify-between">
          <div className="my-1 flex w-[100%] items-center justify-between border-b-2 border-gray-300 py-2">
            <div className="flex flex-col">
              <p className="text-base font-bold">test pr</p>
              {/* date */}
              <p className="text-base font-light">2023-12-11 - 2026-12-12</p>
            </div>
            <div>
              <p className="text-base font-bold">10%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Promotions
