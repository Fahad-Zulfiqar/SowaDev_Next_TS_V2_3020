import React from "react"
import { CiCalculator2 } from "react-icons/ci"
import { IoDocumentTextOutline } from "react-icons/io5"
import { useSelector } from "react-redux"
import { RootState } from "../../../../../../redux/store"

const PurchaseFormTotalDivT: React.FC = () => {
  const subGridTotal = useSelector((state: RootState) => state.PurchaseSlices.subGridTotal)

  let round = Math.round(Number(subGridTotal) || 0)
  return (
    <div className="w-full rounded-[4px] border border-gray-300 bg-white p-2 text-[14px] text-customblack">
      <div className="flex py-2 hover:text-customblue">
        <div className="flex w-2/4">
          <CiCalculator2 className="mr-2 h-[18px] w-[18px] text-[18px]" />
          Sub :
        </div>
        <div className="w-2/4 text-right text-[16px]">$ {round}</div>
      </div>
      <div className="flex py-2 hover:text-customblue">
        <div className="flex w-2/4">
          <IoDocumentTextOutline className="mr-2 h-[18px] w-[18px] text-[18px]" />
          Tax :
        </div>
        <div className="w-2/4 text-right text-[16px]">$ 305.5</div>
      </div>
      <div className="flex py-2 hover:text-customblue">
        <div className="w-2/4">Tottal</div>
        <div className="w-2/4 text-right text-[16px]">$ 1235.5</div>
      </div>
    </div>
  )
}

export default PurchaseFormTotalDivT
