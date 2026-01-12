import React, { useState } from "react"
import { MdCallSplit } from "react-icons/md"
import { setNewsplit } from "../../../redux/Purchase.slice"
import { useSelector, useDispatch } from "react-redux"
import { CgAddR } from "react-icons/cg"
import { FaRegSquarePlus } from "react-icons/fa6"
import Modal from "../../../../../../../../components/misc/pureComponents/modal/Modal"
import { RootState } from "../../../../../../../../redux/store"

interface SplitPurchaseSplitProps {
  data?: any // Replace with specific type if possible
  rowData: {
    PAR_ID: string
    PURORD_ID: string
    PURORDDET_ID: string
    COST: number
    QUANTITY?: number
  }
  index: number
}

const splitPurchaseSplit: React.FC<SplitPurchaseSplitProps> = ({ data, rowData, index }) => {
  const [eMessage, setEMessage] = useState<string>("")
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false)
  const arr = useSelector((state: RootState) => state.PurchaseSlices.splitPostPurcahseDetail)
  const availableQuantity = useSelector((state: RootState) => state.PurchaseSlices.availableQuantity)

  const available = arr.reduce((acc, curr) => acc + curr.QUANTITY, 0)
  const splitRowQuantity = useSelector((state: RootState) => state.PurchaseSlices.splitRowQuantity)

  const dispatch = useDispatch()
  const addSplit = () => {
    let find = false
    arr?.map((item, ind) => {
      if (item.QUANTITY == 0 && ind == index) {
        find = false
      } else {
        find = true
      }
    })
    if (available >= splitRowQuantity) {
      setEMessage("Available Quantity must be equal to order Quantity")
      setIsErrorMessage(true)
    } else {
      if (find) {
        const dataa = {
          par_id: rowData.PAR_ID,
          puorder: rowData.PURORD_ID,
          purID: rowData.PURORDDET_ID,
          cost: rowData.COST,
        }

        if (availableQuantity != 0) {
          dispatch(setNewsplit(dataa))
        } else {
          setEMessage("no available quantity")
          setIsErrorMessage(true)
        }
      } else {
        setEMessage("Allocated quantity must be greater than 0")
        setIsErrorMessage(true)
      }
    }
  }

  return (
    <div className="flex w-full items-center justify-center">
      <FaRegSquarePlus onClick={addSplit} className="text-[25px] text-grayBlack hover:text-[#579BFC]" />
      {isEMessage && <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />}
    </div>
  )
}

export default splitPurchaseSplit
