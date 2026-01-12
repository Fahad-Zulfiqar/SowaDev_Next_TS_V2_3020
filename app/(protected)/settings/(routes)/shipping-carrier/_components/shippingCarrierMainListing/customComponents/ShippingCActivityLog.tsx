import React, { useState } from "react";
import { GrExpand } from "react-icons/gr";
import { setFormIndex } from "../../../_redux/shippingCSlice";
import { useDispatch } from "react-redux";

interface ShippingCActivityLogProps {
  rowData: any; // Replace `any` with a specific type if available
  index: number;
}

const ShippingCActivityLog: React.FC<ShippingCActivityLogProps> = ({ rowData, index }) => {
  const [isDrawer, setIsDrawer] = useState<boolean>(false);
  const dispatch = useDispatch();

  const handleOpenModal = () => {
    dispatch(setFormIndex(index));
  };

  return (
    <div className="ml-2">
      <div
        onClick={handleOpenModal}
        className="hidden items-center mr-2 group-hover:flex cursor-pointer"
      >
        <GrExpand className="mr-2" />
        Activity
      </div>
    </div>
  );
};

export default ShippingCActivityLog;




// import React, { useState } from "react";
// import { CgProfile } from "react-icons/cg";
// import { GrExpand, GrHomeRounded } from "react-icons/gr";
// import { setFormIndex } from "../../../_redux/shippingCSlice";
// import { useDispatch } from "react-redux";

// const ShippingCActivityLog = ({ rowData, index }) => {
//   const [isDrawer, setIsDrawer] = useState(false);
//   const dispatch = useDispatch();
//   const handleOpenModal = () => {
//     dispatch(setFormIndex(index));
//   };
//   return (
//     <div className="ml-2">
//       <div
//         onClick={handleOpenModal}
//         className=" hidden items-center mr-2  group-hover:flex cursor-pointer "
//       >
//         <GrExpand className="mr-2" />
//         Activity
//       </div>
//     </div>
//   );
// };

// export default ShippingCActivityLog;
