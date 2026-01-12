import React, { useEffect, useState } from "react"
import { setFcLocMax } from "../../../_redux/warehouseSlice"
import { useDispatch } from "react-redux"

interface WarehouseLocMaxProps {
  data: number
  rowData: {
    PAR_ID?: string | number | null
    // Add other properties of rowData if they exist
  }
  index: number
}

interface MaxLocationData {
  ind: number
  max: number
}

const WarehouseLocMax: React.FC<WarehouseLocMaxProps> = ({ data, rowData, index }) => {
  const [changeValue, setChangeValue] = useState<number>()
  const dispatch = useDispatch()

  useEffect(() => {
    setChangeValue(data)
  }, [data, rowData])
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setChangeValue(Number(e.target.value))
    const data: MaxLocationData = {
      ind: index,
      max: Number(e.target.value),
    }
    dispatch(setFcLocMax(data))
    // console.log("checking data", data);
  }
  return (
    <div className="flex w-full items-center justify-center px-[3px]">
      <input
        className="w-full bg-white py-[3px] text-center outline-none"
        type="number"
        onChange={handleChange}
        value={changeValue}
        disabled={rowData?.PAR_ID ? false : true}
      />
    </div>
  )
}

export default WarehouseLocMax
