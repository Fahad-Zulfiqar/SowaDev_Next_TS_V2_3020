import React, { useEffect, useState } from "react";
import UseSelect from "../../../../../../../../components/misc/pureComponents/textinput/UseSelect";
import { useSelector } from "react-redux";
import { Administration } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant";
import useApiFetch from "../../../../../../../../customHook/useApiFetch";
import DatePicker from "../../../../../../../../components/misc/pureComponents/textinput/newDatePicker/DatePicker";
import { FcCalendar } from "react-icons/fc";

interface TransferReportRightProps {
  sku: string;
  setSku: (value: string) => void;
  lot: string;
  setLot: (value: string) => void;
  warehouseTo: string;
  setWarehouseTo: (value: string) => void;
  dateTo: string | null;
  setDateTo: (value: string | null) => void;
}

// Define types for Redux state
interface Part {
  PAR_ID: string;
  PAR_CODE: string;
}

interface Warehouse {
  WAR_ID: string;
  WAREHOUSE: string;
}

interface Lot {
  INVPARLOT_ID: string;
  LOT_NUMBER: string;
}

const TransferReportRight: React.FC<TransferReportRightProps> = ({
  sku,
  setSku,
  lot,
  setLot,
  warehouseTo,
  setWarehouseTo,
  dateTo,
  setDateTo,
}) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const [error, sendRequest] = useApiFetch();
  const [resData, setResData] = useState<Lot[]>([]);
  const [isDatePickerT, setIsDatePickerT] = useState<boolean>(false);

  const partList = useSelector(
    (state: { TransferSlice: { partList: Part[] } }) => state.TransferSlice.partList
  );

  const warehouseList = useSelector(
    (state: { TransferSlice: { wareHouse: Warehouse[] } }) =>
      state.TransferSlice.wareHouse
  );

  const lotListPayload = {
    data: {
      PAR_ID: sku,
      SEARCH: "",
      ORDER: "",
      RNUM_FROM: "1",
      RNUM_TO: "100000",
      ACTIVE_FLAG: "Y",
    },
    method: "GetDistinctPartLotList",
    tid: "144",
    type: "rpc",
    username: "admin",
  };

  const handleGetLot = (data: { CODE: string; Result: Lot[] }) => {
    if (data?.CODE === "SUCCESS") {
      setResData(data?.Result);
    }
  };

  useEffect(() => {
    if (sku) {
      sendRequest(
        Administration.GetDistinctPartLotList,
        "POST",
        lotListPayload,
        handleGetLot,
        token
      );
    }
  }, [sku]);

  const onDateAddTo = (): void => {
    setIsDatePickerT(!isDatePickerT);
  };

  const onDateChangeT = (date: string): void => {
    setDateTo(date);
  };

  const formatDate = (dateString: string | null): string => {
    if (!dateString) return "MM/DD/YYYY";

    const date = new Date(dateString);
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const day = date.getDate().toString().padStart(2, "0");
    const year = date.getFullYear();

    return `${month}-${day}-${year}`;
  };

  return (
    <div className="w-full h-full mx-auto bg-[#E1EFF2] rounded-[6px] border-customgreen border py-5 px-3 tablet:w-full">
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="py-[8px] font-[500] text-[14px]" htmlFor="code">
          SKU
        </label>
        <UseSelect
  options={partList}
  optionKeyId="PAR_ID"
  optionKeyValue="PAR_CODE"
  id="sku-select" // provide a valid id
  value={sku}
  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
    setSku(e.target.value);
  }}
  onBlur={() => {}} 
  placeholder="Please Sku"
  disabled={false} 
  required={true} 
/>      </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="py-[8px] font-[500] text-[14px]" htmlFor="code">
          Lot#
        </label>
        <UseSelect
  options={resData}
  optionKeyId="INVPARLOT_ID"
  optionKeyValue="LOT_NUMBER"
  id="lot-select" 
  value={lot}
  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
    setLot(e.target.value);
  }}
  onBlur={() => {}} 
  disabled={resData?.length > 0 ? false : true}
  required={true} 
  placeholder="Please lot#"
/>      </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="py-[8px] font-[500] text-[14px]" htmlFor="code">
          Warehouse TO
        </label>
        <UseSelect
  options={warehouseList}
  optionKeyId="WAR_ID"
  optionKeyValue="WAREHOUSE"
  id="warehouse-to-select" 
  value={warehouseTo}
  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
    setWarehouseTo(e.target.value);
  }}
  onBlur={() => {}} 
  placeholder="Please Warehouse To"
  disabled={false} 
  required={true}
/>      </div>
      <div className="grid grid-cols-[170px_auto] mb-[12px]">
        <label className="py-[8px] font-[500] text-[14px]" htmlFor="code">
          Date(to) <span className="text-red-600">*</span>
        </label>
        <div className="flex flex-col">
          <div
            id="date"
            className="bg-white text-customblack text-sm block w-auto p-2.5"
            tabIndex={0}
            onClick={onDateAddTo}
          >
            <div className="flex justify-between items-center w-full">
              <span>{dateTo ? formatDate(dateTo) : "MM/DD/YYYY"}</span>
              <FcCalendar />
            </div>
          </div>
          {isDatePickerT && (
            <div className="absolute right-3 top-[346px]">
              <DatePicker
                onDateChange={onDateChangeT}
                setIsDatePicker={setIsDatePickerT}
                setPastYears={0}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransferReportRight;