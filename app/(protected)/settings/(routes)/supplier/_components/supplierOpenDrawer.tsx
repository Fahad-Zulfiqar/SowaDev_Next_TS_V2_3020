"use client";

import React, { useState, useEffect } from "react";
import { GrExpand } from "react-icons/gr";
// import CustomModal from "../../../../../../components/misc/custommodal/CustomModal";
import CustomModal from "../../../../../../components/misc/pureComponents/custommodal/CustomModal";
// import { openForm, setcloseModall } from "../redux/supplierSlice";
import { useSelector, useDispatch } from "react-redux";
import useApiFetch from "../../../../../../customHook/useApiFetch";
import { GoHome } from "react-icons/go";
import PaymentTermForm from "./supplierForm";
import { RootState } from "../../../../../../redux/store";

interface OpenDrawerProps {
  index: number;
}

const OpenDrawer: React.FC<OpenDrawerProps> = ({ index }) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [error, sendRequest] = useApiFetch();

  const data = useSelector((state: RootState) => state.PurchaseSlices.postPurchaseOrder);
  const closeModall = useSelector((state: RootState) => state.PurchaseSlices.closeModall);
  const dataDetails = useSelector((state: RootState) => state.PurchaseSlices.postPurchaseDetail);

  const apiUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrder`;
  const apiUrlDetails = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrderDetails`;

  const payload = {
    data: data[0],
    action: "InventoryWeb",
    method: "PostPurchaseOrder",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  const payloadDetails = {
    data: dataDetails,
    action: "InventoryWeb",
    method: "PostPurchaseOrder",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  const token = localStorage.getItem("tokenSession") || "";

  const dispatch = useDispatch();

  const handleOpenModal = () => {
    setIsModalOpen(true);
    // dispatch(openForm(index));
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const getAllTask = (data: any) => {
    // dispatch(setLotList(data.Result))
  };

  const getProdectDetailRes = (data: any) => {
    console.log("check response", data);
  };

  const handleApply = () => {
    console.log("Apply is chulling");
    sendRequest(apiUrl, "POST", payload, getAllTask, token);
    sendRequest(apiUrlDetails, "POST", payloadDetails, getProdectDetailRes, token);
    setIsModalOpen(false);
  };

  useEffect(() => {
    if (closeModall === true) {
      setIsModalOpen(false);
      // dispatch(setcloseModall(false));
    }
  }, [closeModall, dispatch]);

  const tabs = [
    {
      icon: <GoHome />,
      label: "Details",
      content: <PaymentTermForm  />,
    },
    {
      label: "Conversation",
      content: <div>Content for Conversation</div>,
    },
    {
      label: "Files",
      content: <div>Content for Files</div>,
    },
    {
      label: "Activity",
      content: <div>Content for Activity</div>,
    },
  ];

  return (
    <div className="ml-2">
      <div onClick={handleOpenModal} className="hidden items-center mr-2 group-hover:flex cursor-pointer">
        <GrExpand className="mr-2" />
        Open
      </div>
      <CustomModal
        tabs={tabs}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onClickApply={handleApply}
        heading="Supplier" number={""} date={""}      />
    </div>
  );
};

export default OpenDrawer;




// "use client";

// import React, { useState , useEffect } from "react";


// import { GrExpand } from "react-icons/gr";
// import CustomModal from "../../../../../../components/misc/custommodal/CustomModal";
// import { openForm } from "../redux/supplierSlice";
// import { useSelector, useDispatch } from "react-redux";
// import useApiFetch from "../../../../../../customHook/useApiFetch";
// import {setcloseModall} from "../redux/supplierSlice";
// import { GoHome } from "react-icons/go";
// import  PaymentTermForm from  './supplierForm'
// const OpenDrawer = ({index}) => {
//     const [isModalOpen, setIsModalOpen] = useState(false);
//   let [error, sendRequest] = useApiFetch();
 
//   const data = useSelector((state) => state.PurchaseSlices.postPurchaseOrder);
//   const closeModall = useSelector((state) => state.PurchaseSlices.closeModall);
//   const dataDetails = useSelector(
//     (state) => state.PurchaseSlices.postPurchaseDetail
//   );

//   // console.log('get purchase in apply buuton' , dataDetails);

//   const apiUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrder`;
//   const apiUrlDetails = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/PostPurchaseOrderDetails`;

//   const payload = {
//     data: data[0],
//     action: "InventoryWeb",
//     method: "PostPurchaseOrder",
//     username: "admin",
//     type: "rpc",
//     tid: "144",
//   };

//   const payloadDetails = {
//     data: dataDetails,
//     action: "InventoryWeb",
//     method: "PostPurchaseOrder",
//     username: "admin",
//     type: "rpc",
//     tid: "144",
//   };

//   const token = localStorage.getItem("tokenSession");

//   const dispatch = useDispatch();
//   // console.log('modall index' , index);
//   const handleOpenModal = () => {
//     setIsModalOpen(true);
//     dispatch(openForm(index));
//   };
//   const handleCloseModal = () => {
//     setIsModalOpen(false);
//   };
// console.log('Drawer',index)
//   const tabs = [
//     {
//       icon: <GoHome />,
//       label: "Details",
//       content: (
      
//           <PaymentTermForm  data={index} />
       
//       ),
//     },
//     {
      
//       label: 'Conversation',
//       content: <div>Content for Conversation</div>,
//     },
//     {
      
//       label: 'Files',
//       content: <div>Content for Files</div>,
//     },
//     {
      
//       label: 'Activity',
//       content: <div>Content for Activity</div>,
//     },
//   ];

//   const getAllTask = (data) => {
//     // dispatch(setLotList(data.Result))
//   };

//   const getProdectDetailRes = (data) => {
//     console.log("check response", data);
//   };
//   const handleApply = () => {
//     console.log("Apply is chulling");
//     sendRequest(apiUrl, "POST", payload, getAllTask, token);
//     sendRequest(
//       apiUrlDetails,
//       "POST",
//       payloadDetails,
//       getProdectDetailRes,
//       token
//     );

//     setIsModalOpen(false);
//   };

//   useEffect(()=>{
//     if(closeModall == true){
//       setIsModalOpen(false);
//       dispatch(setcloseModall(false))
//     }
//   },[closeModall])
//   return (
//     <div className="ml-2">
//         <div   onClick={handleOpenModal} className=" hidden items-center mr-2  group-hover:flex cursor-pointer "><GrExpand className="mr-2" />Open</div>
//         <CustomModal
//         tabs={tabs}
//         isOpen={isModalOpen}
//         onClose={handleCloseModal}
//         onClickApply={handleApply}
//         heading="Supplier"
//       />
//     </div>
//   )
// }

// export default OpenDrawer