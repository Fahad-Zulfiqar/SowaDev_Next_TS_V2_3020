import React, { useState } from "react";
import { GrExpand } from "react-icons/gr";
import { useDispatch } from "react-redux";
import { setFormIndex } from "../../../_redux/productGroupsSlice";

interface ProductGroupsActivityProps {
  rowData: any;
  index: number;
}

const ProductGroupsActivity: React.FC<ProductGroupsActivityProps> = ({ rowData, index }) => {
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

export default ProductGroupsActivity;



// import React, { useState } from "react";
// import { CgProfile } from "react-icons/cg";
// import { GrExpand, GrHomeRounded } from "react-icons/gr";
// import { setFormIndex } from "../../../_redux/productGroupsSlice";
// import { useDispatch } from "react-redux";

// const ProductGroupsActivity = ({ rowData, index }) => {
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

// export default ProductGroupsActivity;
