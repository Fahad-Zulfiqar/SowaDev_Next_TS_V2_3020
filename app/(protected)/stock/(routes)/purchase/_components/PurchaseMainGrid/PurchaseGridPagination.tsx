import React, { useState, useEffect } from "react"
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io"
import { useSelector, useDispatch } from "react-redux"
import { setFToT } from "../../redux/Purchase.slice"
import { RootState } from "../../../../../../../redux/store"

const PurchaseGridPagination: React.FC = () => {
  const dispatch = useDispatch()
  const pageCount = useSelector((state: RootState) => state.PurchaseSlices.pageCount)
  const colaps = useSelector((state: RootState) => state.receivingSlices.colaps)
  const [num, setNum] = useState<number>(1)
  const [numT, setNumT] = useState<number>(25)

  useEffect(() => {
    setNumT(pageCount)
    setNum(1)
  }, [pageCount])
  useEffect(() => {
    if (num) {
      dispatch(setFToT({ from: num, To: numT }))
    }
  // }, [num, numT])    // pending for review
}, [num, numT, dispatch])
  const setFor = (): void => {
    // let number = num == 1 ? pageCount : num + +pageCount           // pending for review
    let number = num === 1 ? pageCount : num + +pageCount
    setNumT(+numT + +pageCount)
    setNum(number)
  }
  const setBack = () => {
    if (num > 1) {
      let numberb = +num - +pageCount
      if (numberb < 1) {
        setNum(1)
      } else {
        setNum(numberb)
      }
    }
  }
  return (
    <div className="my-1 flex pl-5 text-[14px] text-customblack">
      {num}-{numT} of 8,999
      <div className="ml-3 flex w-[50px] items-center justify-between text-[18px]">
        <div onClick={setBack} className="cursor-pointer">
          <IoIosArrowBack />
        </div>
        <div onClick={setFor} className="cursor-pointer">
          <IoIosArrowForward />
        </div>
      </div>
    </div>
  )
}

export default PurchaseGridPagination
