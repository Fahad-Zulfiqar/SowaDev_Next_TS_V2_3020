import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { UpdateSubSec } from "../../redux/TransferSlice";

interface SecLocSelectProps {
  data: any;
  rowData: any;
  index: number;
  id: number;
}

const SecLocSelect: React.FC<SecLocSelectProps> = ({ data, rowData, index, id }) => {
  const dispatch = useDispatch();
  const secOptions = useSelector((state: any) => state.TransferSlice.LocationSecOptions[index]);
  const [selectedOption, setSelectedOption] = useState(data);

  const subData = useSelector((state: any) => state.TransferSlice.subData[0]);

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(e.target.value);
    const binData = {
      ind: index,
      PId: rowData.INVTRA_ID,
      sec: e.target.value,
      RId: rowData.INVTRADET_ID,
    };
    dispatch(UpdateSubSec(binData));
  };

  return (
    <div className="w-full">
      <form className="w-full">
        <select
          className="bg-gray-50 text-gray-900 text-sm block w-full p-2.5 focus:ring-0 border-transparent focus:border-transparent outline-none focus:outline-none"
          value={selectedOption}
          onChange={handleSelectChange}
          disabled={subData?.form[0]?.TRANSFER_STATUS === "NEW" ? false : true}
        >
          <option value="">Select</option>
          {secOptions?.map((sec: string, ind: number) =>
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