import React, { useState, ChangeEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { UpdateSec } from "../../redux/physicalCountSlice";
import { RootState } from "../../../../../../../redux/store";

interface SecLocSelectProps {
  data: string;
  rowData: {
    PHYCOUDET_ID: number;
    [key: string]: any;
  };
  index: number;
}

const SecLocSelect: React.FC<SecLocSelectProps> = ({ data, rowData, index }) => {
  const dispatch = useDispatch();
  const secOptions = useSelector(
    (state: RootState) => state.physicalCount.LocationSecOptions
  );
  const physicalCountForm = useSelector(
    (state: RootState) => state.physicalCount.physicalCountForm[0]
  );

  const [selectedOption, setSelectedOption] = useState<string>(data);

  const handleSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedOption(value);
    const updatePayload = {
      id: rowData.PHYCOUDET_ID,
      bin: value,
      ind: index,
    };
    dispatch(UpdateSec(updatePayload));
  };

  const isDisabled =
    physicalCountForm?.PC_STATUS !== "NEW" &&
    physicalCountForm?.PC_STATUS !== "Initiated";

  return (
    <div className="w-full">
      <form className="w-full">
        <select
          className="bg-gray-50 text-gray-900 text-sm block w-full p-2.5 focus:ring-0 border-transparent focus:border-transparent outline-none focus:outline-none"
          value={selectedOption}
          onChange={handleSelectChange}
          disabled={isDisabled}
        >
          {secOptions.map((sec: string, ind: number) =>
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

export default SecLocSelect;



// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { UpdateSec } from "../../redux/physicalCountSlice";

// const SecLocSelect = ({ data, rowData, index }) => {

//   const dispatch = useDispatch();
//   const secOptions = useSelector(
//     (state) => state.physicalCount.LocationSecOptions
//   );
//   const physicalCountForm = useSelector((state) => state.physicalCount.physicalCountForm[0]);
//   const [selectedOption, setSelectedOption] = useState(data);

//   // Handler function to update selected option
//   const handleSelectChange = (e) => {
//     setSelectedOption(e.target.value);
//     const data = {
//       id: rowData.PHYCOUDET_ID,
//       bin: e.target.value,
//       ind: index,
//     };
//     dispatch(UpdateSec(data));
//   };

//   return (
//     <div className="w-full">
//         <form className="w-full">
//           <select
//             className="bg-gray-50 text-gray-900 text-sm block w-full p-2.5 focus:ring-0 border-transparent focus:border-transparent outline-none focus:outline-none"
//             value={selectedOption} // Set the value of the select element
//             onChange={handleSelectChange} // Handle change event
//             disabled={
//               physicalCountForm.PC_STATUS == "NEW"
//                 ? false
//                 : physicalCountForm.PC_STATUS  == "Initiated"
//                 ? false
//                 : true
//             }
//           >
//             {secOptions.map(
//               (sec, ind) =>
//                 sec !== "FC" && (
//                   <option key={ind} value={sec}>
//                     {sec}
//                   </option>
//                 )
//             )}
//           </select>
//         </form>
//     </div>
//   );
// };

// export default SecLocSelect;
