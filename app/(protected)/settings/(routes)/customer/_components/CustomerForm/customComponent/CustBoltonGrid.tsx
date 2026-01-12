import React, { useEffect, useState } from "react";
import GridTable from "../../../../../../../../components/misc/pureComponents/GridTable/GridTable";
import { useSelector } from "react-redux";
import CustListPrice from "./CustListPrice";
import Loading from "../../../../../../../../components/misc/loader/loading";
import { RootState } from "../../../../../../../../redux/store";
import { PartPriceOverrideItem, CheckedItem } from "../../../types/customer.types";

const CustBoltonGrid: React.FC = () => {
  const [row, setRow] = useState<PartPriceOverrideItem[]>([]);
  const [checkedAll, setCheckedAll] = useState<boolean>(false);
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([]);
  const [colaps, setColaps] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  const partPriceOverrideList = useSelector(
    (state: RootState) => state.customerSlice.partPriceOverrideList
  ) as PartPriceOverrideItem[];

  const filterBolton = partPriceOverrideList.filter(
    (item) => item.BOLTON_FLAG === "Y"
  );

  useEffect(() => {
    setLoading(false);
  }, [filterBolton]);

  const [head, setHead] = useState<any[]>([
    { title: "", slector: "", Wid: 0 },
    {
      title: "SKU",
      slector: "SKU",
      Wid: 150,
    },
    {
      title: "Details",
      slector: "SKU_DESCRIPTION",
      Wid: 120,
    },
    {
      title: "MSRP",
      slector: "MSRP",
      Wid: 120,
    },
    {
      title: "List Price",
      slector: "LIST_PRICE",
      customComp: CustListPrice,
      Wid: 120,
    },
  ]);

  const colapsfunc = () => {
    setColaps(!colaps);
  };

  const checked = (rowI: number, rowData: PartPriceOverrideItem): boolean => {
    return checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );
  };

  const handleCheckboxChange = (
    rowI: number,
    rowData: PartPriceOverrideItem,
    data?: { Result: PartPriceOverrideItem[] },
    isAll?: boolean // new optional flag to signal 'Select All'
  ) => {
    if (isAll && !checkedAll) {
      setCheckedAll(true);
      const newData = data?.Result.map((SData, i) => ({
        rowI: i,
        rowData: SData,
      })) || [];
      setCheckedItems(newData);
    } else if (isAll && checkedAll) {
      setCheckedAll(false);
      setCheckedItems([]);
    } else {
      if (checked(rowI, rowData)) {
        setCheckedItems(
          checkedItems.filter(
            (item) => item.rowI !== rowI || item.rowData !== rowData
          )
        );
      } else {
        setCheckedItems([...checkedItems, { rowI, rowData }]);
      }
    }
  };
  

  return (
    <div className="flex flex-col gap-4 w-full h-full justify-between bg-white mb-2 rounded-t-md">
      {loading && <Loading />}

      <div>
        <GridTable
          head={head}
          row={filterBolton}
          setHead={setHead}
          GridColor="#4ade80"
          GridColaps={true}
          colaps={colaps}
          setColaps={setColaps}
          colapsfunc={colapsfunc}
          addButton={false}
          isChecked={checked}
          checkBoxShow={false}
          moreOptShow={false}
          // Pagination={true}
          handleCheckboxChange={handleCheckboxChange} subHead={undefined} setSubHead={undefined} GridTitle={undefined} GriddFooterAdd={undefined} SubGriddFooterAdd={undefined} selectedRow={undefined} MoreOpt={undefined} MoreOption={undefined} onCloseMode={undefined} setEdite={undefined} hActive={undefined} setHActive={undefined} tableHRef={undefined} subActiveKey={undefined} subInActiveVal={undefined} subGridOpen={undefined} subRow={undefined} subAddButton={undefined} idKey={undefined} handleSubCheckboxChange={undefined} isSubChecked={undefined} countName={undefined}        />
      </div>
    </div>
  );
};

export default CustBoltonGrid;




// import React, { useEffect, useState } from "react";
// import GridTable from "../../../../../../../../components/misc/pureComponents/GridTable/GridTable";
// import { useSelector } from "react-redux";
// import CustListPrice from "./CustListPrice";
// import Loading from "../../../../../../../../components/misc/loader/loading";

// const CustBoltonGrid = () => {
//   const [row, setRow] = useState([]);
//   const [checkedAll, setCheckedAll] = useState(false);
//   const [checkedItems, setCheckedItems] = useState([]);
//   const [colaps, setColaps] = useState(false);
//   const [loading, setLoading] = useState(true);

//   const partPriceOverrideList = useSelector(
//     (state) => state.customerSlice.partPriceOverrideList
//   );
//   const filterBolton = partPriceOverrideList.filter(
//     (item) => item.BOLTON_FLAG === "Y"
//   );
//   useEffect(() => {
//     setLoading(false);
//   }, [filterBolton]);
//   const [head, setHead] = useState([
//     { title: "", slector: "", Wid: 0 },
//     {
//       title: "SKU",
//       slector: "SKU",

//       Wid: 150,
//     },

//     {
//       title: "Details",
//       slector: "SKU_DESCRIPTION",

//       Wid: 120,
//     },
//     {
//       title: "MSRP",
//       slector: "MSRP",

//       Wid: 120,
//     },
//     {
//       title: "List Price",
//       slector: "LIST_PRICE",
//       customComp: CustListPrice,
//       Wid: 120,
//     },
//   ]);

//   const colapsfunc = () => {
//     setColaps(!colaps);
//   };

//   const checked = (rowI, rowData) => {
//     return checkedItems.some(
//       (item) => item.rowI === rowI && item.rowData === rowData
//     );
//   };

//   const handleCheckboxChange = (rowI, rowData, data) => {
//     if (rowData == "all" && !checkedAll) {
//       setCheckedAll(true);
//       const data = row.Result.map((SData, i) => {
//         return { rowI: i, rowData: SData };
//       });
//       setCheckedItems(data);
//     } else if (rowData == "all" && checkedAll) {
//       setCheckedAll(false);
//       setCheckedItems([]);
//     } else {
//       if (checked(rowI, rowData)) {
//         setCheckedItems(
//           checkedItems.filter(
//             (item) => item.rowI !== rowI || item.rowData !== rowData
//           )
//         );
//       } else {
//         setCheckedItems([...checkedItems, { rowI, rowData }]);
//       }
//     }
//   };
//   return (
//     <div className="flex flex-col gap-4 w-full h-full justify-between bg-white mb-2 rounded-t-md">
//       {loading == true && <Loading />}

//       <div>
//         <GridTable
//           head={head}
//           row={filterBolton}
//           setHead={setHead}
//           GridColor="#4ade80"
//           GridColaps={true}
//           colaps={colaps}
//           setColaps={setColaps}
//           colapsfunc={colapsfunc}
//           addButton={false}
//           isChecked={checked}
//           checkBoxShow={false}
//           moreOptShow={false}
//           Pagination={true}
//           handleCheckboxChange={handleCheckboxChange}
//         />
//       </div>
//     </div>
//   );
// };

// export default CustBoltonGrid;
