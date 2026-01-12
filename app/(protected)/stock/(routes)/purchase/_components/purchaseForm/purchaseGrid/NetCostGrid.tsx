import React, { useState, useEffect, useRef } from "react"
import { setDiscount } from "../../../redux/Purchase.slice"
import { useDispatch, useSelector } from "react-redux"
import Modal from "../../../../../../../../components/misc/pureComponents/modal/Modal"
import { RootState } from "../../../../../../../../redux/store"
import { NetCostGridProps } from "../../../types/PurchaseForm"


const NetCostGrid: React.FC<NetCostGridProps> = ({ data, rowData, index }) => {
  //console.log('row data', rowData)
  const dispatch = useDispatch()
  const focRef = useRef<HTMLInputElement>(null)
  const [inputValue, setInputValue] = useState<number | undefined>(undefined)
  const [eMessage, setEMessage] = useState<string>("")
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false)
  const FormStatus = useSelector((state: RootState) => state.PurchaseSlices.FormStatus)

  useEffect(() => {
    setInputValue(Number(rowData?.NET_COST))
  }, [rowData])

  const setChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value)
    if (rowData.COST > newValue) {
      setInputValue(newValue)
      const dataDis = {
        cat: "net",
        data: newValue,
        indexR: index,
      }
      // if(rowData.COST > e.target.value) {
      //   setInputValue(Number(e.target.value))
      //   const dataDis = {
      //     cat: "net",
      //     data: Number(e.target.value),
      //     indexR: index,
      //   };
      dispatch(setDiscount(dataDis))
    } else {
      setEMessage("Net Cost Not Greater Then Cost")
      setIsErrorMessage(true)
    }
  }

  return (
    <div className="flex w-full items-center justify-center bg-[#E1EFF2] px-[3px] text-[14px] text-customblack">
      <input
        value={inputValue ?? ""}
        onChange={setChange}
        className="w-full py-[3px] text-center outline-none"
        type="number"
        ref={focRef}
        onDoubleClick={(e) => e.currentTarget.select()}
        disabled={
          rowData.PAR_ID != 0 && FormStatus == "Initiated"
            ? false
            : rowData.PAR_ID != 0 && FormStatus == "New"
              ? false
              : rowData.PAR_ID != 0 && FormStatus == "Issued to Vendor"
                ? false
                : true
        }
      />
      {isEMessage && <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />}
    </div>
  )
}

export default NetCostGrid
