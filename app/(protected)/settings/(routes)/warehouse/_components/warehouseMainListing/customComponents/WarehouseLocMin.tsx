import React, { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { setFcLocMin } from "../../../_redux/warehouseSlice"

interface WarehouseLocMinProps {
  data: number
  rowData: {
    PAR_ID?: string | number | null
    // Add other properties of rowData if needed
  }
  index: number
}

interface MinLocationData {
  ind: number
  min: number
}

const WarehouseLocMin: React.FC<WarehouseLocMinProps> = ({ data, rowData, index }) => {
  const [changeValue, setChangeValue] = useState<number>()
  useEffect(() => {
    setChangeValue(data)
  }, [data, rowData])
  const dispatch = useDispatch()
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setChangeValue(Number(e.target.value))
    const data: MinLocationData = {
      ind: index,
      min: Number(e.target.value),
    }
    dispatch(setFcLocMin(data))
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

export default WarehouseLocMin
