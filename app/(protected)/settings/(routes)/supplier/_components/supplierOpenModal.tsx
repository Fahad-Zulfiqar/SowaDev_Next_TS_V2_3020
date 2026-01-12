"use client";

import React, { useState } from "react";
import { GrExpand } from "react-icons/gr";
// import { openForm } from "../redux/supplierSlice";
import { useDispatch } from "react-redux";
import useApiFetch from "../../../../../../customHook/useApiFetch";

interface OpenModalProps {
  index: {
    PAYTER_ID: number | string;
    [key: string]: any; // In case there are more fields
  };
}

const OpenModal: React.FC<OpenModalProps> = ({ index }) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [error, sendRequest] = useApiFetch();
  const dispatch = useDispatch();

  const handleOpenModal = () => {
    console.log("open modal clicked", index.PAYTER_ID);
    setIsModalOpen(true);
    // dispatch(openForm(index.PAYTER_ID));
  };

  return (
    <div className="ml-2">
        <div onClick={handleOpenModal} className=" hidden items-center mr-2  group-hover:flex cursor-pointer "><GrExpand className="mr-2" />Open</div>
    </div>
  );
};

export default OpenModal;



// "use client";

// import React, { useState , useEffect } from "react";


// import { GrExpand } from "react-icons/gr";

// import { openForm } from "../redux/supplierSlice";
// import { useSelector, useDispatch } from "react-redux";
// import useApiFetch from "../../../../../../customHook/useApiFetch";


// const OpenModal = ({index}) => {
//     const [isModalOpen, setIsModalOpen] = useState(false);
//   let [error, sendRequest] = useApiFetch();
 
//   // console.log('check index in table' , index);

//   // console.log('get purchase in apply buuton' , dataDetails);


//   const dispatch = useDispatch();
//   // console.log('modall index' , index);
//   const handleOpenModal = () => {
//     console.log("open modal clicked",index.PAYTER_ID)
//     setIsModalOpen(true);
//     dispatch(openForm(index.PAYTER_ID));
//   };
  
  

 
//   return (
//     <div className="ml-2">
//         <div onClick={handleOpenModal} className=" hidden items-center mr-2  group-hover:flex cursor-pointer "><GrExpand className="mr-2" />Open</div>
//     </div>
//   )
// }

// export default OpenModal