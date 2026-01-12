import React, { useState, ReactNode } from "react";

interface TooltipStatusProps {
  content?: string;
  children: ReactNode;
  statusClick: (val: string) => void;
}

const TooltipStatus: React.FC<TooltipStatusProps> = ({ content, children, statusClick }) => {
  const [isTooltipVisible, setTooltipVisible] = useState<boolean>(false);
  const [selectValue, setSelectValue] = useState<string | undefined>();

  const onSelect = (val: string) => {
    console.log("clicked", val);
    setSelectValue(val);
    statusClick(val);
    setTooltipVisible(false);
  };

  return (
    <div className="group relative">
      {isTooltipVisible && (
        <div className="absolute z-10 mt-8 w-[170px] rounded-md bg-white p-4 text-sm text-black shadow-lg">
          <div>
            <div className="my-2 w-full cursor-pointer bg-green-400 p-1 text-center text-white shadow-md">
              <p onClick={() => onSelect("Y")}>Active</p>
            </div>

            <div className="my-2 w-full cursor-pointer bg-red-400 p-1 text-center text-white shadow-md">
              <p onClick={() => onSelect("N")}>Inactive</p>
            </div>
          </div>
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

export default TooltipStatus;



// import React, { useState } from "react"

// const TooltipStatus = ({ content, children, statusClick }) => {
//   const [isTooltipVisible, setTooltipVisible] = useState(false)
//   const [periority, setPeriority] = useState(["", "Medium", "Low"])
//   const [selectValue, setSelectValue] = useState()

//   const onSelect = (val) => {
//     console.log("cliced", val)
//     setSelectValue(val)
//     statusClick(val)
//     setTooltipVisible(false)
//   }
//   //   console.log("this is log" , content);
//   return (
//     <div className="group relative">
//       {isTooltipVisible && (
//         <div className="absolute z-10 mt-8 w-[170px] rounded-md bg-white p-4 text-sm text-black shadow-lg">
//           <div>
//             <div className={`my-2 w-full cursor-pointer bg-green-400 p-1 text-center text-white shadow-md`}>
//               <p onClick={() => onSelect("Y")}>Active</p>
//             </div>

//             <div className={`my-2 w-full cursor-pointer bg-red-400 p-1 text-center text-white shadow-md`}>
//               <p onClick={() => onSelect("N")}>inctive</p>
//             </div>
//           </div>
//         </div>
//       )}
//       <div
//         className="inline-block cursor-pointer"
//         onClick={() => setTooltipVisible(!isTooltipVisible)}
//         // onDoubleClick={() => setTooltipVisible(false)}
//       >
//         {children}
//       </div>
//     </div>
//   )
// }

// export default TooltipStatus
