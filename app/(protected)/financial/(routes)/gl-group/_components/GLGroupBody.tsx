// "use client";
// import React, { useEffect, useRef, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import GLGroupStatus from "./customComponents/GLGroupStatus";

// import Loading from "../../../../../../components/misc/loader/loading";
// import MainTabsGrid from "../../../../../../components/misc/bindComponent/MainTabsGrid";
// import { Inventory } from "../../../../../../components/misc/pureComponents/constants/apiConstant";
// import { GoHome } from "react-icons/go";
// import { closeDrawer } from "../_redux/GLGroupSlice";
// import NewGroupCatagory from "./customComponents/NewGroupCatagory";
// import EditGroupCatagory from "./customComponents/EditGroupCatagory";
// import GLGroupActivity from "./customComponents/GLGroupActivity";
// import GLGroupRightDrawer from "./customComponents/GLGroupRightDrawer";
// import Owner from "../../../../settings/(routes)/tax/_components/grid/Owner";
// import ActivityLog from "../../../../../../components/misc/globalComponents/activitylog/ActivityLog";
// import RightDrawer from "../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer";
// import { GrHomeRounded } from "react-icons/gr";
// import PayableAndRecievable from "./customComponents/DropdownPayAndRec";
// // import { onDataLoad } from "./../_redux/GLGroupSlice";

// // Define types for the props if needed
// interface GLGroupData {
//   CODE: string;
//   DESCRIPTION: string;
//   SALES_PRIORITY: string;
//   ACTIVE_FLAG: string;
//   ID: string;
//   [key: string]: any; // For any other properties
// }

// interface ResultData {
//   Result?: GLGroupData[];
//   [key: string]: any;
// }
// interface ProductCategoryBodyProps {}

// const ProductCategoryBody: React.FC<ProductCategoryBodyProps> = () => {
//   // States
//   const [scrollChange, setScrollChange] = useState(1);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [refresh, setRefresh] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [accessToken, setAccessToken] = useState<string | null>();
//   let [aPIProp, setAPIProp] = useState<any>([]);
//   let [gridArrP, setGridArrP] = useState<any>();
//   const [data, setData] = useState<any[] | null | unknown>([]);
//   const [inactiveData, setInactiveData] = useState<any>();
//   const [activeData, setActiveData] = useState<any>();
//   const [colaps, setColaps] = useState(false);
//   const [colapsComp, setColapsComp] = useState(false);
//   const [checkedItems, setCheckedItems] = useState<any[]>([]);
//   const [checkedAll, setCheckedAll] = useState(false);
//   const refreshes = useSelector((state: any) => state.glGroupSlice.refreshing);

//   // UseSelectors
//   const refreshing = useSelector((state: any) => state.prodCategorySlice.refreshing);
//   const activityDrawer = useSelector(
//     (state: any) => state.prodCategorySlice.activityDrawer
//   );
//   const formIndex = useSelector((state: any) => state.prodCategorySlice.formIndex);

//   // Refs
//   const containerRef = useRef<HTMLDivElement | null>(null);
//   const activeGridRef = useRef<any>(null);
//   const InactiveGridRef = useRef<any>(null);
//   const dispatch = useDispatch();

//   // Arrays
//   const Drawertabs = [
//     {
//       label: "Activity",
//       icon: <GrHomeRounded className="text-customIcon text-[14px]" />,
//       content: <ActivityLog payloadid={formIndex?.ID || ""}/>,
//     },
//   ];

//   const [head, setHead] = useState([
//     {
//       title: "Code",
//       slector: "CODE",
//       Wid: 300,
//       filter: "textFilter",
//       customComp: GLGroupActivity,
//       Modal: GLGroupRightDrawer,
//       Drawer: GLGroupActivity,
//     },
//     {
//       title: "Owner",
//       slector: "",
//       Wid: 100,
//       customComp: Owner,
//       hidden: false,
//       def: false,
//       edit: false,
//     },
//     {
//       title: "Description",
//       slector: "DESCRIPTION",
//       customComp: EditGroupCatagory,
//       Wid: 150,
//     },
//     {
//       title: "Group Type",
//       slector: "SALES_PRIORITY",
//       Wid: 90,
//       customComp: PayableAndRecievable,
//       filter: "checkFilter",
//       checkFilterOptions: ["NEW"],
//     },
//     { title: "Status", slector: "", Wid: 150, Status: GLGroupStatus },
//   ]);

//   const filterTabs = {
//     actionBtn: {},
//     filter: {
//       handleFilter: () => {},
//     },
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

//   // Payloads
//   const payload = {
//     data: {
//       RNUM_FROM: 1,
//       RNUM_TO: 25,
//       SEARCH: "",
//       ORDER: "",
//       ACTIVE_FLAG: "Y",
//       OFFSET: "",
//     },
//     action: "InventoryWeb",
//     method: "GetGlAccountGroup",
//     username: "SALES",
//     type: "rpc",
//     tid: "144",
//   };

//   // Functions
//   const handleCloseDrawer = () => {
//     dispatch(closeDrawer());
//   };

//   const handleGetPartDetList = (data: any) => {
//     setData(data.Result);
//     const dataInActive = data?.Result?.filter((item: any) => item.ACTIVE_FLAG === "y");
//     const dataActive = data?.Result?.filter((item: any) => item.ACTIVE_FLAG == "Y");

//     setActiveData(dataActive);
//     setInactiveData(dataInActive);
//   };

//   const onRefreshHandle = () => {
//     setRefresh(true);
//   };

//   const exportProps = {
//     fileName: "",
//     fileExtension: "xls",
//     data: data,
//   };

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

//   const handleCheckboxChange = (rowI: number, rowData: string) => {
//     if (rowData == "all" && checkedAll == false) {
//       setCheckedAll(true);
//       const arr = data?.Result?.map((SData: any, i: number) => {
//         let obj = { rowI: i, rowData: SData };
//         return obj;
//       });
//       setCheckedItems(arr);
//     } else if (rowData == "all" && checkedAll == true) {
//       setCheckedAll(false);
//       setCheckedItems([]);
//     } else {
//       if (checked(rowI, rowData)) {
//         setCheckedItems(
//           checkedItems.filter((item) => item.rowI !== rowI && item.rowData !== rowData)
//         );
//       } else {
//         setCheckedItems([...checkedItems, { rowI, rowData }]);
//       }
//     }
//   };

//   const selectedRow = (index: number, data: any) => {};

//   const checked = (rowI: number, rowData: any) => {
//     return checkedItems.some((item) => item.rowI === rowI && item.rowData === rowData);
//   };

//   // Token
//   useEffect(() => {
//     const Token =
//       typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null;
//     setAccessToken(Token);
//   }, []);

//   // Grid Array
//   useEffect(() => {
//     const gridArr = [
//       {
//         colmnList: {
//           colmn: head,
//           setColmn: setHead,
//         },

//         title: {
//           GridTitle: "Active",
//           GridColor: "#4ade80",
//         },
//         data: {
//           Griddata: activeData,
//         },
//         colapsList: {
//           GridColaps: true,
//           colaps: colaps,
//           setColaps: setColaps,
//           colapsfunc: colapsfunc,
//         },
//         footerComp: {
//           addFooterComp: true,
//           addFooterSubComp: false,
//           GriddFooterAdd: NewGroupCatagory,
//         },
//         checkBox: {
//           selectedRow: selectedRow,
//           checked: checked,
//           handleCheckboxChange: handleCheckboxChange,
//         },

//         ref: activeGridRef,
//         fixHight: false,
//       },
//       {
//         colmnList: {
//           colmn: head,
//           setColmn: setHead,
//         },

//         title: {
//           GridTitle: "Inactive",
//           GridColor: "#F87171",
//         },
//         data: {
//           Griddata: inactiveData,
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
//         },
//         checkBox: {
//           selectedRow: selectedRow,
//           checked: checked,
//           handleCheckboxChange: handleCheckboxChange,
//         },

//         ref: InactiveGridRef,
//         fixHight: false,
//       },
//     ];
//     setGridArrP(gridArr);
//   }, [inactiveData, activeData, colaps, colapsComp, head]);

//   // API
//   useEffect(() => {
//     let apiData = {
//       PromotionApiData: [
//         {
//           api: Inventory.GetGlAccountGroup,
//           payload: payload,
//           func: handleGetPartDetList,
//           token: accessToken,
//           title: "Active",
//         },
//       ],
//     };

//     setAPIProp(apiData);
//   }, [accessToken, refreshes]);

//   // Multi Scrollbar
//   useEffect(() => {
//     if (data?.length > 0) {
//       const container = containerRef?.current;

//       // Check if container is not null before using ResizeObserver
//       if (container) {
//         const handleOverflowChange = (entries: ResizeObserverEntry[]) => {
//           setScrollChange((prev) => prev + 1);
//         };

//         const resizeObserver = new ResizeObserver(handleOverflowChange);
//         resizeObserver.observe(container);

//         // Clean up observer on component unmount
//         return () => {
//           resizeObserver.disconnect();
//         };
//       }
//     }
//   }, [data]);


//   return (
//     <div className="w-full h-fit flex flex-col overflow-auto pb-5">
//       {loading && <Loading />}
//       <div ref={containerRef}>
//         <MainTabsGrid
//           tabs={tabsmains}
//           onRefresh={onRefreshHandle}
//           exportProps={exportProps}
//           refArray={[activeGridRef, InactiveGridRef]}
//           scroll={scrollChange}
//           addButton={true}
//           GriddFooterAdd={NewGroupCatagory}
//         />
//       </div>
//       <RightDrawer
//         isOpen={activityDrawer}
//         onClose={handleCloseDrawer}
//         heading={formIndex?.CODE}
//         tabs={Drawertabs}
//       />
//     </div>
//   );
// };

// export default ProductCategoryBody;


"use client";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import GLGroupStatus from "./customComponents/GLGroupStatus";

import Loading from "../../../../../../components/misc/loader/loading";
import MainTabsGrid from "../../../../../../components/misc/bindComponent/MainTabsGrid";
import { Inventory } from "../../../../../../components/misc/pureComponents/constants/apiConstant";
import { GoHome } from "react-icons/go";
import { closeDrawer } from "../_redux/GLGroupSlice";
import NewGroupCatagory from "./customComponents/NewGroupCatagory";
import EditGroupCatagory from "./customComponents/EditGroupCatagory";
import GLGroupActivity from "./customComponents/GLGroupActivity";
import GLGroupRightDrawer from "./customComponents/GLGroupRightDrawer";
import Owner from "../../../../settings/(routes)/tax/_components/grid/Owner";
import ActivityLog from "../../../../../../components/misc/globalComponents/activitylog/ActivityLog";
import RightDrawer from "../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer";
import { GrHomeRounded } from "react-icons/gr";
import PayableAndRecievable from "./customComponents/DropdownPayAndRec";
// import { onDataLoad } from "./../_redux/GLGroupSlice";

// Define interface for data structure
interface GLGroupData {
  CODE: string;
  DESCRIPTION: string;
  SALES_PRIORITY: string;
  ACTIVE_FLAG: string;
  ID: string;
  [key: string]: any; // For any other properties
}

interface ResultData {
  Result?: GLGroupData[];
  [key: string]: any;
}

// Define types for the props if needed
interface ProductCategoryBodyProps {}

const ProductCategoryBody: React.FC<ProductCategoryBodyProps> = () => {
  // States
  const [scrollChange, setScrollChange] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [loading, setLoading] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>();
  let [aPIProp, setAPIProp] = useState<any>([]);
  let [gridArrP, setGridArrP] = useState<any>();
  const [data, setData] = useState<ResultData>({});
  const [inactiveData, setInactiveData] = useState<GLGroupData[]>([]);
  const [activeData, setActiveData] = useState<GLGroupData[]>([]);
  const [colaps, setColaps] = useState(false);
  const [colapsComp, setColapsComp] = useState(false);
  const [checkedItems, setCheckedItems] = useState<any[]>([]);
  const [checkedAll, setCheckedAll] = useState(false);
  const refreshes = useSelector((state: any) => state.glGroupSlice.refreshing);

  // UseSelectors
  const refreshing = useSelector((state: any) => state.prodCategorySlice.refreshing);
  const activityDrawer = useSelector(
    (state: any) => state.prodCategorySlice.activityDrawer
  );
  const formIndex = useSelector((state: any) => state.prodCategorySlice.formIndex);

  // Refs
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeGridRef = useRef<any>(null);
  const InactiveGridRef = useRef<any>(null);
  const dispatch = useDispatch();

  // Arrays
  const Drawertabs = [
    {
      label: "Activity",
      icon: <GrHomeRounded className="text-customIcon text-[14px]" />,
      content: <ActivityLog payloadid={formIndex?.ID || ""}/>,
    },
  ];

  const [head, setHead] = useState([
    {
      title: "Code",
      slector: "CODE",
      Wid: 300,
      filter: "textFilter",
      customComp: GLGroupActivity,
      Modal: GLGroupRightDrawer,
      Drawer: GLGroupActivity,
    },
    {
      title: "Owner",
      slector: "",
      Wid: 100,
      customComp: Owner,
      hidden: false,
      def: false,
      edit: false,
    },
    {
      title: "Description",
      slector: "DESCRIPTION",
      customComp: EditGroupCatagory,
      Wid: 150,
    },
    {
      title: "Group Type",
      slector: "SALES_PRIORITY",
      Wid: 90,
      customComp: PayableAndRecievable,
      filter: "checkFilter",
      checkFilterOptions: ["NEW"],
    },
    { title: "Status", slector: "", Wid: 150, Status: GLGroupStatus },
  ]);

  const filterTabs = {
    actionBtn: {},
    filter: {
      handleFilter: () => {},
    },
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
        handleApi: aPIProp.PromotionApiData,
        defColmn: head,
        setDefColmn: setHead,
        filterTabs: filterTabs,
        refresh: refresh,
        setRefresh: setRefresh,
      },
    },
  ];

  // Payloads
  const payload = {
    data: {
      RNUM_FROM: 1,
      RNUM_TO: 25,
      SEARCH: "",
      ORDER: "",
      ACTIVE_FLAG: "Y",
      OFFSET: "",
    },
    action: "InventoryWeb",
    method: "GetGlAccountGroup",
    username: "SALES",
    type: "rpc",
    tid: "144",
  };

  // Functions
  const handleCloseDrawer = () => {
    dispatch(closeDrawer());
  };

  const handleGetPartDetList = (responseData: ResultData) => {
    setData(responseData);
    
    if (responseData.Result && Array.isArray(responseData.Result)) {
      const dataInActive = responseData.Result.filter((item: GLGroupData) => item.ACTIVE_FLAG === "y");
      const dataActive = responseData.Result.filter((item: GLGroupData) => item.ACTIVE_FLAG === "Y");

      setActiveData(dataActive);
      setInactiveData(dataInActive);
    } else {
      // Handle case where Result is undefined or not an array
      setActiveData([]);
      setInactiveData([]);
    }
  };

  const onRefreshHandle = () => {
    setRefresh(true);
  };

  const exportProps = {
    fileName: "",
    fileExtension: "xls",
    data: data,
  };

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

  const handleCheckboxChange = (rowI: number, rowData: string) => {
    if (rowData == "all" && checkedAll == false) {
      setCheckedAll(true);
      
      // Safely access data.Result
      if (data.Result && Array.isArray(data.Result)) {
        const arr = data.Result.map((SData: any, i: number) => {
          let obj = { rowI: i, rowData: SData };
          return obj;
        });
        setCheckedItems(arr);
      }
    } else if (rowData == "all" && checkedAll == true) {
      setCheckedAll(false);
      setCheckedItems([]);
    } else {
      if (checked(rowI, rowData)) {
        setCheckedItems(
          checkedItems.filter((item) => item.rowI !== rowI && item.rowData !== rowData)
        );
      } else {
        setCheckedItems([...checkedItems, { rowI, rowData }]);
      }
    }
  };

  const selectedRow = (index: number, data: any) => {};

  const checked = (rowI: number, rowData: any) => {
    return checkedItems.some((item) => item.rowI === rowI && item.rowData === rowData);
  };

  // Token
  useEffect(() => {
    const Token =
      typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null;
    setAccessToken(Token);
  }, []);

  // Grid Array
  useEffect(() => {
    const gridArr = [
      {
        colmnList: {
          colmn: head,
          setColmn: setHead,
        },

        title: {
          GridTitle: "Active",
          GridColor: "#4ade80",
        },
        data: {
          Griddata: activeData,
        },
        colapsList: {
          GridColaps: true,
          colaps: colaps,
          setColaps: setColaps,
          colapsfunc: colapsfunc,
        },
        footerComp: {
          addFooterComp: true,
          addFooterSubComp: false,
          GriddFooterAdd: NewGroupCatagory,
        },
        checkBox: {
          selectedRow: selectedRow,
          checked: checked,
          handleCheckboxChange: handleCheckboxChange,
        },

        ref: activeGridRef,
        fixHight: false,
      },
      {
        colmnList: {
          colmn: head,
          setColmn: setHead,
        },

        title: {
          GridTitle: "Inactive",
          GridColor: "#F87171",
        },
        data: {
          Griddata: inactiveData,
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

        ref: InactiveGridRef,
        fixHight: false,
      },
    ];
    setGridArrP(gridArr);
  }, [inactiveData, activeData, colaps, colapsComp, head]);

  // API
  useEffect(() => {
    let apiData = {
      PromotionApiData: [
        {
          api: Inventory.GetGlAccountGroup,
          payload: payload,
          func: handleGetPartDetList,
          token: accessToken,
          title: "Active",
        },
      ],
    };

    setAPIProp(apiData);
  }, [accessToken, refreshes]);

  // Multi Scrollbar
  useEffect(() => {
    if (data.Result && data.Result.length > 0) {
      const container = containerRef?.current;

      // Check if container is not null before using ResizeObserver
      if (container) {
        const handleOverflowChange = (entries: ResizeObserverEntry[]) => {
          setScrollChange((prev) => prev + 1);
        };

        const resizeObserver = new ResizeObserver(handleOverflowChange);
        resizeObserver.observe(container);

        // Clean up observer on component unmount
        return () => {
          resizeObserver.disconnect();
        };
      }
    }
  }, [data]);


  return (
    <div className="w-full h-fit flex flex-col overflow-auto pb-5">
      {loading && <Loading />}
      <div ref={containerRef}>
        <MainTabsGrid
          tabs={tabsmains}
          onRefresh={onRefreshHandle}
          exportProps={exportProps}
          refArray={[activeGridRef, InactiveGridRef]}
          scroll={scrollChange}
          addButton={true}
          GriddFooterAdd={NewGroupCatagory}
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

export default ProductCategoryBody;