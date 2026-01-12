import React, { useEffect, useState } from "react"
import { setFcLocReorder } from "../../../_redux/warehouseSlice"
import { useDispatch } from "react-redux"

interface WarehouseLocReorderProps {
  data: number
  rowData: {
    PAR_ID?: string | number | null
    // Add other properties of rowData if needed
  }
  index: number
}

interface ReorderLocationData {
  ind: number
  reorder: number
}

const WarehouseLocReorder: React.FC<WarehouseLocReorderProps> = ({ data, rowData, index }) => {
  const [changeValue, setChangeValue] = useState<number>()
  const dispatch = useDispatch()

  useEffect(() => {
    setChangeValue(data)
  }, [data, rowData])
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setChangeValue(Number(e.target.value))
    const data: ReorderLocationData = {
      ind: index,
      reorder: Number(e.target.value),
    }
    dispatch(setFcLocReorder(data))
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

export default WarehouseLocReorder
