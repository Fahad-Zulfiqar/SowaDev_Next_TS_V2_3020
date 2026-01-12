import React, { ChangeEvent, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { UpdateRow } from "../../redux/physicalCountSlice";
import { RootState } from '../../../../../../../redux/store'; // Replace with actual RootState path

interface RowLocSelectProps {
  data: string;
  rowData: {
    PHYCOUDET_ID: string;
    [key: string]: any;
  };
  index: number;
}

const RowLocSelect: React.FC<RowLocSelectProps> = ({ data, rowData, index }) => {
  const dispatch = useDispatch();

  const rowOptions = useSelector(
    (state: RootState) => state.physicalCount.LocationRowOptions as string[]
  );
  
  const physicalCountForm = useSelector(
    (state: RootState) => state.physicalCount.physicalCountForm[0]
  );

  const [selectedOption, setSelectedOption] = useState<string>(data);

  const handleSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = e.target.value;
    setSelectedOption(selectedValue);

    const payload = {
      id: rowData.PHYCOUDET_ID,
      bin: selectedValue,
      ind: index,
    };

    dispatch(UpdateRow(payload));
  };

  const isDisabled =
    physicalCountForm?.PC_STATUS === "NEW" || physicalCountForm?.PC_STATUS === "Initiated"
      ? false
      : true;

  return (
    <div className="w-full">
      <form className="w-full">
        <select
          className="bg-gray-50 text-gray-900 text-sm block w-full p-2.5 focus:ring-0 border-transparent focus:border-transparent outline-none focus:outline-none"
          value={selectedOption}
          onChange={handleSelectChange}
          disabled={isDisabled}
        >
          {rowOptions.map(
            (sec, ind) =>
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



// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { UpdateRow } from "../../redux/physicalCountSlice";

// const RowLocSelect = ({ data, rowData, index }) => {
//   const dispatch = useDispatch();
  
//   const rowOptions = useSelector(
//     (state) => state.physicalCount.LocationRowOptions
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
//     dispatch(UpdateRow(data));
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
//           {rowOptions.map(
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

// export default RowLocSelect;
