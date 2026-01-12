import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
// import {
//   UpdateSec,
//   UpdateSubSec,
//   readyGridPayLoad,
//   setRefresh,
// } from "../../redux/CycleCountSlice";
import {
  UpdateSec,
  UpdateSubSec,
  readyGridPayLoad,
  setRefresh,
} from "../../redux/CycleCountSlice"
import { PhysicalCount } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import useApiFetch from "../../../../../../../customHook/useApiFetch";

// Define types for props
interface SecLocSelectProps {
  data: string; // Replace 'string' with the actual type if known
  rowData: {
    PHYCOU_ID: string;
    PHYCOUDET_ID: string;
  };
  index: number;
  id: string;
}

const SecLocSelect: React.FC<SecLocSelectProps> = ({ data, rowData, index, id }) => {
  const dispatch = useDispatch();
  const secOptions = useSelector((state: any) => state.CycleCountSlice.LocationSecOptions); // Replace 'any' with the actual type if known
  const [selectedOption, setSelectedOption] = useState<string>(data);
  const [isSend, setIsSend] = useState<boolean>(false);
  let [error, sendRequest] = useApiFetch();

  const payload = useSelector((state: any) => state.CycleCountSlice.subPayload); // Replace 'any' with the actual type if known
  const CycleCountForm = useSelector((state: any) => state.CycleCountSlice.CycleCountForm[0]); // Replace 'any' with the actual type if known

  const token: string | null = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const getDetail = (data: { CODE: string }) => {
    if (data.CODE === "SUCCESS") {
      dispatch(setRefresh(true));
    }
  };

  const getForm = (data: { CODE: string }) => {
    if (data.CODE === "SUCCESS") {
      sendRequest?.(
        PhysicalCount.PostPhysicalCountDetail,
        "POST",
        payload.detailPayload,
        getDetail,
        token === null ? undefined : (token as unknown as null | undefined)
      );
    }
  };
  
  useEffect(() => {
    if (isSend) {
      sendRequest?.(
        PhysicalCount.PostPhysicalCount,
        "POST",
        payload.formPayload,
        getForm,
        token === null ? undefined : (token as unknown as null | undefined)
      );
    }
  }, [isSend]);
    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(e.target.value);
    const binData = {
      PId: rowData.PHYCOU_ID,
      bin: e.target.value,
      RId: rowData.PHYCOUDET_ID,
    };
    dispatch(UpdateSubSec(binData));
    dispatch(readyGridPayLoad({ id: id }));
    setIsSend(true);
  };

  return (
    <div className="w-full">
      <form className="w-full">
        <select
          className="bg-gray-50 text-gray-900 text-sm block w-full p-2.5 focus:ring-0 border-transparent focus:border-transparent outline-none focus:outline-none"
          value={selectedOption} // Set the value of the select element
          onChange={handleSelectChange} // Handle change event
          disabled={
            CycleCountForm?.PC_STATUS === "NEW"
              ? false
              : CycleCountForm?.PC_STATUS === "Initiated"
              ? false
              : true
          }
        >
          {secOptions.map(
            (sec: string, ind: number) =>
              sec !== "FC" && (
                <option key={ind} value={sec}>
                  {sec}
                </option>
              )
          )}
        </select>
      </form>
    </div>
  );
};

export default SecLocSelect; 