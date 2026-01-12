// import React, { useState } from "react";
// import { CgProfile } from "react-icons/cg";
// import { GrExpand, GrHomeRounded } from "react-icons/gr";
// import { setFormIndex } from "../../_redux/PeriodSlice";
// import { useDispatch } from "react-redux";
// import { PeriodActivityProps } from "../../types/periodTypes";

// const PeriodActivity = ({  index }:PeriodActivityProps) => {
//   const [isDrawer, setIsDrawer] = useState(false);
//   const dispatch = useDispatch();
//   const handleOpenModal = () => {
//     dispatch(setFormIndex(index));
//   };
//   return (
//     <div className="ml-2">
//       <div
//         onClick={handleOpenModal}
//         className="hidden items-center mr-2 group-hover:flex cursor-pointer"
//       >
//         <GrExpand className="mr-2" />
// open
//       </div>
//     </div>
//   );
// };

// export default PeriodActivity;
import React from "react";
import { GrExpand } from "react-icons/gr";
import { useDispatch } from "react-redux";
import { setFormIndex } from "../../_redux/PeriodSlice";
import { PeriodActivityProps } from "../../types/periodTypes";

const PeriodActivity = ({ index }: PeriodActivityProps) => {
  const dispatch = useDispatch();

  const handleOpenModal = () => {
    // Set form index (opens drawer + modal automatically)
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

export default PeriodActivity;
