import React from "react";
import * as dateFns from "date-fns";
// import { ExpiryDataProps } from "../../../../../../../../types/stock/StockState";

interface ExpiryDataProps {
  data?: string | null;
}

const expiryData:React.FC<ExpiryDataProps> = ({ data }) => {

  const formatDate = (dateString?: string | null) => {
    if(dateString) {

        const date = new Date(dateString);
        const month = date.getMonth() + 1;
        const day = date.getDate();
        const year = date.getFullYear();
        return `${month.toString().padStart(2, "0")}/${day
          .toString()
          .padStart(2, "0")}/${year}`;
    }
  };

  return <div className="flex w-full justify-center items-center ">{formatDate(data)}</div>;
};

export default expiryData;
