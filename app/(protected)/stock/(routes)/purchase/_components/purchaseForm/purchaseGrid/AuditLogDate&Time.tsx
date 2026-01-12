import React from "react"
import { AuditLogDateAndTimeProps } from "../../../types/PurchaseForm"

const AuditLogDateAndTime: React.FC<AuditLogDateAndTimeProps> = ({ rowData }) => {
  const formatDateAndTime = (dateTimeString: string) => {
    const date = new Date(dateTimeString)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const day = String(date.getDate()).padStart(2, "0")
    const hours = String(date.getHours()).padStart(2, "0")
    const minutes = String(date.getMinutes()).padStart(2, "0")
    const timeFormat = Number(hours) >= 12 ? "PM" : "AM"

    return `${year}-${month}-${day} / ${hours}:${minutes} ${timeFormat}`
  }

  return (
    <div className="ml-2 flex h-full w-full items-start text-[14px] text-customblack">
      {formatDateAndTime(rowData?.DATES || "")}
    </div>
  )
}

export default AuditLogDateAndTime
