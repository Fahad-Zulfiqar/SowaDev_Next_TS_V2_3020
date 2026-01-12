import React, { useEffect, useState } from "react"

import ToggleSwitch from "../../../../../../../../../components/misc/pureComponents/textinput/toggleswitch/ToggleSwitch"
import UseInput from "../../../../../../../../../components/misc/pureComponents/textinput/InputHook"
import { useDispatch, useSelector } from "react-redux"
import { setCurentBudgets, setPurposedBudgets } from "../../../../_redux/chartSlice"
import { RootState } from "../../../../../../../../../redux/store"

interface varifiedCodeProps {
  verifiedCode : {
    ALLOW_ADMIN_OVERRIDE: string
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

interface ChartrightFormProps {
  active: boolean
  setActive: (value: boolean) => void
  purposed: number // ✅ changed from string
  setPurposed: (value: number) => void
  current: number // ✅ changed from string
  setCurrent: (value: number) => void
  desc: string
  setDesc: (value: string) => void
  approvalFlag: 'N' | 'Y' | undefined
  setApprovalFlag: (value: "Y" | "N") => void
  verifiedCode: any
}


interface ButtonStyle {
  backgroundColor: string
  color: string
  text: string
}

const ChartrightForm: React.FC<ChartrightFormProps> = ({
  active,
  setActive,
  purposed,
  setPurposed,
  current,
  setCurrent,
  desc,
  setDesc,
  approvalFlag,
  setApprovalFlag,
  verifiedCode
}) => {
  const [error, setError] = useState("")
  const dispatch = useDispatch()
  const chartFormData = useSelector((state: RootState) => state.ChartSlice.formIndex) as FormIndexType | null;
  const handleActive = (event: React.ChangeEvent<HTMLInputElement>) => {
    setActive(event.target.checked)
  }
  const handleDesc = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDesc(event.target.value)
  }

  const [buttonStyle, setButtonStyle] = useState({
    backgroundColor: "gray",
    color: "black",
    text: "Approve",
  })

  useEffect(() => {
    if (approvalFlag === "Y") {
      setButtonStyle({
        backgroundColor: "black",
        color: "white",
        text: "Approved",
      });
    } else {
      setButtonStyle({
        backgroundColor: "gray",
        color: "black",
        text: "Approve",
      });
    }
  }, [approvalFlag, ]);

  const handleApprovalFlag = () => {
    const newFlag = approvalFlag === "Y" ? "N" : "Y"; 
    setApprovalFlag(newFlag);
    // console.log("New Approval Flag:", newFlag);
  };

  const handlePurposed = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value)

    // Set the purposed value without decimal validation
    setPurposed(value)
    dispatch(setPurposedBudgets(value))

    ///If current value is greater than purposed, show an error
    if (current > value ){
      setError("Purposed value cannot be less than current value.")
    } else {
      setError("")
    }
  }

  const handleCurent = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value)

    // Set the current value without any decimal validation
    setCurrent(value)
    dispatch(setCurentBudgets(value))

    // Validate if current value is greater than purposed
    if (value > purposed) {
      setError("Current value cannot be greater than purposed value.")
    } else {
      setError("")
    }
  }

  return (
    <div className="mx-auto h-full w-full rounded-[6px] border border-customgreen bg-[#E1EFF2] px-20 py-10 tablet:w-full">
      <div className="mb-[12px] grid grid-cols-[170px_auto] items-center">
        <div></div>
        <div className="flex flex-wrap items-center justify-between">
          <div className="grid grid-cols-[130px_auto]">
            <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
              Active
            </label>
            <ToggleSwitch id="active" checked={active} onChange={handleActive} />
          </div>
        </div>
      </div>
      <div className="flex flex-row gap-10">
        <div className="mb-[12px] grid grid-cols-[170px_auto]">
          <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
            Purposed Budget
          </label>
          <div className="flex flex-col">
            <UseInput
              type="number"
              placeholder="Purposed"
              onChange={handlePurposed}
              value={purposed}
              // isRequired={true}
              disabled={chartFormData?.CODE &&   verifiedCode?.ALLOW_ADMIN_OVERRIDE != "Y" ? true : false}
            />
          </div>
        </div>

        {/* Approval Button */}
        <button
          className="mb-3 rounded px-4 py-3 text-xs"
          style={{
            backgroundColor: buttonStyle.backgroundColor,
            color: buttonStyle.color,
          }}
          onClick={handleApprovalFlag}
          disabled={chartFormData?.CODE &&   verifiedCode?.ALLOW_ADMIN_OVERRIDE != "Y" ? true : false}
        >
          {buttonStyle.text}
        </button>
      </div>
      <div className="flex flex-row gap-10">
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Current Budget
        </label>
        <div className="flex flex-col">
          <UseInput
            type="number"
            placeholder="Overheads"
            onChange={handleCurent}
            value={current}
            disabled={chartFormData?.CODE &&   verifiedCode?.ALLOW_ADMIN_OVERRIDE != "Y" ? true : false}
            // isRequired={true}
          />
        </div>
        {error && <div style={{ color: "red" }}>{error}</div>}
      </div>
      { current > 0  && <button
          className="mb-3 rounded px-4 py-3 text-xs"
          style={{
            backgroundColor: buttonStyle.backgroundColor,
            color: buttonStyle.color,
          }}
          onClick={handleApprovalFlag}
          disabled={chartFormData?.CODE &&   verifiedCode?.ALLOW_ADMIN_OVERRIDE != "Y" ? true : false}
        >
          {buttonStyle.text}
        </button>}
        </div>
      <div className="mb-[12px] grid grid-cols-[170px_auto]">
        <label className="p-[8px] text-[14px] font-[500]" htmlFor="code">
          Description
        </label>
        <div className="flex flex-col">
          <UseInput
            type="text"
            placeholder="Description"
            onChange={handleDesc}
            value={desc}
            // isRequired={true}
          />
        </div>
      </div>
    </div>
  )
}

export default ChartrightForm
