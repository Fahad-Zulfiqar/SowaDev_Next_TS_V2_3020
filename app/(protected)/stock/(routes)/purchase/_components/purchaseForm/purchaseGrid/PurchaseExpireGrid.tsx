import React from "react"


const PurchaseExpireGrid: React.FC = ({ rowData }:any) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const month = date.getMonth() + 1
    const day = date.getDate()
    const year = date.getFullYear()
    return `${month.toString().padStart(2, "0")}/${day.toString().padStart(2, "0")}/${year}`
  }

  const isExpired = rowData.EXPIRY_DATE && new Date(rowData.EXPIRY_DATE) < new Date()

  return (
    <div
      className={`flex h-full w-full items-center justify-center text-[14px] ${
        isExpired ? "text-red-600" : "text-customblack"
      }`}
    >
      {rowData?.EXPIRY_DATE && formatDate(rowData?.EXPIRY_DATE)}
    </div>
  )
}

export default PurchaseExpireGrid
