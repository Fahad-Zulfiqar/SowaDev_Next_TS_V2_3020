import React, { useState } from "react"
import { GrExpand } from "react-icons/gr"
import { useDispatch } from "react-redux"
import { Administration } from "../../../../../../../../components/misc/pureComponents/constants/apiConstant"
import {
  WarEditForm,
  setFcLocList,
  setFcLocListPar,
  setLocationList,
  setWarEditDetForm,
} from "../../../_redux/warehouseSlice"
import useApiFetch from "../../../../../../../../customHook/useApiFetch"
import { ApiResponse } from "../../../../../../../../types/dashboard/ApiResponse"

interface Warehouse {
  WAR_ID: string | number
  // Add other properties of the warehouse object if they exist
}

interface WarehouseFormModalProps {
  index: Warehouse
}

const WarehouseFormModal: React.FC<WarehouseFormModalProps> = ({ index }) => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)

  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null
  let [error, sendRequest] = useApiFetch()
  const dispatch = useDispatch()
  const payloadWar = {
    data: {
      WAR_ID: index?.WAR_ID,
      OFFSET: "",
    },
    action: "InventoryWeb",
    method: "GetInventoryWarehouses",
    username: "admin",
    type: "rpc",
    tid: "144",
  }
  const locationPayload = {
    data: {
      SEARCH: "",
      ORDER: "",
      RNUM_FROM: "1",
      RNUM_TO: "1000",
      OFFSET: "",
      WAR_ID: index?.WAR_ID,
      ACTIVE_FLAG: "Y",
    },
    action: "Administration",
    method: "GetWarehouseLocationList",
    username: "admin",
    password: "1234",
    type: "rpc",
    tid: "144",
  }
  const handleLocation = (data: ApiResponse) => {
    dispatch(setLocationList(data?.Result.Results))
    dispatch(setFcLocList(data?.Result.Table1))
    const filteredArray = data.Result.Table1.filter((item: any) => item.PAR_ID !== null)
    dispatch(setFcLocListPar(filteredArray))
    // console.log(filteredArray, "checking filter array");
  }
  const handleGetWarehouse = (data: ApiResponse) => {
    if (data?.CODE === "SUCCESS") {
      sendRequest(
        //@ts-ignore
        Administration.GetWarehouseLocationList,
        "POST",
        locationPayload,
        handleLocation,
        token
      )
    }
    dispatch(setWarEditDetForm(data?.Result))
  }
  const handleOpenModal = () => {
    setIsModalOpen(true)

    dispatch(WarEditForm(index))

    // for form
    sendRequest(Administration.GetInventoryWarehouses, "POST", payloadWar, handleGetWarehouse, token)
  }
  return (
    <div className="ml-2">
      <div onClick={handleOpenModal} className="mr-2 hidden cursor-pointer items-center group-hover:flex">
        <GrExpand className="mr-2" />
        Open
      </div>
    </div>
  )
}

export default WarehouseFormModal
