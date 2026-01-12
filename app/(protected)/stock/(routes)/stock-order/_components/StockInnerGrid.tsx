"use client";

// import GridTable from "../../../../../../../components/misc/GridTable";
import GridTable from '../../../../../../components/misc/pureComponents/GridTable/GridTable'
import React, { useState, useEffect } from "react";
// import ModalOpen from '../../../../../../components/misc/GridTable/ModalOpen'
import useApiFetch from "../../../../../../customHook/useApiFetch";

interface StockRow {
  LOCATION: string;
  LOT_NUMBER: string;
  EXPIRY_DATE: string;
  MTH?: string;
  DESCRIPTION: string;
  QTY_ONHAND: number;
  QTY_RECEIVED: number;
  QTY_ONHAND1: number;
  SKU_MANUFACTURE: string;
  [key: string]: any; // in case there are extra fields
}

interface ApiResponse {
  Result: {
    Table1: StockRow[];
  };
}

interface Column {
  title: string;
  slector?: keyof StockRow;
  Wid: number;
  date?: boolean;
}


function StockInnerGrid() {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [errorM, setErrorM] = useState<string | null>();

  let [error, sendRequest] = useApiFetch();

  const apiUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/GetStockOrder`;
  const [head, sethead] = useState([
    { title: "Location", slector:'LOCATION', Wid: 250 },
    { title: "Lot", slector:"LOT_NUMBER", Wid: 120 },
    { title: "Expiry",slector:"EXPIRY_DATE", Wid: 120, date: true },
    { title: "MTH", Wid: 120 },
    { title: "Name",slector:"DESCRIPTION", Wid: 120 },
    { title: "OH Qty", slector:"QTY_ONHAND", Wid: 120 },
    { title: "Qty Recd", slector:"QTY_RECEIVED", Wid: 120 },
    { title: "Stock Qty", slector:'QTY_ONHAND1', Wid: 120 },
    { title: "SUK", slector:"SKU_MANUFACTURE", Wid: 120 },
    
  ]);
  const payload = {
    data: {
      INVSTO_ID: 281142.0,
      OFFSET: "",
    },
    action: "InventoryWeb",
    method: "GetSaleOrder",
    type: "rpc",
    tid: "144",
  };
  const accessToken =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9zaWQiOiIyNjkzIiwiaHR0cDovL3NjaGVtYXMueG1sc29hcC5vcmcvd3MvMjAwNS8wNS9pZGVudGl0eS9jbGFpbXMvbmFtZSI6ImFkbWluIiwiZXhwIjoxNzA5NTc0MTAyLCJpc3MiOiJwcmVjaXNldGVjLmNhIiwiYXVkIjoicHJlY2lzZXRlYy5jYSJ9.98afPFcw_qh1Y-U_jyDGGQ2Rj4GRZduB1rpAP7CwpJk";

  function getAllTask(data:ApiResponse) {
    setData(data);
    // ("this is data in inner grid", data.Result.Table1);
    setErrorM(error);
  }

  useEffect(() => {
    sendRequest(apiUrl, "POST", payload, getAllTask, accessToken);
  }, []);
  // ("data", data);

  // const [row, setRow] = useState([
  //   {
  //     Location: "00-00-00-00",
  //     Lot: "po00067",
  //     Expiry: "2023 jan 02",
  //     MTH: "123",
  //     Name: "XTF",
  //     OHQty: "222",
  //     QtyRecd: "12",
  //     StockQty: "234",
  //     Split: "",
  //   },
  // ]);
  return (
    <div>
      <GridTable head={head} setHead={sethead} row={data?.Result.Table1} subHead={undefined} setSubHead={undefined} GridTitle={undefined} GridColor={undefined} GridColaps={undefined} colaps={undefined} setColaps={undefined} colapsfunc={undefined} addButton={undefined} GriddFooterAdd={undefined} SubGriddFooterAdd={undefined} selectedRow={undefined} isChecked={undefined} handleCheckboxChange={undefined} MoreOpt={undefined} MoreOption={undefined} onCloseMode={undefined} setEdite={undefined} hActive={undefined} setHActive={undefined} tableHRef={undefined} subActiveKey={undefined} subInActiveVal={undefined} subGridOpen={undefined} subRow={undefined} subAddButton={undefined} idKey={undefined} handleSubCheckboxChange={undefined} isSubChecked={undefined} Pagination={undefined} />
    </div>
  );
}

export default StockInnerGrid;
