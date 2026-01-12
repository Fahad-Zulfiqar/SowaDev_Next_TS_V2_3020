import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { UpdateBin } from '../../redux/TransferSlice';

interface BinLocSelectProps {
  data: any;
  rowData: any;
  index: number;
}

const BinLocSelect: React.FC<BinLocSelectProps> = ({ data, rowData, index }) => {
  const dispatch = useDispatch();
  const binOptions = useSelector((state: any) => state.TransferSlice.LocationBinOptions[index]);
  const TransferForm = useSelector((state: any) => state.TransferSlice.TransferForm[0]);  const [selectedOption, setSelectedOption] = useState(data);

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(e.target.value);
    const data = {
      id: rowData?.INVTRADET_ID,
      bin: e.target.value,
      ind: index,
    };
    dispatch(UpdateBin(data));
  };

  return (
    <div className="w-full flex items-center bg-[#E1EFF2] px-[2px] justify-center">
      <form className="w-full">
        <select
          className="bg-gray-50 text-gray-900 text-sm block w-full p-2.5 focus:ring-0 border-transparent focus:border-transparent outline-none focus:outline-none"
          value={selectedOption}
          onChange={handleSelectChange}
        >
{binOptions?.map((sec: string, ind: number) =>
  sec !== "FC" && (
    <option key={ind} value={sec}>
      {sec}
    </option>
  )
)}        </select>
      </form>
    </div>
  );
};

export default BinLocSelect;