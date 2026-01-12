import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateSubGridRow } from "../../../redux/stockSlice";
import { RootState } from '../../../../../../../../redux/store';
// import { RowLocSelectProps } from "../../../../../../../../types/stock/StockState";

interface RowLocSelectProps {
  data: string; // current selected value
  rowData: {
    INVSTODET_ID: string | number; // based on how it's used in the dispatch
    // include other properties of rowData if they're used elsewhere
  };
  index: number; // index used in the dispatch
}

const RowLocSelect:React.FC<RowLocSelectProps> = ({ data, rowData, index }) => {
  const dispatch = useDispatch();
  const SelectedWarid = useSelector((state:RootState) => state.stockSlices.SelectedWarid);
  const secOptions = useSelector(
    (state:RootState) => state.stockSlices.LocationSecOptions
  );
  const rowOptions = useSelector(
    (state:RootState) => state.stockSlices.LocationRowOptions
  );
  const [selectedOption, setSelectedOption] = useState(
    data ? data : (rowOptions.length === 1 ? rowOptions[0] : "")
  );
  const stockOrderFormDataId = useSelector(
    (state:RootState) => state.stockSlices.stockOrderFormDataId
  );

  // const subData = useSelector((state) => state.stockSlices.subData);
  // const subDataObj = subData.find((item) => item.id === id);
  // const product = subDataObj.product.find((item) => item.INVSTODET_ID === rowId);

  // Handler function to update selected option
  const handleSelectChange = (e:React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(e.target.value);
    dispatch(updateSubGridRow({SOId: stockOrderFormDataId, SPId: rowData.INVSTODET_ID, row: e.target.value, index: index}))
  };

  return (
    <div className="w-full">
      {SelectedWarid.WAR_ID != 2190 && <form className="w-full">
        <select
          className="bg-gray-50 text-gray-900 text-sm block w-full p-2.5 focus:ring-0 border-transparent focus:border-transparent outline-none focus:outline-none"
          value={selectedOption} // Set the value of the select element
          onChange={handleSelectChange} // Handle change event
        >
          {rowOptions.length > 1 && <option value="">Select Row</option>}
          {rowOptions.map(
            (sec, index) =>
              sec !== "FC" && (
                <option key={index} value={sec}>
                  {sec}
                </option>
              )
          )}
        </select>
      </form>
      }
    </div>
  );
};

export default RowLocSelect;
