import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSubPayload } from "../redux/TransferSlice";
import {
  UpdateSubVoidNotes,
  readyGridPayLoad,
  readySubGridPayLoad,
  readySubGridVoidPayLoad,
  setAssignDrawer,
  // setPhysicalCountDetails,
  // setPhysicalCountForm,
  setRefresh,
  updateVoid,
} from "../redux/TransferSlice";
import {
  PhysicalCount,
  Transfer,
} from "../../../../../../components/misc/pureComponents/constants/apiConstant";
import useApiFetch from "../../../../../../customHook/useApiFetch";
import PdfModal from "../../../../../../components/misc/pureComponents/modal/PdfModal";
import VoidNotes from "../../../../../../components/misc/pureComponents/modal/VoidNotes";

interface TransferMainActionProps {
  rowData: {
    INVTRA_ID?: string;
  };
  data: string;
  obj?: any;
  id?: string;
}

interface FinalizedPayloadType {
  data: {
    INVTRA_ID?: string;
    USE_ID: string;
  };
  action: string;
  method: string;
  username: string;
  type: string;
  tid: string;
}

const TransferMainAction: React.FC<TransferMainActionProps> = ({
  rowData,
  data,
  obj,
  id,
}) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;
  const dispatch = useDispatch();
  const [error, sendRequest] = useApiFetch();
  const [isTooltipVisible, setTooltipVisible] = useState<boolean>(false);
  const [pdf, setPdf] = useState<Record<string, any>>({});
  const [pdfModal, setPdfModal] = useState<boolean>(false);
  const [isVoid, setIsVoid] = useState<boolean>(false);
  const cancelButtonRef = useRef<HTMLButtonElement | null>(null);
  const [isSend, setIsSend] = useState<boolean>(false);
  const [voidFlag, setVoidFlag] = useState<boolean>(false);

  const payload = useSelector((state: any) => state.TransferSlice.subPayload);
  const voidPayload = useSelector((state: any) => state.TransferSlice.voidPayload);

  const onSubmit = () => {
    setTooltipVisible(!isTooltipVisible);
  };

  const onVoidModal = () => {
    setIsVoid(true);
    setTooltipVisible(false);
  };

  const FinalizedPayload: FinalizedPayloadType = {
    data: {
      INVTRA_ID: rowData?.INVTRA_ID,
      USE_ID: "2694",
    },
    action: "InventoryWeb",
    method: "PostTransferFinalized",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  const handleFinalized = (data: { CODE: string }) => {
    setTooltipVisible(false);
    dispatch(setRefresh(true));
    if (data.CODE === "SUCCESS") {
      dispatch(setSubPayload({ id: rowData?.INVTRA_ID }));    }
  };
    const getDetail = (data: { CODE: string }) => {
    if (data.CODE === "SUCCESS") {
      if (!voidFlag) {
        sendRequest(
          Transfer.PostTransferFinalized,
          "POST",
          FinalizedPayload,
          handleFinalized,
          token
        );
      }
    }
    if (voidFlag) {
      dispatch(setRefresh(true));
      setTooltipVisible(false);
      dispatch(setSubPayload({ id: rowData?.INVTRA_ID }));    }
  };

  const getForm = (data: { CODE: string }) => {
    if (data.CODE === "SUCCESS") {
      sendRequest(
        Transfer.PostInventoryTransferDetails,
        "POST",
        payload?.detailPayload || voidPayload?.detailPayload,
        getDetail,
        token
      );
    }
  };

  useEffect(() => {
    if (isSend) {
      sendRequest(
        Transfer.PostInventoryTransfer,
        "POST",
        payload?.formPayload || voidPayload?.formPayload,
        getForm,
        token
      );
    }
  }, [isSend]);

  const handleFinalize = () => {
    dispatch(readyGridPayLoad({ id: rowData?.INVTRA_ID }));
    setIsSend(true);
  };

  const onVoid = (notes: string) => {
    const data = {
      PId: rowData?.INVTRA_ID,
      notes: notes,
    };
    dispatch(UpdateSubVoidNotes(data));
    dispatch(readySubGridVoidPayLoad({ id: rowData?.INVTRA_ID }));
    setIsSend(true);
    setVoidFlag(true);
  };

  return (
    <div className="size-full relative">
      <button
        onClick={() => onSubmit()}
        className={`w-full h-full flex items-center cursor-pointer justify-center ${
          data === "NEW" ? "bg-yellow-700" : "bg-green-500"
        } `}
      >
        <p className="text-[14px] leading-normal  line-clamp-1 text-white">
          {data === "NEW" ? "Finalize" : "Completed"}
        </p>
      </button>
      {isTooltipVisible && data === "NEW" && (
        <div className="absolute z-[112] text-white  bg-white w-full p-1 text-sm shadow-lg rounded">
          {data === "NEW" && (
            <div
              onClick={() => handleFinalize()}
              className={` cursor-pointer bg-cyan-700`}
            >
              <p className="p-1 w-full m-1">Finalize</p>
            </div>
          )}
          {data === "NEW" && (
            <div
              onClick={() => onVoidModal()}
              className={` cursor-pointer bg-[#ea1b1b] rounded`}
            >
              <p className="p-1 w-full m-1">Void</p>
            </div>
          )}
        </div>
      )}
{isVoid && (
  <VoidNotes
    setOpen={setIsVoid}
    heading={"Transfer"}
    onVoid={onVoid}
  />
)}
    </div>
  );
};

export default TransferMainAction;