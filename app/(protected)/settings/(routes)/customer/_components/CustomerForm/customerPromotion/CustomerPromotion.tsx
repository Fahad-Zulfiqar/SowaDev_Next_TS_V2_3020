import React, { useState } from "react";
import GridTable from "../../../../../../../../components/misc/pureComponents/GridTable/GridTable";
import DropdownMenu from "../../../../../../../../components/misc/pureComponents/buttons/DropdownMenu";
import PromoValue from "./customComponents/PromoValue";
import PromoMinMax from "./customComponents/PromoMinMax";
import AddPromo from "./customComponents/AddPromo";
import PromoMoreOption from "./customComponents/PromoMoreOption";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../../../../redux/store";

interface CheckedItem {
  rowI: number;
  rowData: any;
}

interface HeadItem {
  title: string;
  slector: string;
  Wid: number;
  customComp?: React.FC<{ rowData: any }>;
}

const CustomerPromotion: React.FC = () => {
  const [checkedAll, setCheckedAll] = useState<boolean>(false);
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([]);
  const [colaps, setColaps] = useState<boolean>(false);
  const promoDetails = useSelector((state: RootState) => state.customerSlice.promoDetails);
  const [row, setRow] = useState<any[]>([]);

  const [head, setHead] = useState<HeadItem[]>([
    { title: "", slector: "", Wid: 0 },
    { title: "Promo Name", slector: "NAME", Wid: 150 },
    { title: "Customer Name", slector: "CUSTOMER_NAME", Wid: 120 },
    { title: "Promo Start", slector: "PROMO_START_DATE", Wid: 120 },
    { title: "Promo End", slector: "PROMO_END_DATE", Wid: 120 },
    { title: "Group", slector: "PURCHASE_GROUP", Wid: 120 },
    { title: "Promo", slector: "PROMO_VALUE", customComp: PromoValue, Wid: 120 },
    { title: "Min/Max", slector: "MINIMUM_QUANTITY", customComp: PromoMinMax, Wid: 120 },
  ]);

  const colapsfunc = () => {
    setColaps(!colaps);
  };

  const checked = (rowI: number, rowData: any): boolean => {
    return checkedItems.some((item) => item.rowI === rowI && item.rowData === rowData);
  };

  const handleCheckboxChange = (rowI: number, rowData: any, data: any) => {
    if (rowData === "all" && !checkedAll) {
      setCheckedAll(true);
      const data = (row as any).Result.map((SData: any, i: number) => {
        return { rowI: i, rowData: SData };
      });
      setCheckedItems(data);
    } else if (rowData === "all" && checkedAll) {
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
    <div className="h-[98%] mt-[4px] gap-2 flex rounded-lg">
      <div className="flex flex-col relative border lgdesktop:w-[100%] desktop:w-[100%] laptop:w-[100%] tablet:w-[100%] rounded-md bg-white">
        <div className="py-2 ml-[50px]">
          <DropdownMenu label="Apply" handleClick={() => { } } options={undefined} Icon={undefined} setIsOpen={undefined} isOpen={undefined} />
        </div>

        <div className="py-1 w-full bg-gray-100"></div>
        <GridTable
          head={head}
          row={promoDetails}
          setHead={setHead}
          GridTitle="Promotion"
          GridColor="#4ade80"
          GridColaps={false}
          colaps={colaps}
          setColaps={setColaps}
          colapsfunc={colapsfunc}
          addButton={true}
          GriddFooterAdd={AddPromo}
          isChecked={checked}
          checkBoxShow={false}
          MoreOption={PromoMoreOption}
          MoreOpt={PromoMoreOption}
          moreOptShow={false}
          handleCheckboxChange={handleCheckboxChange} subHead={undefined} setSubHead={undefined} SubGriddFooterAdd={undefined} selectedRow={undefined} onCloseMode={undefined} setEdite={undefined} hActive={undefined} setHActive={undefined} tableHRef={undefined} subActiveKey={undefined} subInActiveVal={undefined} subGridOpen={undefined} subRow={undefined} subAddButton={undefined} idKey={undefined} handleSubCheckboxChange={undefined} isSubChecked={undefined} Pagination={undefined}        />
      </div>
    </div>
  );
};

export default CustomerPromotion;




// import React from "react";
// import { useState } from "react";
// import GridTable from "../../../../../../../../components/misc/pureComponents/GridTable/GridTable";
// import DropdownMenu from "../../../../../../../../components/misc/pureComponents/buttons/DropdownMenu";
// import PromoValue from "./customComponents/PromoValue";
// import PromoMinMax from "./customComponents/PromoMinMax";
// import AddPromo from "./customComponents/AddPromo";
// import PromoMoreOption from "./customComponents/PromoMoreOption";
// import { useSelector } from "react-redux";

// const CustomerPromotion = () => {
//   const [checkedAll, setCheckedAll] = useState(false);
//   const [checkedItems, setCheckedItems] = useState([]);
//   const [colaps, setColaps] = useState(false);
//   const promoDetails = useSelector((state) => state.customerSlice.promoDetails);
//   const [row, setRow] = useState([]);
//   const [head, setHead] = useState([
//     { title: "", slector: "", Wid: 0 },
//     {
//       title: "Promo Name",
//       slector: "NAME",
//       //   customComp: DateandTime,
//       Wid: 150,
//     },

//     {
//       title: "Customer Name",
//       slector: "CUSTOMER_NAME",
//       //   customComp: Message,
//       Wid: 120,
//     },
//     {
//       title: "Promo Start",
//       slector: "PROMO_START_DATE",
//       //   customComp: Message,
//       Wid: 120,
//     },
//     {
//       title: "Promo End",
//       slector: "PROMO_END_DATE",
//       //   customComp: Message,
//       Wid: 120,
//     },
//     {
//       title: "Group",
//       slector: "PURCHASE_GROUP",
//       //   customComp: Message,
//       Wid: 120,
//     },
//     {
//       title: "Promo",
//       slector: "PROMO_VALUE",
//       customComp: PromoValue,
//       Wid: 120,
//     },
//     {
//       title: "Min/Max",
//       slector: "MINIMUM_QUANTITY",
//       customComp: PromoMinMax,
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
//     <div className="  h-[98%] mt-[4px] gap-2 flex rounded-lg">
//       <div
//         className=" flex flex-col relative border lgdesktop:w-[100%] desktop:w-[100%] laptop:w-[100%] tablet:w-[100%]
//           rounded-md bg-white  "
//       >
//         <div className="py-2 ml-[50px]">
//           <DropdownMenu label="Apply" handleClick={() => {}} />
//         </div>

//         <div className="py-1 w-full bg-gray-100"></div>
//         <GridTable
//           head={head}
//           row={promoDetails}
//           setHead={setHead}
//           GridTitle="Promotion"
//           GridColor="#4ade80"
//           GridColaps={false}
//           colaps={colaps}
//           setColaps={setColaps}
//           colapsfunc={colapsfunc}
//           addButton={true}
//           GriddFooterAdd={AddPromo}
//           isChecked={checked}
//           checkBoxShow={false}
//           MoreOption={PromoMoreOption}
//           MoreOpt={PromoMoreOption}
//           moreOptShow={false}
//           handleCheckboxChange={handleCheckboxChange}
//         />
//         {/* {isEMessage && (
//           <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />
//         )} */}
//       </div>
//     </div>
//   );
// };

// export default CustomerPromotion;
