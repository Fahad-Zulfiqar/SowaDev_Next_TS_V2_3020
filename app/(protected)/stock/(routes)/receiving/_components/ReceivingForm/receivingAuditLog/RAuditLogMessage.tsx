import React from "react";
import { AuditRowDataType } from "../../types/ReceivingTypes";


interface RAuditLogMessageProps {
  rowData: AuditRowDataType;
}

const RAuditLogMessage: React.FC<RAuditLogMessageProps> = ({ rowData }) => {
  return (
    <div
      className="flex ml-2 items-start h-full w-full text-[14px] text-customblack"
      dangerouslySetInnerHTML={{ __html: rowData?.MESSAGE }}
    />
  );
};

export default RAuditLogMessage;
