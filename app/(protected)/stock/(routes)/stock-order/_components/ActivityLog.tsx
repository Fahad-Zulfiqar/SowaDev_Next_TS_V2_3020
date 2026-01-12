"use client";

import GridTable from "../../../../../../components/misc/pureComponents/GridTable/GridTable";

import React, { useState, useEffect } from "react";
// import ModalOpen from '../../../../../../components/misc/GridTable/ModalOpen'
import useApiFetch from "../../../../../../customHook/useApiFetch";
// import { AuditLogItem, AuditLogApiResponse } from "../../../../../../types/stock/StockState";

type AuditLogItem = {
  DateTime: string;
  Message: string;
  User: string;
  // Add any other properties that might exist in your audit log items
};

type AuditLogApiResponse = {
  Result: AuditLogItem[];
  // Add any other properties that might exist in your API response
};

type CheckedItem = {
  rowI: number;
  rowData: AuditLogItem;
};

function AudtLogGrid() {
  const [data, setData] = useState<AuditLogApiResponse | undefined>();
  const [errorM, setErrorM] = useState<string | null>();

  const [error, sendRequest] = useApiFetch();
  const [colaps, setColaps] = useState(false);
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([]);
  const [checkedAll, setCheckedAll] = useState(false);


  const apiUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/GetAuditLog`;
  const accessToken =
    typeof localStorage !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;

  function getAllTask(data: AuditLogApiResponse) {
    setData(data);

    setErrorM(error);
  }

  useEffect(() => {
    sendRequest(apiUrl, "POST", payload, getAllTask, accessToken);
  }, []);


  const colapsfuncComp = () => { };
  const selectedRow = (index: number, data: AuditLogItem) => {

  };
  const handleCheckboxChange = (rowI: number, rowData: AuditLogItem | 'all') => {
    if (rowData == "all" && checkedAll == false) {
      setCheckedAll(true);
      const arr: CheckedItem[] = data?.Result?.map((SData, i) => ({
        rowI: i,
        rowData: SData,
      })) || [];
      setCheckedItems(arr);
    } else if (rowData == "all" && checkedAll == true) {
      setCheckedAll(false);
      setCheckedItems([]);
    } else {
      if (checked(rowI, rowData as AuditLogItem)) {
        // Remove the item if it's already checked
        setCheckedItems(
          checkedItems.filter(
            (item) => item.rowI !== rowI && item.rowData !== rowData
          )
        );
      } else {
        // Add the item if it's not checked
        setCheckedItems([
          ...checkedItems,
          { rowI, rowData: rowData as AuditLogItem },
        ]);
      }
    }
  };
  const checked = (rowI: number, rowData: AuditLogItem) => {
    return checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );
  };
  const [head, setHead] = useState([

    { title: "", slector: "", Wid: 220, },
    { title: "Date Time", slector: "DateTime", Wid: 220, },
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
  const payload = {
    data: {
      INVSTO_ID: 281142.0,
      OFFSET: "",
    },
    action: "InventoryWeb",
    method: "GetAuditLog",
    type: "rpc",
    tid: "144",
  };
  return (
    <div className=" bg-white min-h-[50%] h-full">
      <GridTable head={head} row={row} setHead={setHead} GridTitle="Activity"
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

export default AudtLogGrid;
