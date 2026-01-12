"use client";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { GoHome } from "react-icons/go";
import { GrHomeRounded } from "react-icons/gr";

import Loading from "../../../../../../../components/misc/loader/loading";
import MainTabsGrid from "../../../../../../../components/misc/bindComponent/MainTabsGrid";
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import EditShippingCName from "./customComponents/EditShippingCName";
import EditShippingCNotes from "./customComponents/EditShippingCNotes";
import EditShippingCDesc from "./customComponents/EditShippingCDesc";
import ShippingCStatus from "./customComponents/ShippingCStatus";
import ShippingCRightDrawer from "./customComponents/ShippingCRightDrawer";
import ShippingCActivityLog from "./customComponents/ShippingCActivityLog";
import ActivityLog from "../../../../../../../components/misc/globalComponents/activitylog/ActivityLog";
import RightDrawer from "../../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer";
import { closeDrawer, setInputData, setRefreshing } from "../../_redux/shippingCSlice";

interface GridItem {
  rowI: number;
  rowData: any;
}

type PromotionApiItem = {
  api: string;
  payload: any;
  func: (data: any) => void;
  token: string | null;
  title: string;
};

type ApiPropType = {
  PromotionApiData: PromotionApiItem[];
};

const ShippingCarrierBody: React.FC = () => {
  const [scrollChange, setScrollChange] = useState<number>(1);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  // const [aPIProp, setAPIProp] = useState<any[]>([]);
  const [aPIProp, setAPIProp] = useState<ApiPropType>({ PromotionApiData: [] });
  const [gridArrP, setGridArrP] = useState<any>();
  const [data, setData] = useState<any[]>([]);
  const [inactiveData, setInactiveData] = useState<any[]>([]);
  const [activeData, setActiveData] = useState<any[]>([]);
  const [colaps, setColaps] = useState<boolean>(false);
  const [colapsComp, setColapsComp] = useState<boolean>(false);
  const [checkedItems, setCheckedItems] = useState<GridItem[]>([]);
  const [checkedAll, setCheckedAll] = useState<boolean>(false);

  const refreshing = useSelector((state: any) => state.shippingCSlice.refreshing);
  const activityDrawer = useSelector((state: any) => state.shippingCSlice.activityDrawer);
  const formIndex = useSelector((state: any) => state.shippingCSlice.formIndex);

  const containerRef = useRef<HTMLDivElement>(null);
  const activeGridRef = useRef<HTMLDivElement>(null);
  const InactiveGridRef = useRef<HTMLDivElement>(null);
  const dispatch = useDispatch();

  const Drawertabs = [
    {
      label: "Activity",
      icon: <GrHomeRounded className="text-customIcon text-[14px]" />,
      content: <ActivityLog payloadid={formIndex?.SHIP_CARRIER_ID} />,
    },
  ];

  const [head, setHead] = useState<any[]>([
    {
      title: "Code",
      slector: "CODE",
      Wid: 300,
      filter: "textFilter",
      Modal: ShippingCRightDrawer,
      Drawer: ShippingCActivityLog,
    },
    {
      title: "Name",
      slector: "NAME",
      customComp: EditShippingCName,
      Wid: 150,
    },
    {
      title: "Description",
      slector: "DESCRIPTION",
      customComp: EditShippingCDesc,
      Wid: 150,
    },
    {
      title: "Notes",
      slector: "NOTES",
      customComp: EditShippingCNotes,
      Wid: 150,
    },
    {
      title: "Status",
      slector: "",
      Wid: 150,
      Status: ShippingCStatus,
    },
  ]);

  const filterTabs = {
    actionBtn: {},
    filter: { handleFilter: () => {} },
    sortShow: false,
    filterShow: false,
  };

  const tabsmains = [
    {
      icon: <GoHome />,
      label: "Details",
      Gridcontent: {
        gridArr: gridArrP,
        setGridArr: setGridArrP,
        handleApi: (aPIProp as any)?.PromotionApiData,
        defColmn: head,
        setDefColmn: setHead,
        filterTabs,
        refresh,
        setRefresh,
      },
    },
  ];

  const payload = {
    data: {
      RNUM_FROM: "1",
      RNUM_TO: "100",
      SEARCH: "",
      ACTIVE_FLAG: "",
      ORDER: "SHIP_CARRIER_ID DESC",
    },
    action: "Administration",
    method: "GetShipCarrierList",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  const handleCloseDrawer = () => dispatch(closeDrawer(payload));

  const handleGetPartDetList = (data: any) => {
    setData(data.Result);
    setInactiveData(data.Result?.filter((item: any) => item.ACTIVE_FLAG === "N"));
    setActiveData(data.Result?.filter((item: any) => item.ACTIVE_FLAG === "Y"));
  };

  const handleCheckboxChange = (rowI: number, rowData: any) => {
    if (rowData === "all" && !checkedAll) {
      setCheckedAll(true);
      setCheckedItems(data.map((d, i) => ({ rowI: i, rowData: d })));
    } else if (rowData === "all" && checkedAll) {
      setCheckedAll(false);
      setCheckedItems([]);
    } else {
      const alreadyChecked = checkedItems.some(
        (item) => item.rowI === rowI && item.rowData === rowData
      );
      if (alreadyChecked) {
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

  const checked = (rowI: number, rowData: any) => {
    return checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );
  };

  const selectedRow = () => {};

  const colapsfunc = () => {
    if (colaps && !colapsComp) {
      setColaps(false);
      setColapsComp(true);
    } else {
      setColaps(!colaps);
    }
  };
  const colapsfuncComp = () => {
    if (!colaps && colapsComp) {
      setColaps(true);
      setColapsComp(false);
    } else {
      setColapsComp(!colapsComp);
    }
  };

  useEffect(() => {
    setRefresh(true);
    if (refreshing) dispatch(setInputData(activeData));
  }, [refreshing]);

  useEffect(() => {
    dispatch(setRefreshing(false));
  }, [refresh]);

  useEffect(() => {
    const token = typeof localStorage !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;
    setAccessToken(token);
  }, []);

  useEffect(() => {
    setGridArrP([
      {
        colmnList: { colmn: head, setColmn: setHead },
        title: { GridTitle: "Active", GridColor: "#4ade80" },
        data: { Griddata: activeData },
        colapsList: { GridColaps: true, colaps, setColaps, colapsfunc },
        footerComp: { addFooterComp: false, addFooterSubComp: false },
        checkBox: { selectedRow, checked, handleCheckboxChange },
        ref: activeGridRef,
        fixHight: false,
      },
      {
        colmnList: { colmn: head, setColmn: setHead },
        title: { GridTitle: "Inactive", GridColor: "#F87171" },
        data: { Griddata: inactiveData },
        colapsList: { GridColaps: false, colaps: colapsComp, setColaps: setColapsComp, colapsfunc: colapsfuncComp },
        footerComp: { addFooterComp: true, addFooterSubComp: false },
        checkBox: { selectedRow, checked, handleCheckboxChange },
        ref: InactiveGridRef,
        fixHight: false,
      },
    ]);
  }, [inactiveData, activeData, colaps, colapsComp, head]);

  useEffect(() => {
    setAPIProp({
      PromotionApiData: [
        {
          api: Administration.GetShipCarrierList,
          payload,
          func: handleGetPartDetList,
          token: accessToken,
          title: "Active",
        },
      ],
    });
  }, [accessToken]);

  useEffect(() => {
    if (data?.length > 0) {
      const container = containerRef?.current;
      const resizeObserver = new ResizeObserver(() => {
        setScrollChange((prev) => prev + 1);
      });
      if (container) resizeObserver.observe(container);
      return () => resizeObserver.disconnect();
    }
  }, [data]);

  return (
    <div className="w-full h-fit flex flex-col overflow-auto pb-5">
      {loading && <Loading />}
      <div ref={containerRef}>
        <MainTabsGrid
          tabs={tabsmains}
          onRefresh={{ onRefreshHandle: () => setRefresh(true) }}
          exportProps={{ fileName: "", fileExtension: "xls", data }}
          refArray={[activeGridRef, InactiveGridRef]}
          scroll={scrollChange}
          // addButton={false}
        />
      </div>
      <RightDrawer
        isOpen={activityDrawer}
        onClose={handleCloseDrawer}
        heading={formIndex?.CODE}
        tabs={Drawertabs}
      />
    </div>
  );
};

export default ShippingCarrierBody;




// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";

// import Loading from "../../../../../../../components/misc/loader/loading";
// import MainTabsGrid from "../../../../../../../components/misc/bindComponent/MainTabsGrid";
// import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
// import { GoHome } from "react-icons/go";
// import EditShippingCName from "./customComponents/EditShippingCName";
// import EditShippingCNotes from "./customComponents/EditShippingCNotes";
// import EditShippingCDesc from "./customComponents/EditShippingCDesc";
// import ShippingCStatus from "./customComponents/ShippingCStatus";
// import ShippingCRightDrawer from "./customComponents/ShippingCRightDrawer";
// import ShippingCActivityLog from "./customComponents/ShippingCActivityLog";
// import ActivityLog from "../../../../../../../components/misc/globalComponents/activitylog/ActivityLog";
// import RightDrawer from "../../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer";
// import { GrHomeRounded } from "react-icons/gr";
// import { closeDrawer, setInputData, setRefreshing } from "../../_redux/shippingCSlice";

// const ShippingCarrierBody: React.FC = () => {
//   const [scrollChange, setScrollChange] = useState<number>(1);
//   const [refresh, setRefresh] = useState<boolean>(false);
//   const [loading, setLoading] = useState<boolean>(false);
//   // const [accessToken, setAccessToken] = useState<string | null>(null);
//   // const [aPIProp, setAPIProp] = useState<any[]>([]);

//   const [accessToken, setAccessToken] = useState<string | null>(null);
//   let [aPIProp, setAPIProp] = useState<any>({});
//   const [gridArrP, setGridArrP] = useState<any>();
//   const [data, setData] = useState<any[]>([]);
//   const [inactiveData, setInactiveData] = useState<any[]>([]);
//   const [activeData, setActiveData] = useState<any[]>([]);
//   const [colaps, setColaps] = useState<boolean>(false);
//   const [colapsComp, setColapsComp] = useState<boolean>(false);
//   const [checkedItems, setCheckedItems] = useState<any[]>([]);
//   const [checkedAll, setCheckedAll] = useState<boolean>(false);

//   const refreshing = useSelector((state: any) => state.shippingCSlice.refreshing);
//   const activityDrawer = useSelector((state: any) => state.shippingCSlice.activityDrawer);
//   const formIndex = useSelector((state: any) => state.shippingCSlice.formIndex);

//   const containerRef = useRef<HTMLDivElement>(null);
//   const activeGridRef = useRef<HTMLDivElement>(null);
//   const InactiveGridRef = useRef<HTMLDivElement>(null);
//   const dispatch = useDispatch();

//   const Drawertabs = [
//     {
//       label: "Activity",
//       icon: <GrHomeRounded className="text-customIcon text-[14px]" />,
//       content: <ActivityLog payloadid={formIndex?.SHIP_CARRIER_ID} />,
//     },
//   ];

//   const [head, setHead] = useState<any[]>([
//     {
//       title: "Code",
//       slector: "CODE",
//       Wid: 300,
//       filter: "textFilter",
//       Modal: ShippingCRightDrawer,
//       Drawer: ShippingCActivityLog,
//     },
//     {
//       title: "Name",
//       slector: "NAME",
//       customComp: EditShippingCName,
//       Wid: 150,
//     },
//     {
//       title: "Description",
//       slector: "DESCRIPTION",
//       customComp: EditShippingCDesc,
//       Wid: 150,
//     },
//     {
//       title: "Notes",
//       slector: "NOTES",
//       customComp: EditShippingCNotes,
//       Wid: 150,
//     },
//     {
//       title: "Status",
//       slector: "",
//       Wid: 150,
//       Status: ShippingCStatus,
//     },
//   ]);

//   const filterTabs = {
//     actionBtn: {},
//     filter: { handleFilter: () => {} },
//     sortShow: false,
//     filterShow: false,
//   };

//   const tabsmains = [
//     {
//       icon: <GoHome />,
//       label: "Details",
//       Gridcontent: {
//         gridArr: gridArrP,
//         setGridArr: setGridArrP,
//         handleApi: aPIProp.PromotionApiData,
//         defColmn: head,
//         setDefColmn: setHead,
//         filterTabs: filterTabs,
//         refresh: refresh,
//         setRefresh: setRefresh,
//       },
//     },
//   ];

//   const payload = {
//     data: {
//       RNUM_FROM: "1",
//       RNUM_TO: "100",
//       SEARCH: "",
//       ACTIVE_FLAG: "",
//       ORDER: "SHIP_CARRIER_ID DESC",
//     },
//     action: "Administration",
//     method: "GetShipCarrierList",
//     username: "admin",
//     type: "rpc",
//     tid: "144",
//   };

//   const handleCloseDrawer = (payload:any) => dispatch(closeDrawer(payload));

//   const handleGetPartDetList = (data: any) => {
//     setData(data.Result);
//     setActiveData(data?.Result?.filter((item: any) => item.ACTIVE_FLAG === "Y"));
//     setInactiveData(data?.Result?.filter((item: any) => item.ACTIVE_FLAG === "N"));
//   };

//   const onRefresh = { onRefreshHandle: () => setRefresh(true) };

//   const exportProps = {
//     fileName: "",
//     fileExtension: "xls",
//     data: data,
//   };

//   const colapsfunc = () => {
//     if (colaps && !colapsComp) setColapsComp(true);
//     setColaps(!colaps);
//   };

//   const colapsfuncComp = () => {
//     if (!colaps && colapsComp) setColaps(true);
//     setColapsComp(!colapsComp);
//   };

//   const handleCheckboxChange = (rowI: number, rowData: any) => {
//     if (rowData === "all" && !checkedAll) {
//       setCheckedAll(true);
//       const arr = data?.map((SData, i) => ({ rowI: i, rowData: SData }));
//       setCheckedItems(arr);
//     } else if (rowData === "all" && checkedAll) {
//       setCheckedAll(false);
//       setCheckedItems([]);
//     } else {
//       if (checked(rowI, rowData)) {
//         setCheckedItems(checkedItems.filter((item) => item.rowI !== rowI && item.rowData !== rowData));
//       } else {
//         setCheckedItems([...checkedItems, { rowI, rowData }]);
//       }
//     }
//   };

//   const selectedRow = (index: number, data: any) => {};

//   const checked = (rowI: number, rowData: any) => {
//     return checkedItems.some((item) => item.rowI === rowI && item.rowData === rowData);
//   };

//   useEffect(() => {
//     setRefresh(true);
//     if (refreshing) {
//       dispatch(setInputData(activeData));
//     }
//   }, [refreshing]);

//   useEffect(() => {
//     dispatch(setRefreshing(false));
//   }, [refresh]);

//   useEffect(() => {
//     const Token = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null;
//     setAccessToken(Token);
//   }, []);

//   useEffect(() => {
//     const gridArr = [
//       {
//         colmnList: { colmn: head, setColmn: setHead },
//         title: { GridTitle: "Active", GridColor: "#4ade80" },
//         data: { Griddata: activeData },
//         colapsList: { GridColaps: true, colaps, setColaps, colapsfunc },
//         footerComp: { addFooterComp: false, addFooterSubComp: false },
//         checkBox: { selectedRow, checked, handleCheckboxChange },
//         ref: activeGridRef,
//         fixHight: false,
//       },
//       {
//         colmnList: { colmn: head, setColmn: setHead },
//         title: { GridTitle: "Inactive", GridColor: "#F87171" },
//         data: { Griddata: inactiveData },
//         colapsList: { GridColaps: false, colaps: colapsComp, setColaps: setColapsComp, colapsfunc: colapsfuncComp },
//         footerComp: { addFooterComp: true, addFooterSubComp: false },
//         checkBox: { selectedRow, checked, handleCheckboxChange },
//         ref: InactiveGridRef,
//         fixHight: false,
//       },
//     ];
//     setGridArrP(gridArr);
//   }, [inactiveData, activeData, colaps, colapsComp, head]);

//   useEffect(() => {
//     const apiData = {
//       PromotionApiData: [
//         { api: Administration.GetShipCarrierList, payload, func: handleGetPartDetList, token: accessToken, title: "Active" },
//       ],
//     };
//     setAPIProp(apiData);
//   }, [accessToken]);

//   useEffect(() => {
//     if (data?.length > 0) {
//       const container = containerRef?.current;
//       const resizeObserver = new ResizeObserver(() => setScrollChange((pre) => pre + 1));
//       if (container) resizeObserver.observe(container);
//       return () => resizeObserver.disconnect();
//     }
//   }, [data]);

//   return (
//     <div className="w-full h-fit flex flex-col overflow-auto pb-5">
//       {loading && <Loading />}
//       <div ref={containerRef}>
//         <MainTabsGrid
//           tabs={tabsmains}
//           onRefresh={onRefresh}
//           exportProps={exportProps}
//           refArray={[activeGridRef, InactiveGridRef]}
//           scroll={scrollChange}
//           // addButton={false}
//         />
//       </div>
//       <RightDrawer
//         isOpen={activityDrawer}
//         onClose={handleCloseDrawer as unknown as ()=> void}
//         heading={formIndex?.CODE}
//         tabs={Drawertabs}
//       />
//     </div>
//   );
// };

// export default ShippingCarrierBody;


