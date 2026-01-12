import React, { useState } from "react"
import { FiEdit2 } from "react-icons/fi"
import { IoIosArrowDown } from "react-icons/io"
import { IoAddSharp } from "react-icons/io5"
import { useDispatch, useSelector } from "react-redux"
import { NewPurchaseNotes, NewPurchaseRef, updatePurchaseNotes } from "../../../redux/Purchase.slice"
import EditableLabel from "../../../../../../../../components/misc/globalComponents/label/EditableLabel"

interface LabelTexts {
  reqDate: string
  shipInst: string
  chargeTax: string
  refNo: string
  notes: string
}

const NewPurchaseRightForm: React.FC = () => {
  const [ref, setRef] = useState<string>("")
  const [notes, setNotes] = useState<string>("")
  const dispatch = useDispatch()

  const [labelTexts, setLabelTexts] = useState<LabelTexts>({
    reqDate: "Req Date",
    shipInst: "Ship Inst.",
    chargeTax: "Charge Tax",
    refNo: "Ref#",
    notes: "Notes",
  })

  // const FormStatus = useSelector((state) => state.PurchaseSlices.FormStatus)
  // const PurchaseDetails = useSelector((state) => state.PurchaseSlices.postPurchaseOrder)

  // // console.log("checking purchase madiha detail",PurchaseDetails)

  const handleInputChangeRef = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRef(e.target.value)
    dispatch(NewPurchaseRef(e.target.value))
  }
  const handleInputChangeNotes = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value)
    dispatch(NewPurchaseNotes(e.target.value))
  }

  return (
    <div className="flex h-full w-full flex-col items-start gap-10 rounded-[6px] border border-customgreen bg-[#e1eff2] px-6 py-3 shadow-md shadow-blue-50 md:flex-row">
      <div className="flex w-full flex-col gap-3 md:w-1/2">
        <div className="flex w-full items-center rounded-[4px] border-8 border-customgreen bg-white">
          <select
            className="w-full border-b border-b-gray-300 bg-white shadow-sm outline-none"
            name="whereHouse"
            id="whereHouse"
          >
            <option className="ml-2 text-customblack" value="volvo">
              FEDEX
            </option>
            <option value="saab">Saab</option>
            <option value="mercedes">Mercedes</option>
            <option value="audi">Audi</option>
          </select>

          <div className="flex items-center gap-2">
            <div className="ml-3 items-center justify-center gap-2">
              <IoAddSharp className="rounded-[4px] p-1 text-[26px] text-customblack hover:bg-customLightGray" />
            </div>
            <div className="h-[24px] w-[1px] bg-customGray"></div>
            <div className="items-center justify-center gap-2">
              <FiEdit2 className="rounded-[4px] p-1 text-[23px] text-customblack hover:bg-customLightGray" />
            </div>
          </div>
        </div>
        <div className="ml-2 mt-2 flex gap-1">
          {/* <p className="text-[14px] text-customblack">Ship Inst.</p> */}
          <EditableLabel
            value={labelTexts.shipInst}
            onChange={(newText) => setLabelTexts({ ...labelTexts, shipInst: newText })}
            showAsterisk={false}
            className="text-[14px] text-customblack"
          />
          <textarea
            // type="text"
            className="h-[100px] overflow-auto border bg-white focus:border-customGray focus:outline-none tablet:w-[70%] laptop:w-[70%] desktop:w-[75%] lgdesktop:w-[87%]"
          />
        </div>
        <div className="mt-3 flex w-full items-center bg-white pr-2">
          <div className="mr-1 h-[34px] w-[3px] bg-green-400" />
          <select
            className="w-full border-b border-b-gray-300 bg-white py-1 pr-4 text-[14px] shadow-sm outline-none"
            name="whereHouse"
            id="whereHouse"
          >
            <option className="text-customblack" value="volvo">
              FOB
            </option>
            <option value="saab">Saab</option>
            <option value="mercedes">Mercedes</option>
            <option value="audi">Audi</option>
          </select>

          <div className="ml-auto flex items-center gap-2">
            <div className="items-center justify-center gap-2">
              <IoAddSharp className="rounded-[4px] p-1 text-[26px] text-customblack hover:bg-customLightGray" />
            </div>
            <div className="h-[24px] w-[1px] bg-customGray"></div>
            <div className="items-center justify-center gap-2">
              <FiEdit2 className="rounded-[4px] p-1 text-[23px] text-customblack hover:bg-customLightGray" />
            </div>
          </div>
        </div>
        <div className="mt-4 flex gap-3">
          <input
            type="checkbox"
            // id={id}
            // checked={checked}
            // onChange={onChange}
            className="form-checkbox ml-2 h-5 w-5 text-blue-600"
          />
          {/* <label className="ml-2 text-[14px] text-customblack">Charge Tax</label> */}
          <EditableLabel
            value={labelTexts.chargeTax}
            onChange={(newText) => setLabelTexts({ ...labelTexts, chargeTax: newText })}
            showAsterisk={false}
            className="ml-2 text-[14px] text-customblack"
          />
        </div>
      </div>
      <div className="mt-[2px] flex w-full flex-col gap-3 md:w-1/2">
        <div className="ml-2 mt-2 flex gap-2">
          {/* <p className="text-[14px] text-customblack focus:outline-customblack">Ref#</p> */}
          <EditableLabel
            value={labelTexts.refNo}
            onChange={(newText) => setLabelTexts({ ...labelTexts, refNo: newText })}
            showAsterisk={false}
            className="text-[14px] text-customblack focus:outline-customblack"
          />
          <input
            onChange={handleInputChangeRef}
            disabled={false}
            value={ref}
            type="text"
            className="w-full border bg-white focus:border-customGray focus:outline-none"
          />
        </div>
        <div className="ml-2 mt-4 flex gap-1">
          {/* <p className="text-[14px] text-customblack focus:outline-customblack">Notes</p> */}
          <EditableLabel
            value={labelTexts.notes}
            onChange={(newText) => setLabelTexts({ ...labelTexts, notes: newText })}
            showAsterisk={false}
            className="text-[14px] text-customblack focus:outline-customblack"
          />
          <textarea
            onChange={handleInputChangeNotes}
            disabled={false}
            value={notes}
            // type="text"
            className="h-[100px] w-full border bg-white focus:border-customGray focus:outline-none"
          />
        </div>
        <div className="flex gap-3">
          <div className="ml-2 flex w-full items-center rounded-[4px] border-8 border-customgreen bg-white">
            <select
              className="w-full border-b border-b-gray-300 bg-white py-1 shadow-sm outline-none"
              name="whereHouse"
              id="whereHouse"
            >
              <option className="text-customblack" value="volvo">
                CDN$
              </option>
              {/* <option value="saab">Saab</option>
              <option value="mercedes">Mercedes</option>
              <option value="audi">Audi</option> */}
            </select>
            <div className="h-[34px] w-[14px] bg-customgreen"></div>

            <div className="flex items-center gap-2">
              <div className="items-center justify-center gap-2">
                <IoIosArrowDown className="rounded-[4px] p-1 text-[26px] text-customblack hover:bg-customLightGray" />
              </div>
            </div>
          </div>

          <div className="ml-2 flex w-full items-center rounded-[4px] border-8 border-customgreen bg-white">
            <select
              className="w-full border-b border-b-gray-300 bg-white py-1 shadow-sm outline-none"
              name="whereHouse"
              id="whereHouse"
            >
              <option className="text-customblack" value="volvo">
                AIR
              </option>
              {/* <option value="saab">Saab</option>
              <option value="mercedes">Mercedes</option>
              <option value="audi">Audi</option> */}
            </select>
            <div className="h-[34px] w-[14px] bg-customgreen"></div>

            <div className="flex items-center gap-2">
              <div className="items-center justify-center gap-2">
                <IoIosArrowDown className="rounded-[4px] p-1 text-[26px] text-customblack hover:bg-customLightGray" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NewPurchaseRightForm
