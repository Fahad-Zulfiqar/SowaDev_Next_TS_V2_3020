import React from "react";
import parse from "html-react-parser";

interface MessageProps {
  rowData: {
    MESSAGE?: string;
    [key: string]: any;
  };
}

export const Message: React.FC<MessageProps> = ({ rowData }) => {
  return (
    <div className="text-gray-500 text-[14px] flex p-2 flex-wrap">
      {parse(rowData.MESSAGE || "")}
    </div>
  );
};



// import React from 'react'
// import parse from "html-react-parser"
// export const Message = ({data,rowData,index}) => {
 
//   return (
//     <div className='text-gray-500 text-[14px] flex p-2 flex-wrap'>
//       {parse(data)}
//       </div>
//   )
// }
