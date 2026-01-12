import React from "react"
import { AuditLogUserProps } from "../../../types/PurchaseForm"

const AuditLogUser: React.FC<AuditLogUserProps> = ({ rowData }) => {
  return <div className="ml-2 flex h-full w-full items-start text-[14px] text-customblack">{rowData?.USERNAME}</div>
}

export default AuditLogUser
