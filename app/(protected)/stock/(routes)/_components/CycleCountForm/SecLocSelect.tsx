import React, { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { UpdateSec } from "../../redux/CycleCountSlice"
import { RootState } from "../../../../../../redux/store"

interface SecLocSelectProps {
  data: string
  rowData: {
    PHYCOUDET_ID: string
    [key: string]: any 
  }
  index: number
}
interface CycleCountFormItem {
  PC_STATUS?: string 
  [key: string]: any 
}

interface SecLocSelectProps {
  data: string
  rowData: {
    PHYCOUDET_ID: string
    [key: string]: any 
  }
  index: number
}

const SecLocSelect: React.FC<SecLocSelectProps> = ({ data, rowData, index }) => {
  const dispatch = useDispatch()
  const secOptions = useSelector((state: RootState) => state.CycleCountSlice.LocationSecOptions)
  // const CycleCountForm = useSelector((state:RootState) => state.CycleCountSlice.CycleCountForm[0]);
  const CycleCountForm = useSelector(
    (state: RootState) => state.CycleCountSlice.CycleCountForm[0] as CycleCountFormItem
  )
  const [selectedOption, setSelectedOption] = useState(data)

  // Handler function to update selected option
  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(e.target.value)
    const data = {
      id: rowData.PHYCOUDET_ID,
      bin: e.target.value,
      ind: index,
    }
    dispatch(UpdateSec(data))
  }

  return (
    <div className="w-full">
      <form className="w-full">
        <select
          className="block w-full border-transparent bg-gray-50 p-2.5 text-sm text-gray-900 outline-none focus:border-transparent focus:outline-none focus:ring-0"
          value={selectedOption}
          onChange={handleSelectChange}
          disabled={CycleCountForm.PC_STATUS == "NEW" ? false : CycleCountForm.PC_STATUS == "Initiated" ? false : true}
        >
          {secOptions.map(
            (sec, ind) =>
              sec !== "FC" && (
                <option key={ind} value={sec}>
                  {sec}
                </option>
              )
          )}
        </select>
      </form>
    </div>
  )
}

export default SecLocSelect
