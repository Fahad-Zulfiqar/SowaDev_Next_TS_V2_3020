import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  IoIosArrowDown,
  IoIosRemoveCircleOutline,
  IoMdCheckmarkCircleOutline,
} from "react-icons/io";
import { MdOutlineFileDownloadDone } from "react-icons/md";
import { AiOutlineIssuesClose } from "react-icons/ai";
import Modal from '../../../../../../../components/misc/pureComponents/modal/Modal';
import PdfModal from '../../../../../../../components/misc/pureComponents/modal/PdfModal';
import useApiFetch from '../../../../../../../customHook/useApiFetch';
import { PhysicalCount } from '../../../../../../../components/misc/pureComponents/constants/apiConstant';
import VoidNotes from "../../../../../../../components/misc/pureComponents/modal/VoidNotes";

// Define props type
interface FormBtnDropdownProps {
  onApply: () => void;
  onVoid: (notes: string) => void;
}

interface VoidNotesProps {
  setOpen: any;
  heading: any;
  onVoid: any;
  notes: string; // Add the notes prop to the VoidNotesProps interface
}
const FormBtnDropdown: React.FC<FormBtnDropdownProps> = ({ onApply, onVoid }) => {
  let [error, sendRequest] = useApiFetch();
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const cancelButtonRef = useRef<HTMLButtonElement | null>(null);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isVoid, setIsVoid] = useState<boolean>(false);
  const [pdf, setPdf] = useState<{ title?: string; pdfUrl?: string }>({});
  const [pdfModal, setPdfModal] = useState<boolean>(false);
  const [notes, setNotes] = useState<string>("");

  const CycleCountForm = useSelector((state: any) => state.CycleCountSlice.CycleCountForm[0]);

  const handleIsOpen = () => {
    setIsOpen(!isOpen);
  };

  const accessToken =
    typeof localStorage !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;

  const payloadPdf = {
    data: {
      PHYCOU_ID: CycleCountForm?.PHYCOU_ID,
      OFFSET: "+5:00",
    },
    action: "InventoryWeb",
    method: "PreliminaryPhysicalCountPDFReport",
    username: CycleCountForm?.PREPARED_BY || "admin",
    type: "rpc",
    tid: "144",
  };

  const convertToPdf = (bytes: string) => {
    const binaryString = atob(bytes);
    const byteArray = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      byteArray[i] = binaryString.charCodeAt(i);
    }
    const blob = new Blob([byteArray], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    return url;
  };

  const getPdfData = (data: any) => {
    setIsOpen(false);
    if (data?.CODE === "SUCCESS") {
      if (data.bytes) {
        let url = convertToPdf(data.bytes);
        setPdf({ title: "Cycle Count Report", pdfUrl: url });
        setPdfModal(true);
      } else {
        alert("Failed to open file");
      }
    }
  };
  

  const PhysicalCount = {
    GetPhysicalCount: "GetPhysicalCount",
    GetPhysicalCountDetails: "GetPhysicalCountDetails",
    GetPhysicalCountNumber: "GetPhysicalCountNumber",
    GetPhysicalCountList: "GetPhysicalCountList",
    GetPhysicalCountFilterSearch: "GetPhysicalCountFilterSearch",
    PostPhysicalCount: "PostPhysicalCount",
    PhysicalCountPDFReport: "PhysicalCountPDFReport",
    GetUserList: "GetUserList"
  };
  
  if (sendRequest) {
    sendRequest(
      PhysicalCount.PhysicalCountPDFReport,
      "POST",
      payloadPdf,
      getPdfData,
       accessToken,
    );
  }       const voidModal = () => {
    onVoid(notes);
    setIsVoid(true);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <div className="mr-3 ml-2 flex pl-3 w-[120px] justify-between rounded-md bg-cyan-400 hover:bg-cyan-500">
        <div
          className="flex text-white grow text-[14px] items-center border-r border-r-gray-500 py-2 align-middle"
          onClick={onApply}
        >
          <span className="font-medium cursor-pointer">
            Apply
          </span>
        </div>
        <div
          className="text-white flex items-center px-2 cursor-pointer"
          onClick={handleIsOpen}
        >
          <IoIosArrowDown className="text-[18px]" />
        </div>
      </div>

      {isOpen && (
        <div className="absolute mt-2 w-[200px] bg-white border border-gray-300 rounded-[4px] shadow-lg z-50 left-[60px]">
          <div className="cursor-pointer my-2 gap-4 justify-left items-center py-1 pl-2 w-full text-customblack hover:bg-customLightGray text-center flex" onClick={voidModal}>
            <IoIosRemoveCircleOutline />
            Void
          </div>
        </div>
      )}
{isVoid && (
  <VoidNotes
    setOpen={setIsVoid}
    heading={"Cycle Count"}
    onVoid={onVoid}
  />
)}   {pdfModal && (
        <PdfModal
          setPdf={setPdf}
          pdf={pdf}
          setPdfModal={setPdfModal}
          pdfModal={pdfModal}
        />
      )}
    </div>
  );
};

export default FormBtnDropdown; 