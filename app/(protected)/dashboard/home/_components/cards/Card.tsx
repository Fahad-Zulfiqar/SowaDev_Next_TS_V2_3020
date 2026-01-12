import React from "react"
import LineChart from "../chart/LineChart"
import BarChart from "../chart/BarChart"
// bg-[#f6d5d9]

interface CardProps {
  title: string
  change: string
  chart: "lineChart" | "barChart"
  activeQty: string
  amount: string | number
  [key: string]: any
}

const Card: React.FC<CardProps> = ({ title, change, chart, activeQty, amount, ...props }) => {
  return (
    <div
      className={`w-[28%] rounded-md shadow-lg md:h-[17.7vw] md:w-[28%] md:text-[12px] lg:h-[17.7vw] lg:w-[28%] xl:h-[17.7vw] xl:w-[28%] 2xl:h-[17.7vw] 2xl:w-[28%] lgdesktop:h-[17.3vw] lgdesktop:w-[29%] lgdesktop:p-[10px]`}
    >
      <div className="flex h-full flex-col items-start justify-between md:px-[10px] md:py-[13px] lg:px-[30px] lg:py-[20px]">
        <div className="flex flex-col">
          <p className="font-bold text-sky-600 md:text-[14px] lg:text-lg xl:text-xl 2xl:text-2xl lgdesktop:text-3xl">
            {title}
          </p>
          <span className="text-xs text-gray-400 lg:text-xs xl:text-sm 2xl:text-lg lgdesktop:text-lg">{activeQty}</span>
        </div>
        {chart === "lineChart" ? <LineChart /> : <BarChart />}
        <div className="flex flex-col">
          <p className="text-sm font-semibold text-gray-800">
            <span className="text-sm font-semibold lg:text-2xl xl:text-2xl 2xl:text-3xl lgdesktop:text-5xl">$</span>
            <span className="font-semibold md:text-2xl lg:text-4xl xl:text-4xl 2xl:text-[55px] lgdesktop:text-6xl">
              {amount}
            </span>
            <span className="text-sm font-semibold lg:text-sm xl:text-sm lgdesktop:text-3xl">+</span>
          </p>
          <span className="text-xs font-semibold md:text-[10px] lg:text-sm xl:text-sm 2xl:text-[16px] lgdesktop:text-lg">
            {change} this Week
          </span>
        </div>
      </div>
    </div>
  )
}

export default Card
