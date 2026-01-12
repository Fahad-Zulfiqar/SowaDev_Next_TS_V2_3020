import React, { useState, useEffect } from 'react'
import NewButton from '../../../../../../../components/misc/pureComponents/buttons/NewButton'
import StockOrderFormHeader from './StockOrderFormHeader';
import GridTable from '../../../../../../../components/misc/pureComponents/GridTable/GridTable';
import { DataResponse, CheckedItem, Product } from '../../../../../../../types/stock/StockState';

const StockFormDrawer:React.FC= () => {
  const [data, setData] = useState<DataResponse | null>(null);
  const [colaps, setColaps] = useState(false);
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([]);
  const [checkedAll, setCheckedAll] = useState(false);

  // function getAllTask(data) {
  //   setData(data);
  //   // ("this is data in inner grid", data.Result.Table1);
  //   setErrorM(error);
  // }

  const colapsfuncComp = () => { };
  const selectedRow = (index: number, data: Product) => {
    // ('check slected row Data and index' , index , data);
  };
  const handleCheckboxChange = (rowI: any, rowData: Product | "all") => {
    if (rowData === "all") {  // Use strict comparison
      if (!checkedAll) {
        setCheckedAll(true);
        const arr = data?.Result?.map((SData, i) => ({
          rowI: i,
          rowData: SData,
          SKU_MANUFACTURE: SData.SKU_MANUFACTURE,
        })) || [];

        setCheckedItems(arr);
      } else {
        setCheckedAll(false);
        setCheckedItems([]);
      }
    } else {
      // Now we know rowData is a Product (not "all")
      if (checked(rowI, rowData)) {
        // Remove the item if it's already checked
        setCheckedItems(checkedItems.filter((item) => item.rowI !== rowI));
      } else {
        // Add the item if it's not checked
        const newCheckedItem: CheckedItem = {
          rowI, 
          rowData,
          SKU_MANUFACTURE: rowData.SKU_MANUFACTURE,  // Add the SKU_MANUFACTURE property
        };
        setCheckedItems([...checkedItems, newCheckedItem]);
      }
    }
  };
  const checked = (rowI: number, rowData: Product | "all") => {
    return checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );
  };
  const [head, sethead] = useState([
    { title: "", slector: "", Wid: 220 },
    { title: "Date Time", slector: "DateTime", Wid: 220 },
    { title: "Message", slector: "Message", Wid: 450 },
    { title: "User", slector: "User", Wid: 250 },
  ]);

  const [row, setRow] = useState([
    {
      DateTime: "04/18/2024",
      Message: "Stock Order has been created from Receiving: REC000473",
      User: "admin",
    },
    {
      DateTime: "04/18/2024",
      Message: "Stock Order has been created from Receiving: REC000473",
      User: "admin",
    },
  ]);

  return (
    <div>
      <div className="flex w-full justify-between bg-white mb-2 rounded-t-md">
        <div className="  flex   ">
          {/* <NewButton label="Transfer"/> */}
        </div>
        <StockOrderFormHeader />
      </div>

      <div className="">

        <GridTable
          head={head}
          row={row}
          setHead={sethead}
          GridTitle="Activity"
          GridColor="green-400"
          colaps={colaps}
          setColaps={setColaps}
          colapsfunc={colapsfuncComp}
          addButton={false}
          isChecked={checked}
          handleCheckboxChange={handleCheckboxChange}
          selectedRow={selectedRow} subHead={undefined} setSubHead={undefined} GridColaps={undefined} GriddFooterAdd={undefined} SubGriddFooterAdd={undefined} MoreOpt={undefined} MoreOption={undefined} setEdite={undefined} hActive={undefined} setHActive={undefined} tableHRef={undefined} subActiveKey={undefined} subInActiveVal={undefined} subGridOpen={undefined} subRow={undefined} subAddButton={undefined} idKey={undefined} handleSubCheckboxChange={undefined} isSubChecked={undefined} Pagination={undefined} onCloseMode={undefined}        />
      </div>
    </div>


  )
}

export default StockFormDrawer
