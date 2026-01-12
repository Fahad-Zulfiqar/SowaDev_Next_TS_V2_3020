"use client";

import React, { useState, useEffect } from "react";
import RightDrawer from "../grid/TaxRightDrawer";
import { GoHome } from "react-icons/go";
import { BiMessageRoundedAdd } from "react-icons/bi";
import CustomModal from "../../../../../../../components/misc/pureComponents/custommodal/CustomModal";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import ConversationTab from "./ConversationTab";
import FileTab from "./FileTab";
import { useDispatch, useSelector } from "react-redux";
import { openForm } from "../../redux/taxSlice";
interface PaymentTermFormModallProps {
  index: any;
}

interface Tab {
  label: string;
  content: React.JSX.Element;
  icon?: React.JSX.Element;
}

const PaymentTermFormModall: React.FC<PaymentTermFormModallProps> = ({ index }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, sendRequest] = useApiFetch();

  const data = useSelector((state: any) => state.PurchaseSlices.postPurchaseOrder);
  const closeModall = useSelector((state: any) => state.PurchaseSlices.closeModall);
  const dataDetails = useSelector((state: any) => state.PurchaseSlices.postPurchaseDetail);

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

  const token = localStorage.getItem("tokenSession");

  const dispatch = useDispatch();

  const handleOpenModal = () => {
    setIsModalOpen(true);
    dispatch(openForm(index));
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const tabs: Tab[] = [
    {
      icon: <GoHome />,
      label: "Update",
      content: <ConversationTab data={index} />,
    },
    {
      icon: <BiMessageRoundedAdd />,
      label: "File",
      content: <FileTab data={index} />,
    },
    {
      icon: <BiMessageRoundedAdd />,
      label: "Activity",
      content: <div>Activity content</div>,
    },
  ];  const getAllTask = (data: any) => {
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
  const setcloseModall = (value: boolean) => {
    return { type: 'SET_CLOSE_MODAL', payload: value };
  };

  useEffect(() => {
    if (closeModall === true) {
      setIsModalOpen(false);
      dispatch(setcloseModall(false));
    }
  }, [closeModall, dispatch]);

  const [isDrawer, setIsDrawer] = useState(false);

  const handleOpenDrawer = () => {
    setIsDrawer(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawer(false);
  };

  return (
    <div className="">
      <BiMessageRoundedAdd
        onClick={handleOpenDrawer}
        className="text-[22px] text-[#676879] hover:text-[#579BFC]"
      />
{/* <RightDrawer
  isOpen={isDrawer}
  onClose={handleCloseDrawer}
  title={index?.TAX_ID}
  tabs={tabs}
/> */}
<CustomModal
  tabs={tabs as any}
  isOpen={isModalOpen}
  onClose={handleCloseModal}
  onClickApply={handleApply}
  heading="Purchase Order"
  number={index?.PO_NUMBER}
  date={index?.DATE}
/>    </div>
  );
};

export default PaymentTermFormModall;