import React, { useState } from "react";
import { GrExpand } from "react-icons/gr";
import { useDispatch } from "react-redux";
import { setFormIndex } from "../../_redux/ShipingConfigSlice";

interface Props {
  rowData: any; // You can replace `any` with a proper interface if known
  index: number;
}

const ShippingConfigActivityLog: React.FC<Props> = ({ rowData, index }) => {
  const [isDrawer, setIsDrawer] = useState(false);
  const dispatch = useDispatch();

  const handleOpenModal = (index:any) => {
    dispatch(setFormIndex(index));
  };

  return (
    <div className="ml-2">
      <div
        onClick={handleOpenModal}
        className="hidden items-center mr-2 group-hover:flex cursor-pointer"
      >
        <GrExpand className="mr-2" />
        Open
      </div>
    </div>
  );
};

export default ShippingConfigActivityLog;



// import React, { useState } from "react";
// import { CgProfile } from "react-icons/cg";
// import { GrExpand, GrHomeRounded } from "react-icons/gr";
// import { setFormIndex } from "../../_redux/ShipingConfigSlice";
// import { useDispatch } from "react-redux";

// //  export default function  ShippingConfigActivityLog ({ rowData, index })  {
// //   const [isDrawer, setIsDrawer] = useState(false);
// //   const dispatch = useDispatch();
// //   const handleOpenModal = () => {
// //     dispatch(setFormIndex(index));
// //   };
// //   return (
// //     <div className="ml-2">
// //       <div
// //         onClick={handleOpenModal}
// //         className=" hidden items-center mr-2  group-hover:flex cursor-pointer "
// //       >
// //         <GrExpand className="mr-2" />
// //         Activity
// //       </div>
// //     </div>
// //   );
// // };




// export default function ShippingConfigActivityLog({ rowData, index }) {
//   const [isDrawer, setIsDrawer] = useState(false);
//     const dispatch = useDispatch();
//     const handleOpenModal = () => {
//       dispatch(setFormIndex(index));
//     };
//   return (
//     <div className="ml-2">
//      <div
//             onClick={handleOpenModal}
//             className=" hidden items-center mr-2  group-hover:flex cursor-pointer "
//           >
//             <GrExpand className="mr-2" />
//             Activity
//           </div>
//         </div>
//   )
// }

