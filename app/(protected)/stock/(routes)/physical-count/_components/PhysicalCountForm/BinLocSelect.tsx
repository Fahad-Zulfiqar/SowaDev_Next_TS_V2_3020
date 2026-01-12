import React, { useState, ChangeEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../../../../redux/store"; // Adjust path to your store
import { UpdateBin } from "../../redux/physicalCountSlice";

// Define types for the props
interface BinLocSelectProps {
  data: string; // Assuming 'data' is a string for the selected option
  rowData: {
    PHYCOUDET_ID: string; // Adjust type of PHYCOUDET_ID as necessary
  };
  index: number;
}

const BinLocSelect: React.FC<BinLocSelectProps> = ({ data, rowData, index }) => {
  const dispatch = useDispatch();
  
  // Typing the Redux state using RootState
  const binOptions = useSelector((state: any) => state.physicalCount.LocationBinOptions);
  const physicalCountForm = useSelector((state: any) => state.physicalCount.physicalCountForm[0]);

  const [selectedOption, setSelectedOption] = useState<string>(data);

  const handleSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const newValue = e.target.value;
    setSelectedOption(newValue);

    const data = {
      id: rowData.PHYCOUDET_ID,
      bin: newValue,
      ind: index,
    };
    dispatch(UpdateBin(data));
  };

  return (
    <div className="w-full">
      <form className="w-full">
        <select
          className="bg-gray-50 text-gray-900 text-sm block w-full p-2.5 focus:ring-0 border-transparent focus:border-transparent outline-none focus:outline-none"
          value={selectedOption} // Set the value of the select element
          onChange={handleSelectChange} // Handle change event
          disabled={
            physicalCountForm.PC_STATUS === "NEW" || physicalCountForm.PC_STATUS === "Initiated"
              ? false
              : true
          }
        >
          {binOptions.map((sec:any, ind:any) =>
            sec !== "FC" ? (
              <option key={ind} value={sec}>
                {sec}
              </option>
            ) : null
          )}
        </select>
      </form>
    </div>
  );
};

export default BinLocSelect;


// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { UpdateBin } from "../../redux/physicalCountSlice";

// const BinLocSelect = ({ data, rowData, index }) => {
//   const dispatch = useDispatch();
//   const binOptions = useSelector(
//     (state) => state.physicalCount.LocationBinOptions
//   );
//   const physicalCountForm = useSelector((state) => state.physicalCount.physicalCountForm[0]);
//   const [selectedOption, setSelectedOption] = useState(data);

//   const handleSelectChange = (e) => {
//     setSelectedOption(e.target.value);
//     const data = {
//       id: rowData.PHYCOUDET_ID,
//       bin: e.target.value,
//       ind: index,
//     };
//     dispatch(UpdateBin(data));
//   };

//   return (
//     <div className="w-full">
//       <form className="w-full">
//         <select
//           className="bg-gray-50 text-gray-900 text-sm block w-full p-2.5 focus:ring-0 border-transparent focus:border-transparent outline-none focus:outline-none"
//           value={selectedOption} // Set the value of the select element
//           onChange={handleSelectChange} // Handle change event
//           disabled={
//             physicalCountForm.PC_STATUS == "NEW"
//               ? false
//               : physicalCountForm.PC_STATUS  == "Initiated"
//               ? false
//               : true
//           }
//         >
//           {binOptions.map(
//             (sec, ind) =>
//               sec !== "FC" && (
//                 <option key={ind} value={sec}>
//                   {sec}
//                 </option>
//               )
//           )}
//         </select>
//       </form>
//     </div>
//   );
// };

// export default BinLocSelect;
