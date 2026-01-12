import React, { useState } from "react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import DropdownMenu from "../../../../../../../components/misc/pureComponents/buttons/DropdownMenu";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { Transfer } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import TransferReportLeft from "./reportFormComponent/TransferReportLeft";
import TransferReportRight from "./reportFormComponent/TransferReportRight";
// Define the props interface for the component
interface ReportFormProps {
  pdfModal: boolean;
  setPdfModal: (value: boolean) => void;
  pdf: { title: string; pdfUrl: string } | null;
  setPdf: (value: { title: string; pdfUrl: string } | null) => void;
  onClose: () => void;
}
interface TransferReportLeftProps {
  transferNum: string;
  setTransferNum: (value: string) => void;
  status: string;
  setStatus: (value: string) => void;
  warehouseFrom: string;
  setWarehouseFrom: (value: string) => void;
  dateFrom: string | null;
  setDateFrom: (value: string | null) => void; 
}
const ReportForm: React.FC<ReportFormProps> = ({
  pdfModal,
  setPdfModal,
  pdf,
  setPdf,
  onClose,
  
}) => {
  const [isHeader, setIsHeader] = useState<boolean>(true);
  const [sku, setSku] = useState<string>("");
  const [lot, setLot] = useState<string>("");
  const [warehouseTo, setWarehouseTo] = useState<string>("");
  const [transferNum, setTransferNum] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [warehouseFrom, setWarehouseFrom] = useState<string>("");
  const [dateFrom, setDateFrom] = useState<string>("");
  const [dateTo, setDateTo] = useState<string>("");
  const token =
    typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const [error, sendRequest] = useApiFetch();

  const ReportPayload = {
    data: {
      LOT_NUMBER: lot,
      PART_DETAILS: sku,
      TRANSFER_DATE_FROM: dateFrom,
      TRANSFER_DATE_TO: dateTo,
      TRANSFER_NUMBER: transferNum,
      TRANSFER_STATUS: status,
      WAR_ID_FROM: warehouseFrom,
      WAR_ID_TO: warehouseTo,
    },
    action: "InventoryWeb",
    method: "GetInvTransferListPDFReport",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  const convertToPdf = (bytes: string): string => {
    const binaryString = atob(bytes);
    const byteArray = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      byteArray[i] = binaryString.charCodeAt(i);
    }
    const blob = new Blob([byteArray], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    return url;
  };

  const handleGetReportData = (data: { CODE: string; bytes?: string; Result?: string }) => {
    if (data?.CODE === "SUCCESS") {
      if (data.bytes) {
        const url = convertToPdf(data.bytes);
        setPdf({ title: data?.Result || "Report", pdfUrl: url });
        setPdfModal(true);
        onClose();
      } else {
        alert("Failed to open file");
      }
    }
  };

  const handleGenerateReport = () => {
    sendRequest(
      Transfer?.GetInvTransferListPDFReport,
      "POST",
      ReportPayload,
      handleGetReportData,
      token
    );
  };

  return (
    <div>
      <div
        className="flex flex-col relative lgdesktop:w-[100%] desktop:w-[100%] laptop:w-[100%] tablet:w-[100%] rounded-md bg-white"
      >
        <div className="py-2">
        <DropdownMenu
  options={[]} 
  Icon={null} 
  label="Generate"
  handleClick={handleGenerateReport}
  setIsOpen={() => {}} 
  isOpen={false} 
/>        </div>

        <div className="py-1 w-full bg-gray-100"></div>
        <div className="h-[98%] overflow-x-auto">
          <div>
            <div className="ml-1 my-4">
              <button
                className="poppins flex gap-2 text-[16px] text-[#4ade80] leading-[27px] font-medium items-center"
                onClick={() => setIsHeader(!isHeader)}
              >
                {isHeader ? (
                  <IoIosArrowUp className="text-[15px] text-[#4ade80] leading-[27px] font-medium" />
                ) : (
                  <IoIosArrowDown className="text-[15px] text-[#4ade80] leading-[27px] font-medium" />
                )}
                Header
              </button>
            </div>
            {isHeader && (
              <div className="ml-2">
                <div className="flex flex-col lg:flex-row px-1 mr-2 gap-4">
                  <div className="w-full lg:w-1/2">
                  <TransferReportLeft
  transferNum={transferNum}
  setTransferNum={setTransferNum}
  status={status}
  setStatus={setStatus}
  warehouseFrom={warehouseFrom}
  setWarehouseFrom={setWarehouseFrom}
  dateFrom={dateFrom}
  setDateFrom={(value: string | null) => {
    if (value === null) {
      setDateFrom(""); 
    } else {
      setDateFrom(value);
    }
  }}
/>                  </div>
                  <div className="w-full lg:w-1/2">
                  <TransferReportRight
  sku={sku}
  setSku={setSku}
  lot={lot}
  setLot={setLot}
  warehouseTo={warehouseTo}
  setWarehouseTo={setWarehouseTo}
  dateTo={dateTo}
  setDateTo={(value: string | null) => {
    if (value === null) {
      setDateTo(""); 
    } else {
      setDateTo(value);
    }
  }}
/>                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportForm;