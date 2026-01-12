import React, { useState,useEffect } from "react";
import GridTable from "../../../../../../../components/misc/pureComponents/GridTable/GridTable";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { ApiResponse, AuditLogEntry, CheckedItem } from "../types/ReceivingTypes";


const ReceivingActivityLog = () => {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [errorM, setErrorM] = useState<string | null>(null);

  let [error, sendRequest] = useApiFetch();
  const [colaps, setColaps] = useState(false);
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([]);
  const [checkedAll, setCheckedAll] = useState(false);

  const apiUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/GetAuditLog`;
  const accessToken =
    typeof localStorage !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;

  function getAllTask(data:ApiResponse) {
    setData(data);
    // console.log("this is data in inner grid", data.Result.Table1);
    setErrorM(error);
  }

  // useEffect(() => {
  //   sendRequest(apiUrl, "POST", payload, getAllTask, accessToken);
  // }, []);
  // console.log("data", data);

  const colapsfuncComp = () => {};
  const selectedRow = (index:number, data:any) => {
    // console.log('check slected row Data and index' , index , data);
  };
  const handleCheckboxChange = (rowI:number, rowData:AuditLogEntry|'all') => {
    if (rowData == "all" && checkedAll == false) {
      setCheckedAll(true);
      const arr = data?.Result?.Table1.map((SData, i) => ({
        rowI: i,
        rowData: SData,
      })) || [];

      setCheckedItems(arr);
    } else if (rowData == "all" && checkedAll == true) {
      setCheckedAll(false);
      setCheckedItems([]);
    } else {
      if (checked(rowI, rowData as AuditLogEntry)) {
        // Remove the item if it's already checked
        setCheckedItems(
          checkedItems.filter(
            (item) => item.rowI !== rowI && item.rowData !== rowData
          )
        );
      } else {
        // Add the item if it's not checked
        if (rowData !== "all") {
          setCheckedItems([...checkedItems, { rowI, rowData }]);
        }
      }
    }
  };
  const checked = (rowI:number, rowData:AuditLogEntry) => {
    return checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );
  };
  const [head, setHead] = useState([
    { title: "", slector: "", Wid: 220 },
    { title: "Date Time", slector: "DateTime", Wid: 220 },
    { title: "Message", slector: "Message", Wid: 450 },
    { title: "User", slector: "User", Wid: 250 },
  ]);

  const [row, setRow] = useState([
    {
      DateTime: "04/18/2024",
      Message: "Receiving Order has been created  ",
      User: "admin",
    },
    {
      DateTime: "04/18/2024",
      Message: "Receiving Order has been created",
      User: "admin",
    },
  ]);
  return (
    <div className=" bg-white h-full">
      <GridTable
        head={head}
        row={row}
        setHead={setHead}
        GridTitle="Activity"
        GridColor="green-400"
        colaps={colaps}
        setColaps={setColaps}
        colapsfunc={colapsfuncComp}
        addButton={false}
        isChecked={checked}
        handleCheckboxChange={handleCheckboxChange}
        selectedRow={selectedRow} subHead={undefined} setSubHead={undefined} GridColaps={undefined} GriddFooterAdd={undefined} SubGriddFooterAdd={undefined} MoreOpt={undefined} MoreOption={undefined} onCloseMode={undefined} setEdite={undefined} hActive={undefined} setHActive={undefined} tableHRef={undefined} subActiveKey={undefined} subInActiveVal={undefined} subGridOpen={undefined} subRow={undefined} subAddButton={undefined} idKey={undefined} handleSubCheckboxChange={undefined} isSubChecked={undefined} Pagination={undefined}     />
    </div>
  );
};

export default ReceivingActivityLog;
