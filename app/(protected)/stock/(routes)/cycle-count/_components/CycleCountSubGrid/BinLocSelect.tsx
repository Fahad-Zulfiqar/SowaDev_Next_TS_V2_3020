import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { UpdateSubBin, readyGridPayLoad, setRefresh } from "../../redux/CycleCountSlice";
import { UpdateSubBin, readyGridPayLoad, setRefresh } from "../../redux/CycleCountSlice"
import { PhysicalCount } from './../../../../../../../components/misc/pureComponents/constants/apiConstant';
import useApiFetch from "../../../../../../../customHook/useApiFetch";

interface BinLocSelectProps {
  data: string; 
  rowData: {
    PHYCOUDET_ID: string; // Assuming this is the ID for the row
    PHYCOD_ID: string; // Assuming this is the ID for the row
  };
  index: number; // Index of the row
  id: string; // Assuming this is the ID for the bin
}

const BinLocSelect: React.FC<BinLocSelectProps> = ({ data, rowData, index, id }) => {
  const dispatch = useDispatch();
  const binOptions = useSelector((state: any) => state.CycleCountSlice.LocationBinOptions); // Define a more specific type if possible
  const [selectedOption, setSelectedOption] = useState<string>(data); // Set initial state to the passed data
  const [isSend, setIsSend] = useState<boolean>(false);
  let [error, sendRequest] = useApiFetch();

  const payload = useSelector((state: any) => state.CycleCountSlice.subPayload);
  const CycleCountForm = useSelector((state: any) => state.CycleCountSlice.CycleCountForm[0]);

  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const getDetail = (data: any) => {
    if (data.CODE === "SUCCESS") {
      dispatch(setRefresh(true));
    }
  };

  const getForm = (data: any) => {
    if (data.CODE === "SUCCESS" && sendRequest) {
      sendRequest(
        PhysicalCount.PostPhysicalCountDetail,
        "POST",
        payload.detailPayload,
        getDetail,
        token as null | undefined
      );    }
  };
  
  useEffect(() => {
    if (isSend && sendRequest) {
      sendRequest(
        PhysicalCount.PostPhysicalCountDetail,
        "POST",
        payload.detailPayload,
        getDetail,
        token as null | undefined
      );
        }
  }, [isSend, sendRequest]);  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(e.target.value);
    const binData = {
      PId: rowData.PHYCOUDET_ID,
      bin: e.target.value,
      RId: rowData.PHYCOUDET_ID,
    };
    dispatch(UpdateSubBin(binData));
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
            CycleCountForm.PC_STATUS === "NEW" || CycleCountForm.PC_STATUS === "Initiated"
              ? false
              : true
          }
        >
          {binOptions.map((sec: string, ind: number) => (
            sec !== "FC" && (
              <option key={ind} value={sec}>
                {sec}
              </option>
            )
          ))}
        </select>
      </form>
    </div>
  );
};

export default BinLocSelect;
