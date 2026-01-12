import React, { useState, ReactNode } from "react";
import { StockTooltipProps, priorityColors, statusColors } from "../../../../../../types/stock/StockState";


const StockTooltip: React.FC<StockTooltipProps> = ({ content, children }) => {
  const [isTooltipVisible, setTooltipVisible] = useState(false);

  const priorities = Object.keys(priorityColors);
  const statuses = Object.keys(statusColors);

  const showPriority = priorities.includes(content);
  const showStatus = statuses.includes(content);

  return (
    <div className="group relative">
      {isTooltipVisible && (
        <div className="absolute z-10 bg-white text-black w-[170px] p-4 rounded-md text-sm shadow-lg mt-8">
          {showPriority && (
            <div>
              {priorities.map((priority, i) => (
                <div
                  key={i}
                  className={`cursor-pointer ${priorityColors[priority]} my-2 p-1 w-full shadow-md text-white text-center`}
                >
                  <p>{priority}</p>
                </div>
              ))}
            </div>
          )}

          {showStatus && (
            <div>
              {statuses.map((status, i) => (
                <div
                  key={i}
                  className={`cursor-pointer ${statusColors[status]} my-2 p-1 w-full shadow-md text-white text-center`}
                >
                  <p>{status}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div
        className="inline-block cursor-pointer"
        onClick={() => setTooltipVisible(!isTooltipVisible)}
      >
        {children}
      </div>
    </div>
  );
};

export default StockTooltip;
