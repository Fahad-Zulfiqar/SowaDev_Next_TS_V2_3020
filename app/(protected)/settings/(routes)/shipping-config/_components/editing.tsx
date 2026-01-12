import React from 'react';

interface EditingProps {
  rowData: Record<string, any>; // You can replace this with a more specific type if available
}

const Editing: React.FC<EditingProps> = ({ rowData }) => {
  console.log(rowData, "rowdata");

  return <div>hello</div>;
};

export default Editing;



// import React from 'react'

// export default function Editing({rowData}) {
//     console.log(rowData,"rowdata");
    
//   return (
//     <div>
//     hello
//     </div>
//   )
// }
