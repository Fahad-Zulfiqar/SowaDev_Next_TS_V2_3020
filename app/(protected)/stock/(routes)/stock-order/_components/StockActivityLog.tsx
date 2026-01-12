"use client";

import GridTable from "../../../../../../components/misc/pureComponents/GridTable/GridTable";

import React, { useState, useEffect } from "react";
// import ModalOpen from '../../../../../../components/misc/GridTable/ModalOpen'
import useApiFetch from "../../../../../../customHook/useApiFetch";
import { useSelector } from "react-redux";
import DateandTime from './../../../../../../components/misc/globalComponents/activitylog/DateandTime';
import User from './../../../../../../components/misc/globalComponents/activitylog/User';
import Message from './../../../../../../components/misc/globalComponents/activitylog/Message';
import { RootState } from '../../../../../../redux/store';
import { AuditLogApiResponse ,AuditLogItem } from "../../../../../../types/stock/StockState";


type CheckedItem = {
  rowI: number;
  rowData: AuditLogItem;
};


function StockActivityLog() {
  const [data, setData] = useState<AuditLogItem[]>([]);
  const [errorM, setErrorM] = useState<string | null>();

  let [error, sendRequest] = useApiFetch();
  const [colaps, setColaps] = useState(false);
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([]);
  const [checkedAll, setCheckedAll] = useState(false);
  const stockOrderFormDataId = useSelector((state: RootState) => state.stockSlices.stockOrderFormDataId);

  const apiUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/GetAuditLog`;
  const accessToken =
    typeof localStorage !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;

 

  const colapsfuncComp = () => { };
  const selectedRow = (index: any, data: any) => {
   
  };
  // const handleCheckboxChange = (rowI: number, rowData:AuditLogItem | 'all') => {
  //   if (rowData == "all" && checkedAll == false) {
  //     setCheckedAll(true);
  //     const arr: CheckedItem[] = data?.map((SData, i) => ({
  //       rowI: i,
  //       rowData: SData,
  //     })) || [];

  //     setCheckedItems(arr);
  //   } else if (rowData == "all" && checkedAll == true) {
  //     setCheckedAll(false);
  //     setCheckedItems([]);
  //   } else {
  //     if (checked(rowI, rowData )) {
  //       // Remove the item if it's already checked
  //       setCheckedItems(
  //         checkedItems.filter(
  //           (item) => item.rowI !== rowI && item.rowData !== rowData
  //         )
  //       );
  //     } else {
  //       // Add the item if it's not checked
  //       setCheckedItems([
  //         ...checkedItems,
  //         { rowI, rowData: rowData as AuditLogItem },
  //       ]);
  //     }
  //   }
  // };
  
  const handleCheckboxChange = (rowI: number, rowData: AuditLogItem | 'all') => {
    if (rowData === "all") {
      // Handle "select all" case
      if (!checkedAll) {
        setCheckedAll(true);
        // Map through all data items to create checked items
        const arr: CheckedItem[] = data.map((SData, i) => ({
          rowI: i,
          rowData: SData,
        }));
        setCheckedItems(arr);
      } else {
        // Clear all selections
        setCheckedAll(false);
        setCheckedItems([]);
      }
    } else {
      // Handle individual item selection
      if (checked(rowI, rowData)) {
        // Remove item if already checked
        setCheckedItems(checkedItems.filter(
          (item) => item.rowI !== rowI || item.rowData !== rowData
        ));
      } else {
        // Add item if not checked
        setCheckedItems([...checkedItems, { rowI, rowData }]);
      }
    }
  };

  const checked = (rowI: number, rowData: AuditLogItem) => {
    return checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );
  };
  const [head, setHead] = useState([
    { title: "", slector: "", Wid: 0 },
    {
      title: "Date Time",
      slector: "DATES",
      customComp: DateandTime,
      Wid: 150,
    },
    {
      title: "Message",
      slector: "MESSAGE",
      customComp: Message,
      Wid: 120,
    },
    {
      title: "User",
      slector: "USERNAME",
      customComp: User,
      Wid: 120,
    },
  ]);

  const payload = {
    data: {
      SOURCEORASEQ: stockOrderFormDataId,
      RNUM_FROM: "1",
      RNUM_TO: "100000",
      USER_NAME: "admin",
      USE_ID: "2694",
    },
    action: "InventoryWeb",
    method: "GetAuditLog",
    type: "rpc",
    tid: "144",
  };
  function getAllTask(data: any) {
    setData(data.data);
    
    setErrorM(error);
  }

  useEffect(() => {
    sendRequest(apiUrl, "POST", payload, getAllTask, accessToken);
  }, []);
  return (
    <div className=" bg-white h-full">
      <GridTable
        head={head}
        row={data}
        setHead={setHead}
        GridTitle="Activity"
        GridColor="green-400"
        colaps={colaps}
        setColaps={setColaps}
        colapsfunc={colapsfuncComp}
        addButton={false}
        isChecked={checked}
        handleCheckboxChange={handleCheckboxChange}
        selectedRow={selectedRow} subHead={undefined} setSubHead={undefined} GridColaps={undefined} GriddFooterAdd={undefined} SubGriddFooterAdd={undefined} MoreOpt={undefined} MoreOption={undefined} onCloseMode={undefined} setEdite={undefined} hActive={undefined} setHActive={undefined} tableHRef={undefined} subActiveKey={undefined} subInActiveVal={undefined} subGridOpen={undefined} subRow={undefined} subAddButton={undefined} idKey={undefined} handleSubCheckboxChange={undefined} isSubChecked={undefined} Pagination={undefined} />
    </div>
  );
}

export default StockActivityLog;
