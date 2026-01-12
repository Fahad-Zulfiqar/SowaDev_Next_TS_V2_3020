import React, { useEffect, useState } from "react"
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io"
import { useDispatch, useSelector } from "react-redux"
import useApiFetch from "../../../../../../../customHook/useApiFetch"
import Modal from "../../../../../../../components/misc/pureComponents/modal/Modal"
import WarehouseLeft from "./Header/WarehouseLeft"
import WarehouseRight from "./Header/WarehouseRight"
import DropdownMenu from "../../../../../../../components/misc/pureComponents/buttons/DropdownMenu"
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant"
import { closeModal } from "../../_redux/warehouseSlice"
import { RootState } from "../../../../../../../redux/store"
import { ApiResponse } from "../../../../../../../types/dashboard/ApiResponse"

interface WarehousePayload {
  WAR_ID: string
  CODE: string
  DESCRIPTION: string
  ADDRESS_1: string
  CITY: string
  COUNTRY: string
  POSTAL_CODE: string
  LOC_ID: string
  WAREHOUSE_CODE: string
  NOTES: string
  PROVINCE: string
  ACTIVE_FLAG: "Y" | "N"
}

const WarehouseForm: React.FC = () => {
  const [isHeader, setIsHeader] = useState<boolean>(true)
  const [eMessage, setEMessage] = useState<string>("")
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false)
  const [isError, setIsError] = useState<boolean>(false)

  const [warId, setWarId] = useState<string>("")
  const [warCode, setWarCode] = useState<string>("")
  const [address1, setAddress1] = useState<string>("")
  const [notes, setNotes] = useState<string>("")
  const [desc, setDesc] = useState<string>("")
  const [postal, setPostal] = useState<string>("")

  const [branch, setBranch] = useState<string>("")
  const [branchName, setBranchName] = useState<string>("")
  const [city, setCity] = useState<string>("")
  const [province, setProvince] = useState<string>("")
  const [country, setCountry] = useState<string>("CA")
  const [countryName, setCountryName] = useState<string>("Canada")

  const [active, setActive] = useState<boolean>(true)

  const [error, sendRequest] = useApiFetch()
  //@ts-ignore   // following line needs a fix
  const warEditDetForm = useSelector((state: RootState) => state.warehouseSlice.warEditDetForm) as WarehousePayload
  const token = typeof window !== "undefined" ? localStorage.getItem("tokenSession") : null
  const dispatch = useDispatch()

  //@ts-ignore
  const ACTIVE = warEditDetForm?.ACTIVE_FLAG === "Y" ? true : warEditDetForm?.ACTIVE_FLAG === "N" ? false : true
  const payload: WarehousePayload = {
    WAR_ID: warId,
    CODE: warCode,
    DESCRIPTION: desc,
    ADDRESS_1: address1,
    CITY: city,
    COUNTRY: countryName,
    POSTAL_CODE: postal,
    LOC_ID: branch,
    WAREHOUSE_CODE: branchName,
    NOTES: notes,
    PROVINCE: province,
    ACTIVE_FLAG: active ? "Y" : "N",
  }
  const payloadPostWarehouse = {
    data: payload,
    action: "Administration",
    method: "PostInventoryWarehouse",
    username: "admin",
    type: "rpc",
    tid: "144",
  }
  const handlePostWarehouse = (data: ApiResponse) => {
    if (data?.CODE === "SUCCESS") {
      dispatch(closeModal(false))
    }
  }
  const handleApply = () => {
    // console.log("payload", payloadPostWarehouse);
    if (
      payload?.CODE != "" &&
      payload?.CODE != undefined &&
      payload?.ADDRESS_1 != "" &&
      payload?.ADDRESS_1 != undefined &&
      payload?.CITY != "" &&
      payload?.CITY != undefined &&
      payload?.DESCRIPTION != "" &&
      payload?.DESCRIPTION != undefined &&
      payload?.POSTAL_CODE != "" &&
      payload?.POSTAL_CODE != undefined &&
      payload?.PROVINCE != "" &&
      payload?.PROVINCE != undefined &&
      payload?.LOC_ID != "" &&
      payload?.LOC_ID != undefined
    ) {
      sendRequest(Administration.PostInventoryWarehouse, "POST", payloadPostWarehouse, handlePostWarehouse, token)
    } else {
      setEMessage("Please Fill all Mandatory(*) Fields")
      setIsErrorMessage(true)
      setIsError(true)
    }
  }
  function toCamelCase(str: string) {
    return str?.toLowerCase().replace(/(?:^|\s)\w/g, function (match) {
      return match.toUpperCase()
    })
  }
  const provinceLower = toCamelCase(warEditDetForm?.PROVINCE)
  useEffect(() => {
    if (warEditDetForm) {
      setWarId(warEditDetForm?.WAR_ID)
      setWarCode(warEditDetForm?.CODE)
      setAddress1(warEditDetForm?.ADDRESS_1)
      setCity(warEditDetForm?.CITY)
      setCountryName(warEditDetForm?.COUNTRY)
      if (warEditDetForm?.COUNTRY === "Canada") {
        setCountry("CA")
      }
      if (warEditDetForm?.COUNTRY === "United States") {
        setCountry("US")
      }
      setProvince(provinceLower)
      setNotes(warEditDetForm?.NOTES)
      setPostal(warEditDetForm?.POSTAL_CODE)
      setDesc(warEditDetForm?.DESCRIPTION)
      setBranch(warEditDetForm?.LOC_ID)
      setActive(ACTIVE)
    }
  }, [warEditDetForm])

  return (
    <div className="mt-[4px] flex h-[98%] gap-2 rounded-lg">
      <div className="relative flex flex-col rounded-md border bg-white tablet:w-[100%] laptop:w-[100%] desktop:w-[100%] lgdesktop:w-[100%]">
        <div className="ml-[50px] py-2">
          <DropdownMenu label="Apply" handleClick={handleApply} Icon setIsOpen isOpen />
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
                <div className="mr-2 flex gap-4 px-4">
                  <div className="w-1/2">
                    <WarehouseLeft
                      isError={isError}
                      // setIsError={setIsError}
                      warCode={warCode}
                      setWarCode={setWarCode}
                      address1={address1}
                      setAddress1={setAddress1}
                      desc={desc}
                      setDesc={setDesc}
                      postal={postal}
                      setPostal={setPostal}
                      notes={notes}
                      setNotes={setNotes}
                    />
                  </div>
                  <div className="w-1/2">
                    <WarehouseRight
                      isError={isError}
                      // setIsError={setIsError}
                      active={active}
                      setActive={setActive}
                      branch={branch}
                      setBranch={setBranch}
                      branchName={branchName}
                      setBranchName={setBranchName}
                      city={city}
                      setCity={setCity}
                      country={country}
                      setCountry={setCountry}
                      countryName={countryName}
                      setCountryName={setCountryName}
                      province={province}
                      setProvince={setProvince}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {isEMessage && <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />}
    </div>
  )
}

export default WarehouseForm
