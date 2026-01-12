import React, { useState } from "react"
import { FiEdit2 } from "react-icons/fi"
import { IoIosArrowDown } from "react-icons/io"
import { IoAddSharp } from "react-icons/io5"
import { useDispatch, useSelector } from "react-redux"
import { RootState } from "../../../../../../../../redux/store"
import { setFormData } from "../../../redux/stockSlice"
import EditableLabel from "../../../../../../../../components/misc/globalComponents/label/EditableLabel"

interface labelTexts {
  recNo: string
  rDate: string
  refNo: string
  notes: string
}

const StockOrderRightForm = () => {
  const dispatch = useDispatch()
  const subData = useSelector((state: RootState) => state.stockSlices.subData)

  const dateFormat = (dateGet: string | number | Date) => {
    const date = new Date(dateGet)
    const formattedDate = `${(date.getMonth() + 1).toString().padStart(2, "0")}-${date
      .getDate()
      .toString()
      .padStart(2, "0")}-${date.getFullYear()}`
    return formattedDate
  }

  const Notes = subData[0]?.form[0].STOCK_NOTES
  const Reference = subData[0]?.form[0].STOCK_REFERENCE_NUMBER

  const [labelTexts, setLabelTexts] = useState({
    recNo: "Rec#",
    refNo: "Ref#",
    rDate: "R.Date",
    notes: "Notes",
  })

  const handleInputChangeRef = (e: { target: { value: any } }) => {
    dispatch(setFormData({ value: e.target.value, field: "ref" }))
  }
  const handleInputChangeNotes = (e: { target: { value: any } }) => {
    dispatch(setFormData({ value: e.target.value, field: "notes" }))
  }

  return (
    <div className="flex h-full w-full flex-col items-start gap-10 rounded-[6px] border border-customgreen bg-[#e1eff2] px-6 py-3 shadow-md shadow-blue-50 md:flex-row">
      <div className="flex w-full flex-col gap-3 md:w-1/2">
        {/* <div className="flex  items-center w-full bg-white  rounded-[4px] border-8 border-customgreen ">
          <select
            className="border-b border-b-gray-300  bg-white  w-full shadow-sm outline-none"
            name="whereHouse"
            id="whereHouse"
            disabled="true"
          >
            <option className="text-customblack ml-2" value="volvo">
              FEDEX
            </option>
            <option value="saab">Saab</option>
          <option value="mercedes">Mercedes</option>
          <option value="audi">Audi</option>
          </select>

          <div className="flex gap-2 items-center">
            <div className="justify-center items-center gap-2 ml-3">
              <IoAddSharp className="text-[26px] text-customblack p-1 rounded-[4px] hover:bg-customLightGray" />
            </div>
            <div className="bg-customGray h-[24px] w-[1px]"></div>
            <div className="justify-center items-center gap-2">
              <FiEdit2 className="text-[23px] text-customblack p-1 rounded-[4px] hover:bg-customLightGray" />
            </div>
          </div>
        </div> */}
        <div className="ml-2 mt-2 flex gap-2">
          {/* <p className="text-[14px] text-customblack focus:outline-customblack mr-[10px]">
            Rec#
          </p> */}
          <EditableLabel
            value={labelTexts.recNo}
            onChange={(newText) => setLabelTexts({ ...labelTexts, recNo: newText })}
            showAsterisk={false}
            className="mr-[10px] text-[14px] text-customblack focus:outline-customblack"
          />
          <div className="w-full bg-white">
            <span className="text-[14px] text-customblack">{subData[0]?.form[0]?.RECEIVING_NUMBER}</span>
          </div>
          {/* <input  disabled={false}   type="text" className="w-full bg-white focus:outline-none border focus:border-customGray" /> */}
        </div>
        <div className="ml-2 mt-2 flex gap-2">
          {/* <p className="text-[14px] text-customblack focus:outline-customblack">
            R.Date
          </p> */}
          <EditableLabel
            value={labelTexts.rDate}
            onChange={(newText) => setLabelTexts({ ...labelTexts, rDate: newText })}
            showAsterisk={false}
            className="mr-[10px] text-[14px] text-customblack focus:outline-customblack"
          />
          <div className="w-full bg-white">
            <span className="text-[14px] text-customblack">{dateFormat(subData[0]?.form[0]?.RECEIVING_DATE)}</span>
          </div>
          {/* <input  disabled={false}   type="text" className="w-full bg-white focus:outline-none border focus:border-customGray" /> */}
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
            {/* <option value="saab">Saab</option>
              <option value="mercedes">Mercedes</option>
              <option value="audi">Audi</option> */}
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
        {/* <div className="flex gap-3 mt-4">
           <input
        type="checkbox"
        // id={id}
        // checked={checked}
        // onChange={onChange}
        className="form-checkbox h-5 w-5 ml-2 text-blue-600"
      />
      <label  className="ml-2 text-[14px] text-customblack">Charge Tax</label>
        </div> */}
      </div>
      <div className="mt-[2px] flex w-full flex-col gap-3 md:w-1/2">
        <div className="ml-2 mt-2 flex gap-2">
          {/* <p className="text-[14px] text-customblack focus:outline-customblack">
            Ref#
          </p> */}
          <EditableLabel
            value={labelTexts.refNo}
            onChange={(newText) => setLabelTexts({ ...labelTexts, refNo: newText })}
            showAsterisk={false}
            className="mr-[10px] text-[14px] text-customblack focus:outline-customblack"
          />
          <input
            onChange={handleInputChangeRef}
            disabled={false}
            value={Reference ?? ""}
            type="text"
            className="w-full border bg-white focus:border-customGray focus:outline-none"
          />
        </div>
        <div className="ml-2 mt-4 flex gap-1">
          {/* <p className="text-[14px] text-customblack focus:outline-customblack">
            Notes
          </p> */}
          <EditableLabel
            value={labelTexts.notes}
            onChange={(newText) => setLabelTexts({ ...labelTexts, notes: newText })}
            showAsterisk={false}
            className="mr-[10px] text-[14px] text-customblack focus:outline-customblack"
          />
          <textarea
            onChange={handleInputChangeNotes}
            disabled={false}
            value={Notes ?? ""}
            className="h-[100px] w-full border bg-white focus:border-customGray focus:outline-none"
          />
        </div>
        <div className="flex gap-3">
          {/* <div className="flex ml-2 items-center w-full bg-white  rounded-[4px] border-8 border-customgreen ">
            <select
              className="border-b  border-b-gray-300 py-1 bg-white   w-full shadow-sm outline-none"
              name="whereHouse"
              id="whereHouse"
            >
              <option className="text-customblack" value="volvo">
                CDN$
              </option>
              <option value="saab">Saab</option>
              <option value="mercedes">Mercedes</option>
              <option value="audi">Audi</option>
            </select>
            <div className="bg-customgreen h-[34px] w-[14px]"></div>

            <div className="flex gap-2 items-center">
              <div className="justify-center items-center gap-2 ">
                <IoIosArrowDown className="text-[26px] text-customblack p-1 rounded-[4px] hover:bg-customLightGray" />
              </div>
              
            </div>
          </div> */}

          {/* <div className="flex ml-2 items-center w-full bg-white  rounded-[4px] border-8 border-customgreen ">
            <select
              className="border-b  border-b-gray-300 py-1 bg-white   w-full shadow-sm outline-none"
              name="whereHouse"
              id="whereHouse"
            >
              <option className="text-customblack" value="volvo">
                AIR
              </option>
              <option value="saab">Saab</option>
              <option value="mercedes">Mercedes</option>
              <option value="audi">Audi</option>
            </select>
            <div className="bg-customgreen h-[34px] w-[14px]"></div>

            <div className="flex gap-2 items-center">
              <div className="justify-center items-center gap-2 ">
                <IoIosArrowDown className="text-[26px] text-customblack p-1 rounded-[4px] hover:bg-customLightGray" />
              </div>
              
            </div>
          </div> */}
        </div>
      </div>
    </div>
  )
}

export default StockOrderRightForm
