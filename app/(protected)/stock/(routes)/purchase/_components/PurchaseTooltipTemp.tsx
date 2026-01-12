import React, { useState } from "react"

type Priority = "High" | "Medium" | "Low"
type Status = "Working on it" | "Done" | "Stuck" | "initiated" | "issued" | "Ready"
type TooltipContent = Priority | Status

interface TooltipStatusProps {
  content: TooltipContent
  children: React.ReactNode
}

// Constant values outside the component
const PRIORITIES: Priority[] = ["High", "Medium", "Low"]
const STATUSES: Status[] = ["Working on it", "Done", "Stuck", "initiated", "issued", "Ready"]

// Color mapping utility
const getColorClass = (value: Priority | Status): string => {
  const colorMap = {
    High: "bg-orange-600",
    Medium: "bg-blue-400",
    Low: "bg-cyan-400",
    "Working on it": "bg-yellow-400",
    Done: "bg-green-500",
    Stuck: "bg-red-600",
    initiated: "bg-zinc-400",
    issued: "bg-blue-600",
    Ready: "bg-indigo-500",
  }
  return colorMap[value] || ""
}

const TooltipStatus: React.FC<TooltipStatusProps> = ({ content, children }) => {
  const [isTooltipVisible, setTooltipVisible] = useState<boolean>(false)
  //  const [isOpen, setIsOpen] = useState(false);

  // const [periority, setPeriority] = useState<Priority[]>(["High", "Medium", "Low"])
  // const [statusArray, setStatusArray] = useState<Status[]>(["Working on it", "Done", "Stuck", "initiated", "issued", "Ready"])
  // //   // console.log("this is log" , content);

  const isPriority = (value: TooltipContent): value is Priority => {
    return PRIORITIES.includes(value as Priority)
  }

  return (
    <div className="group relative">
      {isTooltipVisible && (
        <div className="absolute z-10 mr-[100px] mt-8 w-[170px] rounded-md bg-white p-4 text-sm text-black shadow-lg">
          <div>
            {isPriority(content) ? (
              <div>
                {PRIORITIES.map((data: Priority, i: number) => {
                  return (
                    <div
                      key={i}
                      className={`cursor-pointer ${data == "High" ? "bg-orange-600" : data == "Medium" ? "bg-blue-400" : data == "Low" ? "bg-cyan-400" : data == "Working on it" ? "bg-yellow-400" : data == "Done" ? "bg-green-500" : data == "Stuck" ? "bg-red-600" : data == "initiated" ? "bg-zinc-400" : data == "issued" ? "bg-blue-600" : data == "Ready" ? "bg-indigo-400" : ""} my-2 w-full p-1 text-center text-white shadow-md`}
                    >
                      <p>{data}</p>
                    </div>
                  )
                })}
              </div>
            ) : (
              ""
            )}
          </div>

          <div>
            {STATUSES.map((status, i: number) => {
              return (
                <div
                  key={i}
                  className={`cursor-pointer ${getColorClass(status)} my-1 w-full rounded p-1 text-center text-white shadow-md`}
                >
                  <p>{status}</p>
                </div>
              )
            })}
          </div>
        </div>
      )}
      <div
        className="inline-block cursor-pointer"
        onClick={() => setTooltipVisible(!isTooltipVisible)}
        aria-expanded={isTooltipVisible}
        aria-haspopup="true"
      >
        {children}
      </div>
    </div>
  )
}

export default TooltipStatus
