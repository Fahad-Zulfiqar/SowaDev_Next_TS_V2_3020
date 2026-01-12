"use client";
import React, {
  useState,
  useEffect,
  useRef,
  MutableRefObject,
  RefObject,
} from "react";
import SupplierFormModal from "./customComponents/SupplierFormModal";
import RightDrawer from "./customComponents/SupplierRightDrawer";
import { GoHome } from "react-icons/go";
import Loading from "../../../../../../../components/misc/loader/loading";
import MainTabsGrid from "../../../../../../../components/misc/bindComponent/MainTabsGrid";
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";

// Types
interface SupplierRow {
  ACTIVE_FLAG?: string;
  PAYTER_ID?: string;
  [key: string]: any;
}

interface GridItem {
  rowI: number;
  rowData: SupplierRow;
}

interface ColumnDef {
  title: string;
  slector: string;
  Wid: number;
  filter?: string;
  Modal?: React.FC<any>;
  Drawer?: React.FC<any>;
  hidden: boolean;
  def: boolean;
  edit: boolean;
}

const SupplierBody: React.FC = () => {
  // Local State
  const [hActive, setHActive] = useState<any>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<SupplierRow[]>([]);
  const [subData, setSubData] = useState<any[]>([]);
  const [compRowA, setCompRowA] = useState<SupplierRow[]>([]);
  const [compRow, setCompRow] = useState<SupplierRow[]>([]);
  const [gridArrP, setGridArrP] = useState<any>();
  // const [aPIProp, setAPIProp] = useState<any[]>([]);
  const [aPIProp, setAPIProp] = useState<{ ShipBoxApiData: any[] }>();

  const [refresh, setRefresh] = useState<boolean>(false);
  const [colaps, setColaps] = useState<boolean>(false);
  const [colapsComp, setColapsComp] = useState<boolean>(false);
  const [scrollChange, setScrollChange] = useState<number>(1);
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [accessToken, setAccessToken] = useState<string | null>();
  // const [checkedItems, setCheckedItems] = useState<GridItem[]>([]);
  const [checkedItems, setCheckedItems] = useState<{ rowI: number; rowData: any }[]>([]);
  const [checkedAll, setCheckedAll] = useState<boolean>(false);

  // Token
  const token =
    typeof localStorage !== "undefined"
      ? localStorage.getItem("tokenSession")
      : null;

  // Payload
  const paymentTermPayload = {
    data: {
      SEARCH: "",
      ORDER: "VEN_ID DESC",
      RNUM_FROM: 1,
      RNUM_TO: 1000,
      OFFSET: "+05::00",
      ACTIVE_FLAG: "",
    },
    action: "Administration",
    method: "GetSupplierList",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  useEffect(() => {
    const Token =
      typeof localStorage !== "undefined"
        ? localStorage.getItem("tokenSession")
        : null;
    setAccessToken(Token);
  }, []);

  useEffect(() => {
    const apiData = {
      ShipBoxApiData: [
        {
          api: Administration.GetSupplierList,
          payload: paymentTermPayload,
          func: getAllTask,
          token: accessToken,
          title: "Active",
        },
      ],
    };
    setAPIProp(apiData); // ✅ Set correctly as an object
  }, [accessToken]);
  

  // useEffect(() => {
  //   const apiData = {
  //     ShipBoxApiData: [
  //       {
  //         api: Administration.GetSupplierList,
  //         payload: paymentTermPayload,
  //         func: getAllTask,
  //         token: accessToken,
  //         title: "Active",
  //       },
  //     ],
  //   };
  //   setAPIProp(apiData);

  //   // setAPIProp([
  //   //   {
  //   //     api: Administration.GetSupplierList,
  //   //     payload: paymentTermPayload,
  //   //     func: getAllTask,
  //   //     token: accessToken,
  //   //     title: "Active",
  //   //   },
  //   // ]);
  // }, [accessToken]);

  // Checkbox and Selection
  const selectedRow = (index: number, data: SupplierRow) => {};
  const checked = (rowI: number, rowData: SupplierRow) =>
    checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );

  const handleCheckboxChange = (rowI: number, rowData: SupplierRow | "all") => {
    if (rowData === "all" && !checkedAll) {
      setCheckedAll(true);
      const arr =
        data?.map((SData, i) => ({ rowI: i, rowData: SData })) ?? [];
      setCheckedItems(arr);
    } else if (rowData === "all" && checkedAll) {
      setCheckedAll(false);
      setCheckedItems([]);
    } else {
      if (checked(rowI, rowData as SupplierRow)) {
        setCheckedItems(
          checkedItems.filter(
            (item) => item.rowI !== rowI && item.rowData !== rowData
          )
        );
      } else {
        setCheckedItems([...checkedItems, { rowI, rowData }]);
      }
    }
  };

  function getAllTask(data: { Result: SupplierRow[] }) {
    setData(data.Result);
  }

  // Collapse logic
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

  const onRefreshHandle = () => setRefresh(true);
  const onRefresh = { onRefreshHandle };
  const exportProps = {
    fileName: "",
    fileExtension: "xls",
    data: [],
  };

  const handleEdit = () => {};

  // Refs
  const activeGridRef = useRef<HTMLDivElement | null>(null);
  const completedGridRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [head, setHead] = useState<ColumnDef[]>([
    {
      title: "CODE",
      slector: "SUPPLIER_CODE",
      Wid: 270,
      filter: "textFilter",
      Modal: RightDrawer,
      Drawer: SupplierFormModal,
      hidden: false,
      def: false,
      edit: false,
    },
    {
      title: "Name",
      slector: "ADDRESS_2",
      Wid: 150,
      hidden: false,
      def: false,
      edit: false,
    },
    {
      title: "Phone",
      slector: "PHONE_1",
      Wid: 200,
      hidden: false,
      def: false,
      edit: false,
    },
    {
      title: "Address",
      slector: "ADDRESS_1",
      Wid: 200,
      hidden: false,
      def: false,
      edit: false,
    },
    {
      title: "Description",
      slector: "SUPPLIER_DESCRIPTION",
      Wid: 200,
      hidden: false,
      def: false,
      edit: false,
    },
    {
      title: "Status",
      slector: "ACTIVE_FLAG",
      Wid: 150,
      hidden: false,
      def: false,
      edit: false,
    },
  ]);

  const [subHead, setSubHead] = useState([
    { title: "SubItem", slector: "SubItem", Wid: 250 },
  ]);

  const tabsmains = [
    {
      icon: <GoHome />,
      label: "Details",
      Gridcontent: {
        gridArr: gridArrP,
        setGridArr: setGridArrP,
        handleApi: (aPIProp as any)?.ShipBoxApiData,
        defColmn: head,
        setDefColmn: setHead,
        filterTabs: {},
        refresh: refresh,
        setRefresh: setRefresh,
      },
    },
  ];

  useEffect(() => {
    setIsOpen(checkedItems.length > 0);
  }, [checkedItems]);

  useEffect(() => {
    data?.forEach((comp) => {
      if (comp?.ACTIVE_FLAG === "N" && (compRow as any)?.PAYTER_ID !== comp?.PAYTER_ID) {
        setCompRow((prev) => [...prev, comp]);
      }
    });
  }, [data, refresh]);

  useEffect(() => {
    if (compRowA.length > 0) {
      const container = containerRef?.current;
      const resizeObserver = new ResizeObserver(() => {
        setScrollChange((prev) => prev + 1);
      });
      if (container) resizeObserver.observe(container);
      return () => resizeObserver.disconnect();
    }
  }, [compRowA]);

  useEffect(() => {
    const gridArr = [
      {
        colmnList: {
          colmn: head,
          setColmn: setHead,
        },
        subColumnList: {
          subComln: subHead,
          setSubColmn: setSubHead,
        },
        title: {
          GridTitle: "Active",
          GridColor: "#4ade80",
        },
        data: {
          Griddata: data,
          subGridData: subData,
        },
        colapsList: {
          GridColaps: false,
          colaps: colaps,
          setColaps: setColaps,
          colapsfunc: colapsfunc,
        },
        footerComp: {
          addFooterComp: true,
          addFooterSubComp: false,
        },
        checkBox: {
          selectedRow: selectedRow,
          checked: checked,
          handleCheckboxChange: handleCheckboxChange,
        },
        subGridActive: {
          setHActive: setHActive,
          hActive: hActive,
        },
        setEdite: handleEdit,
        ref: activeGridRef,
        fixHight: false,
      },
    ];
    setGridArrP(gridArr);
  }, [data, colaps, colapsComp, subData, head, hActive]);

  return (
    <div className="w-full h-full flex flex-col">
      {loading && <Loading />}
      <div ref={containerRef}>
        <MainTabsGrid
          tabs={tabsmains}
          onRefresh={onRefresh}
          exportProps={exportProps}
          refArray={[activeGridRef]}
          scroll={scrollChange}
        />
      </div>
    </div>
  );
};

export default SupplierBody;












// "use client";
// import React, { useState, useEffect, useRef } from "react";

// import SupplierFormModal from "./customComponents/SupplierFormModal";

// import { GoHome } from "react-icons/go";

// import RightDrawer from "./customComponents/SupplierRightDrawer";

// import Loading from "../../../../../../../components/misc/loader/loading";
// import MainTabsGrid from "../../../../../../../components/misc/bindComponent/MainTabsGrid";
// import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";

// const SupplierBody = () => {
//   //localState
//   const [hActive, setHActive] = useState({});

//   //redux state
//   const token =
//     typeof localStorage !== "undefined"
//       ? localStorage.getItem("tokenSession")
//       : null;
//   const [loading, setLoading] = useState(false);
//   const [data, setData] = useState([]);
//   const [compRowA, setCompRowA] = useState([]);
//   let [gridArrP, setGridArrP] = useState();
//   let [aPIProp, setAPIProp] = useState([]);
//   const [refresh, setRefresh] = useState(false);
//   let [subData, setSubData] = useState([]);

//   const [colaps, setColaps] = useState(false);
//   const [colapsComp, setColapsComp] = useState(false);
//   const [scrollChange, setScrollChange] = useState(1);

//   //--------------------select and pop up

//   let [isOpen, setIsOpen] = useState(true);
//   const [accessToken, setAccessToken] = useState();

//   const [checkedItems, setCheckedItems] = useState([]);
//   const [checkedAll, setCheckedAll] = useState(false);

//   const closeModallSlected = () => {};

//   // Payloads
//   const paymentTermPayload = {
//     data: {
//       SEARCH: "",
//       ORDER: "VEN_ID DESC",
//       RNUM_FROM: 1,
//       RNUM_TO: 1000,
//       OFFSET: "+05::00",
//       ACTIVE_FLAG: "",
//     },
//     action: "Administration",
//     method: "GetSupplierList",
//     username: "admin",
//     type: "rpc",
//     tid: "144",
//   };
//   useEffect(() => {
//     const Token =
//       typeof localStorage !== "undefined"
//         ? localStorage.getItem("tokenSession")
//         : null;
//     setAccessToken(Token);
//   }, []);
//   useEffect(() => {
//     let apiData = {
//       ShipBoxApiData: [
//         {
//           api: Administration.GetSupplierList,
//           payload: paymentTermPayload,
//           func: getAllTask,
//           token: accessToken,
//           title: "Active",
//         },
//       ],
//     };

//     setAPIProp(apiData);
//   }, [accessToken]);

//   const [compRow, setCompRow] = useState([]);

//   // Refs
//   const activeGridRef = useRef(null);
//   const completedGridRef = useRef(null);
//   const containerRef = useRef(null);

//   // Functions

//   let handleApply = () => {};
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
//   function getAllTask(data) {
//     setData(data.Result);
//   }
//   const colapsfunc = () => {
//     if (colaps && !colapsComp) {
//       setColaps(false);
//       setColapsComp(true);
//     } else {
//       setColaps(!colaps);
//     }
//   };
//   const colapsfuncComp = () => {
//     if (!colaps && colapsComp) {
//       setColaps(true);
//       setColapsComp(false);
//     } else {
//       setColapsComp(!colapsComp);
//     }
//   };
//   const filterTabs = {};
//   const onRefreshHandle = () => {
//     setRefresh(true);
//   };
//   const onRefresh = {
//     onRefreshHandle: onRefreshHandle,
//   };
//   const exportProps = {
//     fileName: "",
//     fileExtension: "xls",
//     data: [],
//   };
//   const handleEdit = () => {};

//   // Arrays

//   const [head, setHead] = useState([
//     {
//       title: "CODE",
//       slector: "SUPPLIER_CODE",
//       Wid: 270,
//       filter: "textFilter",
//       Modal: RightDrawer,
//       Drawer: SupplierFormModal,
//       hidden: false,
//       def: false,
//       edit: false,
//     },
//     {
//       title: "Name",
//       Wid: 150,
//       slector: "ADDRESS_2",
//       // customComp: InlineEditInput,
//       hidden: false,
//       def: false,
//       edit: false,
//     },

//     {
//       title: "Phone",
//       Wid: 200,
//       slector: "PHONE_1",
//       // customComp: InlineEditInput,
//       hidden: false,
//       def: false,
//       edit: false,
//     },
//     {
//       title: "Address",
//       Wid: 200,
//       slector: "ADDRESS_1",
//       // customComp: InlineEditInput,
//       hidden: false,
//       def: false,
//       edit: false,
//     },
//     {
//       title: "Description",
//       Wid: 200,
//       slector: "SUPPLIER_DESCRIPTION",
//       // customComp: InlineEditInput,
//       hidden: false,
//       def: false,
//       edit: false,
//     },
//     {
//       title: "Status",
//       slector: "ACTIVE_FLAG",
//       Wid: 150,
//       // Status: DiscountGroupStatus,
//       hidden: false,
//       def: false,
//       edit: false,
//     },
//   ]);

//   const tabsmains = [
//     {
//       icon: <GoHome />,
//       label: "Details",
//       Gridcontent: {
//         gridArr: gridArrP,
//         setGridArr: setGridArrP,
//         handleApi: aPIProp.ShipBoxApiData,
//         defColmn: head,
//         setDefColmn: setHead,
//         filterTabs: filterTabs,
//         refresh: refresh,
//         setRefresh: setRefresh,
//         // toolBar : false
//       },
//     },
//   ];
//   const [subHead, setSubHead] = useState([
//     { title: "SubItem", slector: "SubItem", Wid: 250 },
//   ]);

//   // useEffects

//   //hide

//   useEffect(() => {
//     if (checkedItems.length > 0) {
//       // console.log('kuch data log hoa hai');
//       setIsOpen(true);
//     } else {
//       setIsOpen(false);
//     }
//   }, [checkedItems]);

//   useEffect(() => {
//     data?.forEach((comp) => {
//       //console.log('check========', comp.ACTIVE_FLAG );
//       if (comp?.ACTIVE_FLAG == "N" && compRow?.PAYTER_ID !== comp?.PAYTER_ID) {
//         setCompRow((prev) => [...prev, comp]);
//         //console.log('comp Row', compRow);
//       }
//     });
//   }, [data, refresh]);

//   useEffect(() => {
//     if (compRowA.length > 0) {
//       const container = containerRef?.current;
//       const handleOverflowChange = (entries) => {
//         setScrollChange((pre) => pre + 1);
//       };
//       const resizeObserver = new ResizeObserver(handleOverflowChange);
//       resizeObserver?.observe(container);

//       return () => {
//         resizeObserver?.disconnect();
//       };
//     }
//   }, [compRowA]);

//   useEffect(() => {
//     const gridArr = [
//       {
//         colmnList: {
//           colmn: head,
//           setColmn: setHead,
//         },
//         subColumnList: {
//           subComln: subHead,
//           setSubColmn: setSubHead,
//         },
//         title: {
//           GridTitle: "Active",
//           GridColor: "#4ade80",
//         },
//         data: {
//           Griddata: data,

//           subGridData: subData,
//         },
//         colapsList: {
//           GridColaps: false,
//           colaps: colaps,
//           setColaps: setColaps,
//           colapsfunc: colapsfunc,
//         },
//         footerComp: {
//           addFooterComp: true,
//           addFooterSubComp: false,

//           // GriddFooterAdd: PurchaseGridAdd,
//           // SubGriddFooterAdd: PurchaseAddSubGrid,
//         },
//         checkBox: {
//           selectedRow: selectedRow,
//           checked: checked,
//           handleCheckboxChange: handleCheckboxChange,
//         },
//         subGridActive: {
//           setHActive: setHActive,
//           hActive: hActive,
//           //   subActiveKey: "PO_COUNT",
//           //   subInActiveVal: 0,
//           //   subGridOpen: subGridOpen,
//           //   idKey: "PURORD_ID",
//         },

//         // MoreOpt: PMGridMoreOption,
//         setEdite: handleEdit,

//         ref: activeGridRef,
//         fixHight: false,
//       },
//     ];
//     setGridArrP(gridArr);
//   }, [data, colaps, colapsComp, subData, head, hActive]);

//   return (
//     <div className=" w-full  h-full flex flex-col ">
//       {loading == true && <Loading />}
//       <div ref={containerRef}>
//         <MainTabsGrid
//           tabs={tabsmains}
//           onRefresh={onRefresh}
//           exportProps={exportProps}
//           refArray={[activeGridRef]}
//           scroll={scrollChange}
//           // gridHeader = {false}
//           // tabsShow={false}
//         />
//       </div>
//     </div>
//   );
// };

// export default SupplierBody;
