import React, { useState } from "react";
import { GrExpand } from "react-icons/gr";
import { useDispatch } from "react-redux";
import { setFormIndex } from "../../_redux/GLGroupSlice";
// import { GlRowData } from "../../../../../../../types/finance/glGroupTypes";

// Define prop types
interface GLGroupActivityProps {
  // rowData: GlRowData
  rowData: any;
  index: number;
}

const GLGroupActivity: React.FC<GLGroupActivityProps> = ({ rowData, index }) => {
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

export default GLGroupActivity;
