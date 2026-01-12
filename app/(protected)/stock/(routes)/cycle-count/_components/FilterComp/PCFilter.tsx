import React, { useState, useRef, useEffect } from "react";
import { useSelector } from "react-redux";
import { FcCalendar } from "react-icons/fc";
import DatePicker from './../../../../../../../components/misc/pureComponents/textinput/newDatePicker/DatePicker';
import OptionSelector from './../../../../../../../components/misc/pureComponents/optionselector/OptionSelector';

interface PCFilterProps {
  filterState: {
    Ln: string;
    Df: string;
    Dt: string;
    Cn: string;
    Cs: string;
    Wi: string;
    Wn: string;
  };
  setFilterState: React.Dispatch<React.SetStateAction<any>>; // Replace 'any' with the actual type if known
  reset: boolean;
  setReset: React.Dispatch<React.SetStateAction<boolean>>;
}

const PCFilter: React.FC<PCFilterProps> = ({ filterState, setFilterState, reset, setReset }) => {
  const [statusArr] = useState([
    { option: "New" },
    { option: "initiated" },
    { option: "Assigned" },
    { option: "Complete" },
    { option: "Void" },
  ]);
  const [isDate, setIsDate] = useState<string>("");
  const [isDatePicker, setIsDatePicker] = useState<boolean>(false);
  const [isDate2, setIsDate2] = useState<string>("");
  const [isDatePicker2, setIsDatePicker2] = useState<boolean>(false);

  const PCList = useSelector((state: any) => state.CycleCountSlice.PCList); // Replace 'any' with the actual type if known
  const wareHouseList = useSelector((state: any) => state.CycleCountSlice.wareHouse); // Replace 'any' with the actual type if known

  const dropdownRef = useRef(null);

  useEffect(() => {
    if (reset) {
      const newState = {
        ...filterState,
        Ln: "",
        Df: "",
        Dt: "",
        Cn: "",
        Cs: "",
        Wi: "",
        Wn: "",
      };
      setFilterState(newState);
      setReset(false);
    }
  }, [reset]);

  const setChange = (value: string) => {
    const newState = { ...filterState, Cn: value };
    setFilterState(newState);
  };

  const setChangeP = (value: string) => {
    const newState = { ...filterState, Ln: value };
    setFilterState(newState);
  };

  const setChangeSt = (value: string) => {
    const newState = { ...filterState, Cs: value };
    setFilterState(newState);
  };

  const setChangeSp = (value: string) => {
    const warId = wareHouseList.find((item: { WAREHOUSE: string; WAR_ID: string }) => item.WAREHOUSE === value)?.WAR_ID || "";    const newState = { ...filterState, Wn: warId, Wi: value };
    setFilterState(newState);
  };

  const handleOnFocus = () => {};

  const handleOnBlur = () => {};

  const onDateAdd = () => {
    setIsDatePicker(!isDatePicker);
  };

  const onDateChange = (date: string) => {
    setIsDate(date);
    const newState = { ...filterState, Df: date };
    setFilterState(newState);
  };

  const onDateAdd2 = () => {
    setIsDatePicker2(!isDatePicker2);
  };

  const onDateChange2 = (date: string) => {
    setIsDate2(date);
    const newState = { ...filterState, Dt: date };
    setFilterState(newState);
  };

  return (
    <div className="grid grid-cols-3 gap-4 pb-12">
      <div className="  flex justify-between items-center text-customblack hover:bg-slate-10 mt-2 border border-[#d0d4e4]  ">
        <OptionSelector
          list={PCList}
          onChangeFun={setChange}
          selectedItem={filterState?.Cn}
          listName="Select PC#"
          propertyName={"PC_NUMBER"}
        />
      </div>

      <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 border border-[#d0d4e4]  ">
        <OptionSelector
          list={statusArr}
          onChangeFun={setChangeSt}
          selectedItem={filterState?.Cs}
          listName="Select status"
          propertyName={"option"}
        />
      </div>

      <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 border border-[#d0d4e4] ">
        <OptionSelector
          list={[]}
          onChangeFun={setChangeP}
          selectedItem={filterState?.Ln}
          listName="Select Lot#"
          propertyName={"Lot_NUMBER"}
        />
      </div>

      <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 border border-[#d0d4e4]  ">
        <OptionSelector
          list={wareHouseList}
          onChangeFun={setChangeSp}
          selectedItem={filterState?.Wi}
          listName="Select warehouse"
          propertyName={"WAREHOUSE"}
        />
      </div>
      <div className="flex gap-2 justify-between">
        <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 border border-[#d0d4e4]  ">
          <div
            id="date"
            className="text-customblack px-2 border-0 h-full "
            onClick={onDateAdd}
          >
            <div className="flex justify-between items-center w-full gap-4 h-full">
              <span>{isDate ? isDate : "Order date from"}</span>
              <FcCalendar />
            </div>
          </div>
          {isDatePicker && (
            <div className="absolute z-[100]">
              <DatePicker
                onDateChange={onDateChange}
                setIsDatePicker={setIsDatePicker}
                setPastYears={0}
              />
            </div>
          )}
        </div>
        <div className="  flex justify-between items-center text-customblack hover:bg-slate-100 mt-2 border border-[#d0d4e4] overflow-hidden ">
          <div
            id="date"
            className="text-customblack px-2  border-0 h-full"
            onClick={onDateAdd2}
          >
            <div className="flex justify-between items-center w-full gap-4 h-full">
              <span>{isDate2 ? isDate2 : "Order date to"}</span>
              <FcCalendar />
            </div>
          </div>
          {isDatePicker2 && (
            <div className="absolute z-[100]">
              <DatePicker
                onDateChange={onDateChange2}
                setIsDatePicker={setIsDatePicker2}
                setPastYears={0}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PCFilter;
