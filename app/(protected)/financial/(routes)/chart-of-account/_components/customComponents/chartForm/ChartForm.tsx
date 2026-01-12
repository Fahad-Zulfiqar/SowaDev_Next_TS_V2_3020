import React, { useEffect, useState } from "react"
import DropdownMenu from "../../../../../../../../components/misc/pureComponents/buttons/DropdownMenu"
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io"
import { useDispatch, useSelector } from "react-redux"
import useApiFetch from "../../../../../../../../customHook/useApiFetch"
import ChartleftForm from "./header/LeftForm"
import ChartrightForm from "./header/RightForm"
import { Administration, Inventory } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant"
import { closeEditModal, setRefreshing } from "../../../_redux/chartSlice"
import Modal from "../../../../../../../../components/misc/pureComponents/modal/Modal"
import { RootState } from "../../../../../../../../redux/store"
import FormDrowpdownBtn from "./formDrowpdownBtn/FormDrowpdownBtn"
import { FiEdit } from "react-icons/fi"
import InputModal from "../../../../../../../../components/misc/pureComponents/modal/InputModal"

interface Option {
  label: string;
  onClick?: () => void;
  icon?: React.ElementType;
}

interface Payload {
  GLACC_ID: number | string;
  ACCOUNT_NUMBER: string | number;
  CODE: string;
  ACCOUNT_NAME: string;
  CURRENT_BUDGET: number;
  DESCRIPTION: string;
  GLACCGRO_ID: string;
  GLACC_CAT_ID: string;
  PROPOSED_BUDGET: number;
  ACTIVE_FLAG: "Y" | "N";
}

interface BudgetResponse {
  CODE?: string;
  Result?: any;
}

interface VarifiedCodeProps {
  verifiedCode: {
    ALLOW_ADMIN_OVERRIDE: string;
  }
}

interface FormIndexType {
  GLACC_ID?: number;
  CODE?: string;
  ACCOUNT_NAME?: string;
  ACTIVE_FLAG?: string;
  ACCOUNT_NUMBER?: string;
  GLACCGRO_ID?: string;
  GLACC_CAT_ID?: string;
  CURRENT_BUDGET?: number;
  PROPOSED_BUDGET?: number;
  DESCRIPTION?: string;
  PROPOSED_APPROVAL_FLAG: 'N' | 'Y' | undefined;
}

const ChartForm: React.FC = () => {
  const [isHeader, setIsHeader] = useState<boolean>(true);
  const [eMessage, setEMessage] = useState<string>("");
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [chartID, setChartID] = useState<string>("");
  const [accountID, setAccountid] = useState<string | number>("");
  const [name, setName] = useState<string>("");
  const [code, setCode] = useState<string>("");
  const [glGroup, setGlgroup] = useState<string>("");
  const [glGroupType, setGlgroupType] = useState<string>("");
  const [purposed, setPurposed] = useState<number>(0);
  const [current, setCurrent] = useState<number>(0);
  const [active, setActive] = useState<boolean>(true);
  const [desc, setDesc] = useState<string>("");
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [approvalFlag, setApprovalFlag] = useState<'N' | 'Y' | undefined>('N');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [msgCode, setMsgCode] = useState<string>("");
  const [verifiedCode, setVerifiedCode] = useState<VarifiedCodeProps | null>(null);

  const [error, sendRequest] = useApiFetch();
  const dispatch = useDispatch();
  const chartFormData = useSelector((state: RootState) => state.ChartSlice.formIndex) as FormIndexType | null;

  const token: string | null = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null;

  const ACTIVE: boolean = chartFormData?.ACTIVE_FLAG === "Y" ? true : chartFormData?.ACTIVE_FLAG === "N" ? false : true;

  useEffect(() => {
    setApprovalFlag(chartFormData?.PROPOSED_APPROVAL_FLAG);
  }, [chartFormData]);

  const payload: Payload = {
    GLACC_ID: chartFormData?.GLACC_ID ?? "",
    ACCOUNT_NUMBER: accountID,
    CODE: code,
    ACCOUNT_NAME: name,
    CURRENT_BUDGET: current,
    DESCRIPTION: desc,
    GLACCGRO_ID: glGroup,
    GLACC_CAT_ID: "",
    PROPOSED_BUDGET: purposed,
    ACTIVE_FLAG: active ? "Y" : "N",
  };

  const payloadChart = {
    data: payload,
    action: "InventoryWeb",
    method: "PostGlAccounts",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  const handleChartAccount = (data: BudgetResponse) => {
    const payloadBudget = {
      data: {
        BUDGET_ID: null,
        GLACC_ID: data.Result,
        PROPOSED_BUDGET: purposed,
        CURRENT_BUDGET: current,
        USED_ID: null,
        CUR_ID: null,
        APPROVAL_FLAGE: approvalFlag,
        DISTRIBUTE_MONTHLY_EQUAL: "",
        DESCRIPTION: desc,
        ACTIVE_FLAG: "Y",
      },
      action: "InventoryWeb",
      method: "PostGlBudget",
      username: "admin",
      type: "rpc",
      tid: "144",
    };

    if (data?.CODE === "SUCCESS") {
      sendRequest(Inventory.PostGlBudget, "POST", payloadBudget, handleBudgetResponse, token);
    }
  };

  const handleBudgetResponse = (response: BudgetResponse) => {
    if (response?.CODE === "SUCCESS") {
      dispatch(setRefreshing(true));
      dispatch(closeEditModal(null));
    } else {
      setEMessage("Something went wrong with creating the budget.");
      setIsErrorMessage(true);
      setIsError(true);
    }
  };

  const handleApply = () => {
    sendRequest(Inventory.PostGlAccounts, "POST", payloadChart, handleChartAccount, token);
  };

  function toCamelCase(str: string) {
    return str?.toLowerCase().replace(/(?:^|\s)\w/g, function (match: string) {
      return match.toUpperCase();
    });
  }

  useEffect(() => {
    if (chartFormData) {
      setAccountid(chartFormData.ACCOUNT_NUMBER || "");
      setCode(chartFormData.CODE || "");
      setName(chartFormData.ACCOUNT_NAME || "");
      setGlgroup(chartFormData.GLACCGRO_ID || "");
      setGlgroupType(chartFormData.GLACC_CAT_ID || "");
      setCurrent(chartFormData.CURRENT_BUDGET || 0);
      setPurposed(chartFormData.PROPOSED_BUDGET || 0);
      setDesc(chartFormData.DESCRIPTION || "");
      setActive(ACTIVE);
    }
  }, [chartFormData]);

  const overridePayload = {
    data: {
      ADMIN_PASSWORD: msgCode,
    },
    action: "Administration",
    method: "GetAdminAccess",
    username: "admin",
  };

  const handleVerifyCodeResData = (data: any) => {
    if (data?.CODE === "SUCCESS") {
      setVerifiedCode(data?.Result[0]);
    }
  };

  const handleVerifyCode = () => {
    if (msgCode === "sales") {
      sendRequest(Administration.GetAdminAccess, "POST", overridePayload, handleVerifyCodeResData, token);
      setIsModalOpen(false);
      setMsgCode("");
    } else {
      setIsError(true);
    }
  };

  const handleOverRideMOpen = () => {
    if (chartFormData != null) {
      setIsModalOpen(true);
      setIsOpen(false);
    } else {
      setEMessage("You cannot override new part");
      setIsErrorMessage(true);
      setIsOpen(false);
    }
  };

  const handleSave = () => {
    console.log("Save clicked");
    setIsOpen(false);
  };

  const options: Option[] = [
    {
      label: 'Override',
      onClick: handleOverRideMOpen,
      icon: FiEdit,
    },
    {
      label: 'Save',
      onClick: handleSave,
      icon: FiEdit,
    },
  ];

  const handleOptionClick = (onClick?: () => void) => {
    if (typeof onClick === 'function') {
      onClick();
    }
  };

  return (
    <div className="mt-[4px] flex h-[98%] gap-2 rounded-lg">
      <div className="relative flex flex-col rounded-md border bg-white tablet:w-[100%] laptop:w-[100%] desktop:w-[100%] lgdesktop:w-[100%]">
        <div className="ml-[50px] py-2">
          <FormDrowpdownBtn options={options} label="Apply" handleClick={handleApply} Icon={IoIosArrowDown} setIsOpen={setIsOpen} isOpen={isOpen} />
        </div>

        <div className="w-full bg-gray-100 py-1"></div>
        <div className="h-[98%] overflow-x-auto">
          <div>
            <div className="my-4 ml-[50px]">
              <button
                className="poppins flex items-center gap-2 text-[16px] font-medium leading-[27px] text-[#4ade80]"
                onClick={() => setIsHeader(!isHeader)}
              >
                {isHeader ? (
                  <IoIosArrowUp className="text-[15px] font-medium leading-[27px] text-[#4ade80]" />
                ) : (
                  <IoIosArrowDown className="text-[15px] font-medium leading-[27px] text-[#4ade80]" />
                )}
                Header
              </button>
            </div>
            {isHeader && (
              <div className="ml-10">
                <div className="mr-2 mt-[15px] flex flex-col gap-4 px-4 lg:flex-row">
                  <div className="w-full lg:w-1/2">
                    <ChartleftForm
                      accountID={accountID}
                      setAccountid={setAccountid}
                      name={name}
                      setName={setName}
                      code={code}
                      setCode={setCode}
                      glGroup={glGroup}
                      setGlgroup={setGlgroup}
                      glGroupType={glGroupType}
                      setGlgroupType={setGlgroupType}
                      verifiedCode={verifiedCode}
                    />
                  </div>
                  <div className="w-full lg:w-1/2">
                    <ChartrightForm
                      active={active}
                      setActive={setActive}
                      purposed={purposed}
                      setPurposed={(value) => setPurposed(value)}
                      current={current}
                      setCurrent={(value) => setCurrent(value)}
                      desc={desc}
                      setDesc={setDesc}
                      approvalFlag={approvalFlag}
                      setApprovalFlag={setApprovalFlag}
                      verifiedCode={verifiedCode}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        {isEMessage && <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />}
        {isModalOpen && (
        <InputModal
          onClose={() => setIsModalOpen(false)}
          code={msgCode}
          setCode={(value) => setMsgCode(value)}
          isError={isError}
          action={handleVerifyCode}
        />
      )}
      </div>
    </div>
  )
}

export default ChartForm
