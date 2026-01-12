"use client";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Loading from "../../../../../../../components/misc/loader/loading";
import MainTabsGrid from "../../../../../../../components/misc/bindComponent/MainTabsGrid";
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { GoHome } from "react-icons/go";
import NewProductGroups from "./customComponents/NewProductGroups";
import EditProductGroups from "./customComponents/EditProductGroups";
import EditProdGroupsNotes from "./customComponents/EditProdGroupsNotes";
import EditProdGroupsName from "./customComponents/EditProdGroupsName";
import ProductGroupsStatus from "./customComponents/ProductGroupsStatus";
import ProductGroupsRightDrawer from "./customComponents/ProductGroupsRightDrawer";
import ProductGroupsActivity from "./customComponents/ProductGroupsActivity";
import ActivityLog from "../../../../../../../components/misc/globalComponents/activitylog/ActivityLog";
import RightDrawer from "../../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer";
import { GrHomeRounded } from "react-icons/gr";
import { closeDrawer, setRefreshing } from "../../_redux/productGroupsSlice";

const ProductGroupsBody: React.FC = () => {
  const [scrollChange, setScrollChange] = useState<number>(1);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  // const [aPIProp, setAPIProp] = useState<any[]>([]);
  let [aPIProp, setAPIProp] = useState<any>({});
  const [gridArrP, setGridArrP] = useState<any>([]);
  const [data, setData] = useState<any[]>([]);
  const [inactiveData, setInactiveData] = useState<any[]>([]);
  const [activeData, setActiveData] = useState<any[]>([]);
  const [colaps, setColaps] = useState<boolean>(false);
  const [colapsComp, setColapsComp] = useState<boolean>(false);
  const [checkedItems, setCheckedItems] = useState<any[]>([]);
  const [checkedAll, setCheckedAll] = useState<boolean>(false);

  const refreshing = useSelector((state: any) => state.productGroupsSlice.refreshing);
  const activityDrawer = useSelector((state: any) => state.productGroupsSlice.activityDrawer);
  const formIndex = useSelector((state: any) => state.productGroupsSlice.formIndex);

  const containerRef = useRef<HTMLDivElement>(null);
  const activeGridRef = useRef<HTMLDivElement>(null);
  const InactiveGridRef = useRef<HTMLDivElement>(null);
  const dispatch = useDispatch();

  const Drawertabs = [
    {
      label: "Activity",
      icon: <GrHomeRounded className="text-customIcon text-[14px]" />,
      content: <ActivityLog payloadid={formIndex?.PARGRO_ID} />,
    },
  ];

  const [head, setHead] = useState<any[]>([
    {
      title: "Code",
      slector: "CODE",
      Wid: 300,
      filter: "textFilter",
      Modal: ProductGroupsRightDrawer,
      Drawer: ProductGroupsActivity,
    },
    {
      title: "Name",
      slector: "NAME",
      customComp: EditProdGroupsName,
      Wid: 150,
    },
    {
      title: "Description",
      slector: "DESCRIPTION",
      customComp: EditProductGroups,
      Wid: 150,
    },
    {
      title: "Notes",
      slector: "NOTES",
      customComp: EditProdGroupsNotes,
      Wid: 150,
    },
    {
      title: "Status",
      slector: "",
      Wid: 150,
      Status: ProductGroupsStatus,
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
        handleApi: aPIProp.PromotionApiData,
        defColmn: head,
        setDefColmn: setHead,
        filterTabs: filterTabs,
        refresh: refresh,
        setRefresh: setRefresh,
      },
    },
  ];

  const payload = {
    data: {
      RNUM_FROM: "1",
      RNUM_TO: "100",
      SEARCH: "",
      ACTIVE_FLAG: "",
      ORDER: "PARGRO_ID DESC",
    },
    action: "Administration",
    method: "GetPartGroupList",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  const handleCloseDrawer = () => dispatch(closeDrawer());

  const handleGetPartDetList = (data: any) => {
    setData(data.Result);
    setActiveData(data.Result?.filter((item: any) => item.ACTIVE_FLAG === "Y"));
    setInactiveData(data.Result?.filter((item: any) => item.ACTIVE_FLAG === "N"));
  };

  const onRefresh = { onRefreshHandle: () => setRefresh(true) };

  const exportProps = {
    fileName: "",
    fileExtension: "xls",
    data: data,
  };

  const colapsfunc = () => {
    if (colaps && !colapsComp) setColapsComp(true);
    setColaps(!colaps);
  };

  const colapsfuncComp = () => {
    if (!colaps && colapsComp) setColaps(true);
    setColapsComp(!colapsComp);
  };

  const handleCheckboxChange = (rowI: number, rowData: any) => {
    if (rowData === "all" && !checkedAll) {
      setCheckedAll(true);
      const arr = data.map((SData, i) => ({ rowI: i, rowData: SData }));
      setCheckedItems(arr);
    } else if (rowData === "all" && checkedAll) {
      setCheckedAll(false);
      setCheckedItems([]);
    } else {
      if (checked(rowI, rowData)) {
        setCheckedItems(checkedItems.filter((item) => item.rowI !== rowI && item.rowData !== rowData));
      } else {
        setCheckedItems([...checkedItems, { rowI, rowData }]);
      }
    }
  };

  const selectedRow = (index: number, data: any) => {};

  const checked = (rowI: number, rowData: any) => {
    return Array.isArray(checkedItems) && checkedItems.some((item:any) => item.rowI === rowI && item.rowData === rowData);
  };

  useEffect(() => {
    setRefresh(true);
  }, [refreshing]);

  useEffect(() => {
    dispatch(setRefreshing(false));
  }, [refresh]);

  useEffect(() => {
    const Token = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null;
    setAccessToken(Token);
  }, []);

  useEffect(() => {
    const gridArr = [
      {
        colmnList: { colmn: head, setColmn: setHead },
        title: { GridTitle: "Active", GridColor: "#4ade80" },
        data: { Griddata: activeData },
        colapsList: { GridColaps: true, colaps, setColaps, colapsfunc },
        footerComp: { addFooterComp: true, addFooterSubComp: false, GriddFooterAdd: NewProductGroups },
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
    ];
    setGridArrP(gridArr);
  }, [inactiveData, activeData, colaps, colapsComp, head]);

  useEffect(() => {
    const apiData = {
      PromotionApiData: [
        {
          api: Administration.GetPartGroupList,
          payload: payload,
          func: handleGetPartDetList,
          token: accessToken,
          title: "Active",
        },
      ],
    };
    setAPIProp(apiData);
  }, [accessToken]);

  useEffect(() => {
    if (data?.length > 0) {
      const container = containerRef?.current;
      const resizeObserver = new ResizeObserver(() => setScrollChange((pre) => pre + 1));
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
          onRefresh={onRefresh}
          exportProps={exportProps}
          refArray={[activeGridRef, InactiveGridRef]}
          scroll={scrollChange}
          // addButton={true}
          // GriddFooterAdd={NewProductGroups}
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

export default ProductGroupsBody;



// "use client";
// import React, { useEffect, useRef } from "react";
// import { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";

// import Loading from "../../../../../../../components/misc/loader/loading";
// import MainTabsGrid from "../../../../../../../components/misc/bindComponent/MainTabsGrid";
// import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
// import { GoHome } from "react-icons/go";
// import NewProductGroups from "./customComponents/NewProductGroups";
// import EditProductGroups from "./customComponents/EditProductGroups";
// import EditProdGroupsNotes from "./customComponents/EditProdGroupsNotes";
// import EditProdGroupsName from "./customComponents/EditProdGroupsName";
// import ProductGroupsStatus from "./customComponents/ProductGroupsStatus";
// import ProductGroupsRightDrawer from "./customComponents/ProductGroupsRightDrawer";
// import ProductGroupsActivity from "./customComponents/ProductGroupsActivity";
// // import Owner from "../../../tax/_components/grid/Owner";
// import ActivityLog from "../../../../../../../components/misc/globalComponents/activitylog/ActivityLog";
// import RightDrawer from "../../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer";
// import { GrHomeRounded } from "react-icons/gr";
// import { closeDrawer, setRefreshing } from "../../_redux/productGroupsSlice";

// const ProductGroupsBody = () => {
//   //states
//   const [scrollChange, setScrollChange] = useState(1);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [refresh, setRefresh] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [accessToken, setAccessToken] = useState();
//   let [aPIProp, setAPIProp] = useState([]);
//   let [gridArrP, setGridArrP] = useState();
//   const [data, setData] = useState([]);
//   const [inactiveData, setInactiveData] = useState();
//   const [activeData, setActiveData] = useState();
//   const [colaps, setColaps] = useState(false);
//   const [colapsComp, setColapsComp] = useState(false);
//   const [checkedItems, setCheckedItems] = useState([]);
//   const [checkedAll, setCheckedAll] = useState(false);

//   //useSelectors
//   const refreshing = useSelector(
//     (state) => state.productGroupsSlice.refreshing
//   );
//   const activityDrawer = useSelector(
//     (state) => state.productGroupsSlice.activityDrawer
//   );
//   const formIndex = useSelector((state) => state.productGroupsSlice.formIndex);
//   //   Refs
//   const containerRef = useRef(null);
//   const activeGridRef = useRef(null);
//   const InactiveGridRef = useRef(null);
//   const dispatch = useDispatch();
//   //Arrays
//   const Drawertabs = [
//     {
//       label: "Activity",
//       icon: <GrHomeRounded className="text-customIcon text-[14px]" />,
//       content: <ActivityLog payloadid={formIndex?.PARGRO_ID} />,
//     },
//   ];

//   const [head, setHead] = useState([
//     {
//       title: "Code",
//       slector: "CODE",
//       Wid: 300,
//       filter: "textFilter",
//       // customComp: ProdCategoryActivity,
//       Modal: ProductGroupsRightDrawer,
//       Drawer: ProductGroupsActivity,
//     },
//     // {
//     //   title: "Owner",
//     //   slector: "",
//     //   Wid: 100,
//     //   customComp: Owner,
//     //   hidden: false,
//     //   def: false,
//     //   edit: false,
//     // },
//     {
//       title: "Name",
//       slector: "NAME",
//       customComp: EditProdGroupsName,
//       Wid: 150,
//     },
//     {
//       title: "Description",
//       slector: "DESCRIPTION",
//       customComp: EditProductGroups,
//       Wid: 150,
//     },
//     {
//       title: "Notes",
//       slector: "NOTES",
//       customComp: EditProdGroupsNotes,
//       Wid: 150,
//     },

//     {
//       title: "Status",
//       slector: "",
//       Wid: 150,
//       Status: ProductGroupsStatus,
//     },
//   ]);

//   const filterTabs = {
//     actionBtn: {
//       // option: option,
//       // label: "New",
//       // icon: IoIosAdd,
//       // onClick: () => {
//       //   // dispatch(setNewPromoModal());
//       // },
//     },

//     filter: {
//       handleFilter: () => {},
//       // FilterComp: PromotionFilter,
//     },
//     // navigatorShow :  false ,
//     sortShow: false,
//     // hideShow : false ,

//     filterShow: false,
//     //  search :{
//     //   searchShow : false
//     //  }
//     //  filterTool : false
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
//         // toolBar : false
//       },
//     },
//   ];
//   //Payloads
//   const payload = {
//     data: {
//       RNUM_FROM: "1",
//       RNUM_TO: "100",
//       SEARCH: "",
//       ACTIVE_FLAG: "",
//       ORDER: "PARGRO_ID DESC",
//     },
//     action: "Administration",
//     method: "GetPartGroupList",
//     username: "admin",
//     type: "rpc",
//     tid: "144",
//   };

//   //functions
//   const handleCloseDrawer = () => {
//     dispatch(closeDrawer());
//   };
//   const handleGetPartDetList = (data) => {
//     setData(data.Result);
//     const dataInActive = data?.Result?.filter((item) => {
//       return item.ACTIVE_FLAG === "N";
//     });
//     const dataActive = data?.Result?.filter((item) => {
//       return item.ACTIVE_FLAG == "Y";
//     });

//     setActiveData(dataActive);
//     setInactiveData(dataInActive);
//   };

//   const onRefreshHandle = () => {
//     setRefresh(true);
//   };
//   const onRefresh = {
//     onRefreshHandle: onRefreshHandle,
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
//   const handleCheckboxChange = (rowI, rowData) => {
//     if (rowData == "all" && checkedAll == false) {
//       setCheckedAll(true);
//       const arr = data?.Result?.map((SData, i) => {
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
//         // setCheckedItems((previousCheckItems)=>(
//         //   Array.isArray(previousCheckItems) ?
//         //   previousCheckItems.filter((item)=>item.rowI !== rowI && item.rowData!==rowData):[]
//         // ))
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
//   const selectedRow = (index, data) => {};
//   // const checked = (rowI, rowData) => {
//   //   return checkedItems.some(
//   //     (item) => item.rowI === rowI && item.rowData === rowData
//   //   );
//   // };
//   const checked = (rowI, rowData) => {
//     return Array.isArray(checkedItems) && checkedItems.some(
//       (item) => item.rowI === rowI && item.rowData === rowData
//     );
//   };

//   //useEffect
//   useEffect(() => {
//     setRefresh(true);
//     // dispatch(setRefreshing(false));
//   }, [refreshing]);
//   useEffect(() => {
//     dispatch(setRefreshing(false));
//   }, [refresh]);

//   // for token
//   useEffect(() => {
//     const Token =
//       typeof localStorage !== "undefined"
//         ? localStorage.getItem("tokenSession")
//         : null;
//     setAccessToken(Token);
//   }, []);

//   // for grid Array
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
//           GriddFooterAdd: NewProductGroups,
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
//   // for api
//   useEffect(() => {
//     let apiData = {
//       PromotionApiData: [
//         {
//           api: Administration.GetPartGroupList,
//           payload: payload,
//           func: handleGetPartDetList,
//           token: accessToken,
//           title: "Active",
//         },
//       ],
//     };

//     setAPIProp(apiData);
//   }, [accessToken]);
//   // for multi scrollbar
//   useEffect(() => {
//     if (data?.length > 0) {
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
//   }, [data]);
//   return (
//     <div className="w-full  h-fit  flex flex-col overflow-auto pb-5">
//       {loading == true && <Loading />}
//       <div ref={containerRef}>
//         <MainTabsGrid
//           tabs={tabsmains}
//           onRefresh={onRefresh}
//           exportProps={exportProps}
//           refArray={[activeGridRef, InactiveGridRef]}
//           scroll={scrollChange}
//           addButton={true}
//           GriddFooterAdd={NewProductGroups}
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

// export default ProductGroupsBody;
