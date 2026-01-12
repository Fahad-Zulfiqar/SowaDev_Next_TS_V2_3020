// import React, { useState } from "react";
// import { RiDeleteBin6Line } from "react-icons/ri";
// import { TfiMoreAlt } from "react-icons/tfi";
// import { useSelector, useDispatch } from "react-redux";
// import { setKitSubGrid, updateKitSubGrid } from "../redux/pmSlice";

// const PMGridMoreOption = ({ index, rowData, data }) => {
//   const kitSubGrid = useSelector((state) => state.pmSlices.kitSubGrid);
//   const dispatch = useDispatch();
//   const [isOpen, setIsOpen] = useState(false);
//   // console.log("index , rowData , data: ", index, rowData, data);
//   const togglePopover = () => {
//     setIsOpen(!isOpen);
//   };

//   const handleDelete = () => {
//     const itemToDelete = kitSubGrid[index];
//     if (
//       itemToDelete &&
//       (itemToDelete.KIT_ID == null || itemToDelete.avl_qty == "")
//     ) {
//       const updatedArr = kitSubGrid.filter((_, key) => index !== key);
//       dispatch(setKitSubGrid(updatedArr));
//       setIsOpen(false);
//     } else {
//       setIsOpen(false);
//     }
//   };

//   return (
//     <div className="size-full relative">
//       <div className={`px-[10px] bg-white flex justify-center items-center`}>
//         <span
//           onClick={togglePopover}
//           className={`${isOpen == false && "bg-transparent"} ${
//             isOpen ? "bg-[#cce5ff]" : "hover:bg-[#dcdfec]"
//           } p-1 cursor-pointer rounded-md`}
//         >
//           <TfiMoreAlt
//             className={`text-[14px] ${isOpen == false && "text-transparent"} ${
//               isOpen ? "text-customblack" : "group-hover:text-customblack"
//             }`}
//           />
//         </span>
//       </div>
//       {isOpen && (
//         <div
//           className="absolute -right-[260px] -top-[25px] mt-2 w-[260px] bg-white border border-gray-300 
//                rounded-lg shadow-lg z-50"
//         >
//           <div className="p-4">
//             <div
//               className="items-center mr-2 text-customblack text-[14px] flex cursor-pointer p-1 hover:bg-gray-100 rounded-md w-full"
//               onClick={handleDelete}
//             >
//               <RiDeleteBin6Line className="mr-3 text-[16px]" />
//               Delete
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default PMGridMoreOption;

import React, { useState, useEffect, useRef } from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { TfiMoreAlt } from "react-icons/tfi";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../../../../redux/store";
import { setKitSubGrid } from "../redux/pmSlice";

// Type definitions for props
interface PMGridMoreOptionProps {
  index: number;
  rowData: Record<string, any>;
  data: Record<string, any>;
}

// Optional: Type for kitSubGrid item
interface KitSubGridItem {
  KIT_ID: string | null;
  avl_qty: string;
  [key: string]: any; // in case there are more keys
}

const PMGridMoreOption: React.FC<PMGridMoreOptionProps> = ({
  index,
  rowData,
  data,
}) => {
  const kitSubGrid = useSelector(
    (state: RootState) => state.pmSlices.kitSubGrid
  ) as KitSubGridItem[];

  const dispatch = useDispatch();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  const togglePopover = () => {
    setIsOpen((prev) => !prev);
  };

  const handleDelete = () => {
    const itemToDelete = kitSubGrid?.[index];
    if (
      itemToDelete &&
      (itemToDelete.KIT_ID === null || itemToDelete.avl_qty === "")
    ) {
      const updatedArr = kitSubGrid.filter((_, key) => index !== key);
      dispatch(setKitSubGrid(updatedArr));
    }
    setIsOpen(false);
  };

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="size-full relative">
      <div className="px-[10px] bg-white flex justify-center items-center">
        <span
          onClick={togglePopover}
          className={`${
            isOpen ? "bg-[#cce5ff]" : "hover:bg-[#dcdfec]"
          } p-1 cursor-pointer rounded-md`}
        >
          <TfiMoreAlt
            className={`text-[14px] ${
              isOpen ? "text-customblack" : "text-transparent group-hover:text-customblack"
            }`}
          />
        </span>
      </div>

      {isOpen && (
        <div
          ref={popoverRef}
          className="absolute -right-[260px] -top-[25px] mt-2 w-[260px] bg-white border border-gray-300 
               rounded-lg shadow-lg z-50"
        >
          <div className="p-4">
            <div
              className="items-center mr-2 text-customblack text-[14px] flex cursor-pointer p-1 hover:bg-gray-100 rounded-md w-full"
              onClick={handleDelete}
            >
              <RiDeleteBin6Line className="mr-3 text-[16px]" />
              Delete
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PMGridMoreOption;
