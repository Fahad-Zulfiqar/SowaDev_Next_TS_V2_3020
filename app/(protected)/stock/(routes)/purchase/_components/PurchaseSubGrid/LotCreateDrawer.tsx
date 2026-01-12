import React from "react"
import CreateLot from "./../CreateLot"

interface SkuData {
  PURORD_ID: string
  PAR_ID: string
  PART_NUMBER: string
}

interface CreateLotProps {
  rowData: SkuData
  newLotNumber: (lotData: { data: any; newLot: string }) => void
}

function LotCreateDrawer({ rowData, newLotNumber }: CreateLotProps) {
  return (
    <>
      <div className="mb-2 flex h-full w-full flex-col justify-between gap-4 rounded-t-md bg-[url('/lotVeactor.png')] bg-[length:380px] bg-center bg-no-repeat">
        <CreateLot skuData={rowData} newLotNumber={newLotNumber} />
      </div>
    </>
  )
}

export default LotCreateDrawer
