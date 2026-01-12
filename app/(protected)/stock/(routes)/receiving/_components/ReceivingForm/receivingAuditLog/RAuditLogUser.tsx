import React from "react";
import { AuditRowDataType } from "../../types/ReceivingTypes";


interface RAuditLogUserProps {
  rowData: AuditRowDataType;
}

const RAuditLogUser: React.FC<RAuditLogUserProps> = ({ rowData }) => {
  return (
    <div className="flex ml-2 items-start h-full w-full text-[14px] text-customblack">
      {rowData?.USERNAME}
    </div>
  );
};

export default RAuditLogUser;
