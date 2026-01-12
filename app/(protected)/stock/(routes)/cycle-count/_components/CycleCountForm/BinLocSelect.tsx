import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
// import { UpdateBin } from "../../redux/CycleCountSlice";
import { UpdateBin } from "../../redux/CycleCountSlice";
// Define types for props
interface BinLocSelectProps {
  data: string; // Assuming data is a string representing the selected bin
  rowData: {
    PHYCOUDET_ID: string; // Assuming this is the ID for the row
  };
  index: number; // Index of the row
}

const BinLocSelect: React.FC<BinLocSelectProps> = ({ data, rowData, index }) => {
  const dispatch = useDispatch();
  const binOptions = useSelector((state: any) => state.CycleCountSlice.LocationBinOptions); // Define a more specific type if possible
  const CycleCountForm = useSelector((state: any) => state.CycleCountSlice.CycleCountForm[0]);
  const [selectedOption, setSelectedOption] = useState<string>(data); // Set initial state to the passed data

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(e.target.value);
    const payload = {
      id: rowData.PHYCOUDET_ID,
      bin: e.target.value,
      ind: index,
    };
    dispatch(UpdateBin(payload));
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
))}        </select>
      </form>
    </div>
  );
};

export default BinLocSelect; 