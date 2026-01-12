import React, { useState } from "react";
import GridTable from "../../../../../../../../components/misc/pureComponents/GridTable/GridTable";
import {
  GridHead,
  RowItem,
  CheckedItem,
} from "../../../../../types/salesOrder.types";

const NewSalesOrderKitGrid: React.FC = () => {
  const [checkedAll, setCheckedAll] = useState<boolean>(false);
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([]);
  const [colaps, setColaps] = useState<boolean>(false);
  const [row, setRow] = useState<RowItem[]>([]);

  const [head, setHead] = useState<GridHead[]>([
    { title: "SKU", slector: "PAR_CODE", Wid: 220 },
    { title: "Barcode", slector: "BARCODE_NUMBER", Wid: 150 },
    { title: "Description", slector: "DESCRIPTION", Wid: 200 },
    { title: "PG", slector: "PURCHASE_GROUP", Wid: 150 },
    { title: "Lot", slector: "ASSIGNED_LOTS", Wid: 150 },
    { title: "Expiry", slector: "EXPIRY", Wid: 150 },
    { title: "OH QTY", slector: "OH_QTY_LOT", Wid: 150 },
    { title: "AV QTY", slector: "AVL_QTY_LOT", Wid: 150 },
    { title: "Kit QTY", slector: "QUANTITY", Wid: 150 },
    { title: "Cost", slector: "STANDARD_COST", Wid: 150 },
    { title: "Price", slector: "PRICE", Wid: 150 },
  ]);

  const [scrollChange, setScrollChange] = useState<number>(1);

  const colapsfuncComp = (): void => {};

  const selectedRow = (index: number, data: RowItem): void => {};

  const handleCheckboxChange = (rowI: number, rowData: RowItem | "all"): void => {
    if (rowData === "all" && !checkedAll) {
      setCheckedAll(true);
      const arr = row.map((SData, i) => ({ rowI: i, rowData: SData }));
      setCheckedItems(arr);
    } else if (rowData === "all" && checkedAll) {
      setCheckedAll(false);
      setCheckedItems([]);
    } else {
      if (checked(rowI, rowData as RowItem)) {
        setCheckedItems(
          checkedItems.filter(
            (item) => item.rowI !== rowI && item.rowData !== rowData
          )
        );
      } else {
        setCheckedItems([...checkedItems, { rowI, rowData: rowData as RowItem }]);
      }
    }
  };

  const checked = (rowI: number, rowData: RowItem): boolean => {
    return checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );
  };

  return (
    <div>
      <GridTable
        head={head}
        row={row}
        setHead={setHead}
        GridTitle="Kit"
        GridColor="#4ade80"
        GridColaps={false}
        colaps={colaps}
        setColaps={setColaps}
        colapsfunc={colapsfuncComp}
        addButton={false}
        isChecked={checked}
        handleCheckboxChange={handleCheckboxChange}
        selectedRow={selectedRow} subHead={undefined} setSubHead={undefined} GriddFooterAdd={undefined} SubGriddFooterAdd={undefined} MoreOpt={undefined} MoreOption={undefined} onCloseMode={undefined} setEdite={undefined} hActive={undefined} setHActive={undefined} tableHRef={undefined} subActiveKey={undefined} subInActiveVal={undefined} subGridOpen={undefined} subRow={undefined} subAddButton={undefined} idKey={undefined} handleSubCheckboxChange={undefined} isSubChecked={undefined} Pagination={undefined}      />
    </div>
  );
};

export default NewSalesOrderKitGrid;



// import React from "react";
// import GridTable from "../../../../../../../../components/misc/pureComponents/GridTable/GridTable";
// import { useState } from "react";
// const NewSalesOrderKitGrid = () => {
//   const [checkedAll, setCheckedAll] = useState(false);
//   const [checkedItems, setCheckedItems] = useState([]);
//   const [colaps, setColaps] = useState(false);

//   const [head, setHead] = useState([
//     { title: "SKU", slector: "PAR_CODE", Wid: 220 },
//     { title: "Barcode", slector: "BARCODE_NUMBER", Wid: 150 },
//     { title: "Description", slector: "DESCRIPTION", Wid: 200 },
//     {
//       title: "PG",
//       slector: "PURCHASE_GROUP",
//       //  customComp: PMKitPurchaseG,
//       Wid: 150,
//     },
//     {
//       title: "Lot",
//       slector: "ASSIGNED_LOTS",
//       //  customComp: PMKitLotNum,
//       Wid: 150,
//     },
//     { title: "Expiry", slector: "EXPIRY", Wid: 150 },
//     { title: "OH QTY", slector: "OH_QTY_LOT", Wid: 150 },
//     { title: "AV QTY", slector: "AVL_QTY_LOT", Wid: 150 },
//     {
//       title: "Kit QTY",
//       slector: "QUANTITY",
//       //  customComp: PMKitQty,
//       Wid: 150,
//     },
//     { title: "Cost", slector: "STANDARD_COST", Wid: 150 },
//     { title: "Price", slector: "PRICE", Wid: 150 },
//   ]);

//   const [scrollChange, setScrollChange] = useState(1);

//   // const activeGridRef = useRef(null);
//   const colapsfuncComp = () => {};
//   const selectedRow = (index, data) => {};
//   const handleCheckboxChange = (rowI, rowData) => {
//     if (rowData == "all" && checkedAll == false) {
//       setCheckedAll(true);
//       const arr = data?.Result.map((SData, i) => {
//         let obj = {};
//         obj = { rowI: i, rowData: SData };

//         return obj;
//       });

//       setCheckedItems(arr);
//     } else if (rowData == "all" && checkedAll == true) {
//       setCheckedAll(false);
//       setCheckedItems([]);
//     } else {
//       if (checked(rowI, rowData)) {
//         // Remove the item if it's already checked
//         setCheckedItems(
//           checkedItems.filter(
//             (item) => item.rowI !== rowI && item.rowData !== rowData
//           )
//         );
//       } else {
//         // Add the item if it's not checked
//         setCheckedItems([...checkedItems, { rowI, rowData }]);
//       }
//     }
//   };
//   const checked = (rowI, rowData) => {
//     return checkedItems.some(
//       (item) => item.rowI === rowI && item.rowData === rowData
//     );
//   };
//   // useEffect(() => {
//   //   const container = activeGridRef.current;

//   //   const handleOverflowChange = (entries) => {
//   //     setScrollChange((pre) => pre + 1);
//   //   };
//   //   const resizeObserver = new ResizeObserver(handleOverflowChange);
//   //   resizeObserver.observe(container);

//   //   return () => {
//   //     resizeObserver.disconnect();
//   //   };
//   // }, []);
//   const [row, setRow] = useState([]);
//   return (
//     <div>
//       <GridTable
//         head={head}
//         row={row}
//         setHead={setHead}
//         GridTitle="Kit"
//         GridColor="#4ade80"
//         GridColaps={false}
//         colaps={colaps}
//         setColaps={setColaps}
//         colapsfunc={colapsfuncComp}
//         addButton={false}
//         isChecked={checked}
//         handleCheckboxChange={handleCheckboxChange}
//         selectedRow={selectedRow}
//         // MoreOpt={PurchaseMoreOption}
//       />
//     </div>
//   );
// };

// export default NewSalesOrderKitGrid;
