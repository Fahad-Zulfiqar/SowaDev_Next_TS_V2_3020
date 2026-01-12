import React, { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../../../../../redux/store";

const RowTo: React.FC<{ rowData: any }> = ({ rowData }) => {
    console.log('shelf', rowData?.SHELF)
  const [curValue, setCurValue] = useState(rowData?.SHELF);
  const rowOptions = useSelector((state: RootState) => state.pmSlices.rowOptions);
  const locationOptions = useSelector((state: RootState) => state.pmSlices.locationOptions);
  const handleChange = (event: any) => {
    setCurValue(event.target.value);
    let locId = locationOptions?.find(
      (loc) =>
        loc.SECTION === rowData?.SECTION_TO &&
        loc.ROW === event.target.value &&
        loc.BIN === rowData?.BIN_TO
    )?.WARSTOLOC_ID;
  };

  const textStyle = {
    appearance: "auto",
  };

  return (
    <div className=" flex items-center justify-center gap-3 w-full">
      {rowOptions?.length == 1 ? (
        <span className="text-[14px] text-customblack flex items-center justify-center w-full">{rowData?.SHELF}</span>
      ) : (
        <select
          className=" outline-none flex items-center w-full text-center  "
          style={textStyle as any}
          value={curValue}
          onChange={handleChange}
        >
          {rowOptions?.map((elem) => {
            return (
              <option className="w-full" value={elem}>
                {elem}
              </option>
            );
          })}
        </select>
      )}
    </div>
  );
};

export default RowTo;
