import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { UpdateRow } from "../../redux/CycleCountSlice";
import { UpdateRow } from "../../redux/CycleCountSlice";
// Define types for props
interface RowLocSelectProps {
  data: any; // Define a more specific type if possible
  rowData: {
    PHYCOUDET_ID: string;
  };
  index: number;
}

const RowLocSelect: React.FC<RowLocSelectProps> = ({ data, rowData, index }) => {
  const dispatch = useDispatch();
  
  const rowOptions = useSelector(
    (state: any) => state.CycleCountSlice.LocationRowOptions
  );
  const CycleCountForm = useSelector((state: any) => state.CycleCountSlice.CycleCountForm[0]);
  const [selectedOption, setSelectedOption] = useState<string>(data);

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(e.target.value);
    const updateData = {
      id: rowData.PHYCOUDET_ID,
      bin: e.target.value,
      ind: index,
    };
    dispatch(UpdateRow(updateData));
  };

  return (
    <div className="w-full">
      <form className="w-full">
        <select
          className="bg-gray-50 text-gray-900 text-sm block w-full p-2.5 focus:ring-0 border-transparent focus:border-transparent outline-none focus:outline-none"
          value={selectedOption} // Set the value of the select element
          onChange={handleSelectChange} // Handle change event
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