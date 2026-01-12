import React from "react"
import { AuditLogMessageProps } from "../../../types/PurchaseForm"



const AuditLogMessage: React.FC<AuditLogMessageProps> = ({ rowData }) => {
  return (
    <div
      className="ml-2 flex h-full w-full items-start text-[14px] text-customblack"
      dangerouslySetInnerHTML={{ __html: rowData?.MESSAGE || "" }}
    />
  )
}

export default AuditLogMessage
