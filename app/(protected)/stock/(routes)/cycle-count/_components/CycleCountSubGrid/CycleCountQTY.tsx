import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { UpdateQty, UpdateSubQty, readyGridPayLoad } from "../../redux/CycleCountSlice";
import { UpdateQty, UpdateSubQty, readyGridPayLoad }  from "../../redux/CycleCountSlice"
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { PhysicalCount } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import Modal from "../../../../../../../components/misc/pureComponents/modal/Modal";

// Define types for props
interface CycleCountQTYProps {
  rowData: {
    PHYCOU_ID: string; // Assuming this is the ID for the row
    COUNT_QTY: number; // Assuming this is the quantity for the row
    PHYCODET_ID: string; // Assuming this is the ID for the row
  };
  index: number; // Index of the row
  id: string; // Assuming this is the ID for the bin
  obj?: any; // Optional prop, replace with actual type if known
}

const CycleCountQTY: React.FC<CycleCountQTYProps> = ({ rowData, index, id, obj }) => {
  const focRef = useRef<HTMLInputElement | null>(null);
  const dispatch = useDispatch();
  const [eMessage, setEMessage] = useState<string>("");
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false);
  const [isSend, setIsSend] = useState<boolean>(false);
  let [error, sendRequest] = useApiFetch();

  const payload = useSelector((state: any) => state.CycleCountSlice.subPayload);
  const CycleCountForm = useSelector((state: any) => state.CycleCountSlice.CycleCountForm[0]);

  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const getDetail = (data: any) => {
    if (data.CODE === "SUCCESS") {
      // dispatch(setRefresh(true));
    }
  };

  const getForm = (data: any) => {
    if (data.CODE === "SUCCESS" && sendRequest) {
      sendRequest(
        PhysicalCount.PostPhysicalCountDetail,
        "POST",
        payload.detailPayload,
        getDetail,
        (token ?? undefined) as null | undefined
      );
    }
  };
  
  useEffect(() => {
    if (isSend && sendRequest) {
      sendRequest(
        PhysicalCount.PostPhysicalCount,
        "POST",
        payload.formPayload,
        getForm,
        (token ?? undefined) as null | undefined
      );
    }
  }, [isSend, sendRequest]);
    const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const data = {
      PId: rowData.PHYCOU_ID,
      bin: e.target.value,
      RId: rowData.PHYCODET_ID,
      ind: index,
    };
    dispatch(UpdateSubQty(data));
  };

  const OnBlurApi = () => {
    if (rowData.COUNT_QTY !== 0) {
      dispatch(readyGridPayLoad({ id: id }));
      setIsSend(true);
    } else {
      setEMessage("Count must be greater than 0");
      setIsErrorMessage(true);
    }
  };

  return (
    <div className={`w-full flex items-center bg-[#E1EFF2] px-[3px] justify-center`}>
      <input
        className="w-full outline-none text-center bg-white py-[3px]"
        type="number"
        onChange={onChange}
        value={rowData.COUNT_QTY}
        onBlur={OnBlurApi}
        disabled={
          CycleCountForm.PC_STATUS === "NEW"
            ? false
            : CycleCountForm.PC_STATUS === "Initiated"
            ? false
            : true
        }
        ref={focRef}
        onDoubleClick={(e) => (e.target as HTMLInputElement).select()}
      />
      {isEMessage && (
        <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />
      )}
    </div>
  );
};

export default CycleCountQTY; 