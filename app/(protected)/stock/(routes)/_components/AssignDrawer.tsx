import React, { useEffect, useState } from "react"
// import Dropdown from "./../../../../../../components/misc/pureComponents/dropdown/Dropdown";
import Dropdown from "../../../../../components/misc/pureComponents/dropdown/Dropdown"
import { useDispatch, useSelector } from "react-redux"
// import {
//   UpdateUserId,
//   readySubGridPayLoad,
//   setAssignDrawer,
//   setPhysicalCountDetails,
//   setPhysicalCountForm,
//   setRefresh
// } from "../redux/CycleCountSlice";
import {
  UpdateUserId,
  readySubGridPayLoad,
  setAssignDrawer,
  setPhysicalCountDetails,
  setPhysicalCountForm,
  setRefresh,
} from "../redux/CycleCountSlice"
// import useApiFetch from './../../../../../../customHook/useApiFetch';
import useApiFetch from "../../../../../customHook/useApiFetch"
// import { PhysicalCount } from './../../../../../../components/misc/pureComponents/constants/apiConstant';
import { PhysicalCount } from "../../../../../components/misc/pureComponents/constants/apiConstant"
// import NewButton from './../../../../../../components/misc/pureComponents/buttons/NewButton';
import NewButton from "../../../../../components/misc/pureComponents/buttons/NewButton"
import Modal from "../../../../../components/misc/pureComponents/modal/Modal"
// Define types for the Redux state
interface User {
  USE_ID: string
  USERNAME: string
}

interface CycleCountForm {
  APPROVED_FLAG: string
  PHYCOU_ID: string
  USE_ID_PREPARED_BY: string
}

interface State {
  CycleCountSlice: {
    userList: User[]
    CycleCountForm: CycleCountForm[]
    subPayload: any // Define a more specific type if possible
  }
}

const AssignDrawer: React.FC = () => {
  const userList = useSelector((state: State) => state.CycleCountSlice.userList)
  const CycleCountForm = useSelector((state: State) => state.CycleCountSlice.CycleCountForm[0])
  const dispatch = useDispatch()

  const [isSend, setIsSend] = useState<boolean>(false)
  const [eMessage, setEMessage] = useState<string>("")
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false)
  const [error, sendRequest] = useApiFetch()

  const payload = useSelector((state: State) => state.CycleCountSlice.subPayload)
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : undefined // Change null to undefined

  const getDetail = (data: { CODE: string }) => {
    if (data.CODE === "SUCCESS") {
      dispatch(setRefresh(true))
      dispatch(setPhysicalCountForm([]))
      dispatch(setPhysicalCountDetails([]))
      dispatch(setAssignDrawer(false))
    }
  }

  const getForm = (data: { CODE: string }) => {
    if (data.CODE === "SUCCESS" && sendRequest) {
      sendRequest(
        PhysicalCount.PostPhysicalCountDetail,
        "POST",
        payload.detailPayload,
        getDetail,
        token !== null && token !== undefined ? null : token
      )
    }
  }

  useEffect(() => {
    if (isSend && sendRequest) {
      sendRequest(
        PhysicalCount.PostPhysicalCount,
        "POST",
        payload.formPayload,
        getForm,
        token !== null && token !== undefined ? null : token
      )
    }
  }, [isSend, sendRequest])
  const getUser = userList.find((item) => item.USE_ID === CycleCountForm?.USE_ID_PREPARED_BY)

  const handleSelectedOptionChange = (option: any) => {
    dispatch(UpdateUserId(option.USE_ID))
  }

  const handleOnFocus = () => {
    // Handle focus event
  }

  const handleOnBlur = () => {
    // Handle blur event
  }

  const onSubmit = () => {
    if (CycleCountForm.APPROVED_FLAG === "Y") {
      dispatch(readySubGridPayLoad({ id: CycleCountForm.PHYCOU_ID }))
      setIsSend(true)
    } else {
      setEMessage("Select warehouse")
      setIsErrorMessage(true)
    }
  }

  return (
    <div className="flex flex-col">
      <div className="mt-2">
        <NewButton label="Apply" handleClick={onSubmit} />
      </div>
      <div className="ml-2 mt-2 w-[300px] rounded border border-gray-300 p-2">
        <Dropdown
          options={userList}
          optionKey1="USERNAME"
          optionKey2="USE_ID"
          onSelectedOptionChanged={handleSelectedOptionChange}
          placeholder="+ Add User"
          inputClassName="focus:outline-none hover:bg-transparent border border-transparent hover:border-gray-200 text-customblack text-[14px] leading-[21px] font-normal"
          dropdownClassName="bg-white border border-customGray rounded-[4px] mt-1 text-customblack shadow-md shadow-gray-400"
          customFocusKey="w"
          isDisabled={false}
          onClearInputValue={false}
          onHandleFocus={handleOnFocus}
          onDefaultInput={getUser?.USERNAME || ""}
          onHandleBlur={handleOnBlur}
          isCreateOption={false}
          showValue={getUser?.USERNAME || ""}
          onNewOption={() => {}}
          onClearValue={() => {}}
          ref={undefined}
        />
      </div>
      {isEMessage && <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />}
    </div>
  )
}

export default AssignDrawer
