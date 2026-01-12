import React, { useEffect, useRef, useState } from "react"
import { setDiscount } from "../../../redux/Purchase.slice"
import { useDispatch, useSelector } from "react-redux"
import Modal from "../../../../../../../../components/misc/pureComponents/modal/Modal"
import { RootState } from "../../../../../../../../redux/store"
import { DiscGridProps } from "../../../types/PurchaseForm"

const DiscGrid: React.FC<DiscGridProps> = ({ data, rowData, index }) => {
  const [changeValue, setChangeValue] = useState<number>(data)
  const [eMessage, setEMessage] = useState<string>("")
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false)
  const focRef = useRef<HTMLInputElement>(null)
  const dispatch = useDispatch()
  const FormStatus = useSelector((state: RootState) => state.PurchaseSlices.FormStatus)
  useEffect(() => {
    setChangeValue(rowData?.DISCOUNT)
  }, [rowData])
  const setChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // if (e.target.value >= 0 && e.target.value <= 100) {
    //   setChangeValue(e.target.value);
    //   const dataDis = {
    //     cat: "dis",
    //     indexR: index,
    //     val:Number( e.target.value),
    //   };
    const value = Number(e.target.value)
    if (value >= 0 && value <= 100) {
      setChangeValue(value)
      const dataDis = {
        cat: "dis",
        indexR: index,
        val: value,
      }
      dispatch(setDiscount(dataDis))
    } else {
      setEMessage("Discount Value Minimum 0 And Maximum 100")
      setIsErrorMessage(true)
    }
  }

  return (
    <div className="flex w-full items-center justify-center bg-[#E1EFF2] px-[3px] text-[14px] text-customblack">
      <div className="relative">
        <input
          className="w-full bg-white py-[3px] text-center outline-none"
          type="number"
          ref={focRef}
          onChange={setChange}
          value={changeValue ?? ""}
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
        <span className="absolute right-1">%</span>
      </div>
      {isEMessage && <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />}
    </div>
  )
}

export default DiscGrid
