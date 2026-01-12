import React, { useEffect, useState } from "react";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import DropdownMenu from "../../../../../../../components/misc/pureComponents/buttons/DropdownMenu";
import PeriodRightForm from "./PeriodRightForm";
import PeriodLeftForm from "./PeriodLeftForm";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../../../../redux/store";

const PeriodForm = () => {
  const [isHeader, setIsHeader] = useState(true);
  const [eMessage, setEMessage] = useState("");
  const [isEMessage, setIsErrorMessage] = useState(false);
  const [isError, setIsError] = useState(false);
  const [fiscalYear, setFiscalYear] = useState("");
  const [startDate, setStartDate] = useState("");
  const [closingDate, setClosingDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [periodActive, setPeriodActive] = useState(true);

  let [error, sendRequest] = useApiFetch();

  const token =
    typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;
  const dispatch = useDispatch();
  const venEditDetForm = useSelector(
    (state: RootState) => state.supplierSlice.venEditDetForm
  );

  const ACTIVE =
    venEditDetForm?.ACTIVE_FLAG === "Y"
      ? true
      : venEditDetForm?.ACTIVE_FLAG === "N"
      ? false
      : true;

  const payload = {
    NAME: fiscalYear,
    FY_END_DATE: endDate,
    FY_START_DATE: startDate,
    FY_CLOSING_DATE: closingDate,
    ACTIVE_FLAG: periodActive ? "Y" : "N",
  };

  const payloadPostSupplier = {
    data: payload,
    action: "Administration",
    method: "PostFiscalYear",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  const handlePostSupplier = (data: { CODE: string }) => {
    if (data?.CODE === "SUCCESS") {
      // Handle success (e.g., close modal or refresh data)
    }
  };

  const handleApply = () => {
    if (
      payload?.FY_START_DATE &&
      payload?.NAME &&
      payload?.FY_END_DATE &&
      payload?.FY_CLOSING_DATE
    ) {
      sendRequest(
        Administration.PostFiscalYear,
        "POST",
        payloadPostSupplier,
        handlePostSupplier,
        token
      );
    } else {
      setEMessage("Please Fill all Mandatory(*) Fields");
      setIsErrorMessage(true);
      setIsError(true);
    }
  };

  useEffect(() => {
    if (venEditDetForm) {
      setFiscalYear(venEditDetForm?.NAME || "");
      setStartDate(venEditDetForm?.FY_START_DATE || "");
      setClosingDate(venEditDetForm?.FY_CLOSING_DATE || "");
      setEndDate(venEditDetForm?.FY_END_DATE || "");
    }
  }, [venEditDetForm]);

  return (
    <div className="h-[98%] mt-[4px] gap-2 flex rounded-lg">
      <div
        className="flex flex-col relative border lgdesktop:w-[100%] desktop:w-[100%] laptop:w-[100%] tablet:w-[100%]
          rounded-md bg-white"
      >
        <div className="py-2 ml-[50px]">
          <DropdownMenu
            label="Apply"
            handleClick={handleApply}
            Icon={undefined}
            setIsOpen={undefined}
            isOpen={undefined}
          />
        </div>

        <div className="py-1 w-full bg-gray-100"></div>
        <div className="h-[98%] overflow-x-auto">
          <div>
            <div className="ml-[50px] my-4">
              <button
                className="poppins flex gap-2 text-[16px] text-[#4ade80] leading-[27px] font-medium items-center"
                onClick={() => setIsHeader(!isHeader)}
              >
                {isHeader ? (
                  <IoIosArrowUp className="text-[15px] text-[#4ade80] leading-[27px] font-medium" />
                ) : (
                  <IoIosArrowDown className="text-[15px] text-[#4ade80] leading-[27px] font-medium" />
                )}
                Header
              </button>
            </div>
            {isHeader && (
              <div className="ml-10">
                <div className="flex px-4 mr-2 gap-4">
                  <div className="w-1/2">
                    <PeriodLeftForm
                      fiscalYear={fiscalYear}
                      setfiscalYear={setFiscalYear}
                      startDate={startDate}
                      setstartDate={setStartDate}
                      endDate={endDate}
                      setendDate={setEndDate}
                      isError={isError}
                      setIsError={setIsError}
                      closingDate={closingDate}
                      setClosingDate={setClosingDate}
                    />
                  </div>
                  <div className="w-1/2">
                    <PeriodRightForm
                      periodActive={periodActive}
                      setperiodActive={setPeriodActive}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {isEMessage && (
        <div className="absolute top-0 left-0 w-full bg-red-500 text-white p-2">
          {eMessage}
        </div>
      )}
    </div>
  );
};

export default PeriodForm;