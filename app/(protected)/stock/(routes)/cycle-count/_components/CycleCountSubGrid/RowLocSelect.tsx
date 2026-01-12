import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { UpdateRow, UpdateSubRow, readyGridPayLoad, setRefresh } from "../../redux/CycleCountSlice";
import { UpdateRow, UpdateSubRow, readyGridPayLoad, setRefresh }  from "../../redux/CycleCountSlice"
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { PhysicalCount } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";

// Define types for props
interface RowLocSelectProps {
  data: string; // Replace 'string' with the actual type if known
  rowData: {
    PHYCOU_ID: string;
    PHYCOUDET_ID: string;
  };
  index: number;
  id: string;
}

const RowLocSelect: React.FC<RowLocSelectProps> = ({ data, rowData, index, id }) => {
  const dispatch = useDispatch();
  
  const rowOptions = useSelector((state: any) => state.CycleCountSlice.LocationRowOptions); // Replace 'any' with the actual type if known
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
        token as null | undefined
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
        token as null | undefined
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
    dispatch(UpdateSubRow(binData));
    dispatch(readyGridPayLoad({ id: id }));
    setIsSend(true);
  };

  return (
    <div className="w-full">
      <form className="w-full">
        <select
          className="bg-gray-50 text-gray-900 text-sm block w-full p-2.5 focus:ring-0 border-transparent focus:border-transparent outline-none focus:outline-none"
          value={selectedOption}
          onChange={handleSelectChange}
          disabled={
            CycleCountForm.PC_STATUS === "NEW"
              ? false
              : CycleCountForm.PC_STATUS === "Initiated"
              ? false
              : true
          }
        >
          {rowOptions.map(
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

export default RowLocSelect; 