import React from "react";
import { AuditRowDataType } from "../../types/ReceivingTypes";



interface RAuditLogDateAndTimeProps {
  rowData: AuditRowDataType;
}

const RAuditLogDateAndTime: React.FC<RAuditLogDateAndTimeProps> = ({ rowData }) => {

  const formatDateAndTime = (dateTimeString: string): string => {
    const date = new Date(dateTimeString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const hours = date.getHours();
    const formattedHours = String(hours % 12 || 12).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const timeFormat = hours >= 12 ? "PM" : "AM";

    return `${year}-${month}-${day} / ${formattedHours}:${minutes} ${timeFormat}`;
  };

  return (
    <div className="flex ml-2 items-start h-full w-full text-[14px] text-customblack">
      {formatDateAndTime(rowData?.DATES)}
    </div>
  );
};

export default RAuditLogDateAndTime;
