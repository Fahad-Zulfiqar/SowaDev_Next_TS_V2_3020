"use client";
import React, { useEffect, useRef } from "react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Loading from "../../../../../../../components/misc/loader/loading";
import MainTabsGrid from "../../../../../../../components/misc/bindComponent/MainTabsGrid";
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { GoHome } from "react-icons/go";
import NewProductType from "./customComponents/NewProductType";
import EditProductType from "./customComponents/EditProductType";
import EditProdTypeNotes from "./customComponents/EditProdTypeNotes";
import ProductTypeStatus from "./customComponents/ProductTypeStatus";
import ProductTypeRightDrawer from "./customComponents/ProductTypeRightDrawer";
import ProductTypeActivity from "./customComponents/ProductTypeActivity";
// import Owner from "../../../tax/_components/grid/Owner";
import ActivityLog from "../../../../../../../components/misc/globalComponents/activitylog/ActivityLog";
import RightDrawer from "../../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer";
import { GrHomeRounded } from "react-icons/gr";
import {
  closeDrawer,
  setInputData,
  setRefreshing,
} from "../../_redux/productTypeSlice";
import { RootState } from "../../../../../../../redux/store";
import { ApiProps, ApiResponse, CheckedItem, ColumnDef, GridConfig, ProductType } from "../../types/productTypes";

const ProductTypeBody = () => {
  //states
  const [scrollChange, setScrollChange] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [refresh, setRefresh] = useState(false);
  const [loading, setLoading] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>();
  let [aPIProp, setAPIProp] = useState<ApiProps>({});
  let [gridArrP, setGridArrP] = useState<GridConfig[]>();
  const [data, setData] = useState<ProductType[]>([]);
  const [inactiveData, setInactiveData] = useState<ProductType[]>();
  const [activeData, setActiveData] = useState<ProductType[]>();
  const [colaps, setColaps] = useState(false);
  const [colapsComp, setColapsComp] = useState(false);
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([]);
  const [checkedAll, setCheckedAll] = useState(false);

  //useSelectors
  const refreshing = useSelector((state: RootState) => state.productTypeSlice.refreshing);
  const activityDrawer = useSelector(
    (state: RootState) => state.productTypeSlice.activityDrawer
  );
  const formIndex = useSelector((state: RootState) => state.productTypeSlice.formIndex);
  //   Refs
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeGridRef = useRef(null);
  const InactiveGridRef = useRef(null);
  const dispatch = useDispatch();
  //Arrays
  const Drawertabs = [
    {
      label: "Activity",
      icon: <GrHomeRounded className="text-customIcon text-[14px]" />,
      content: <ActivityLog payloadid={formIndex?.PROD_TYPE_ID} />,
    },
  ];

  const [head, setHead] = useState<ColumnDef[]>([
    {
      title: "Code",
      slector: "CODE",
      Wid: 300,
      filter: "textFilter",
      // customComp: ProdCategoryActivity,
      Modal: ProductTypeRightDrawer,
      Drawer: ProductTypeActivity,
    },
    // {
    //   title: "Owner",
    //   slector: "",
    //   Wid: 100,
    //   customComp: Owner,
    //   hidden: false,
    //   def: false,
    //   edit: false,
    // },
    {
      title: "Name",
      slector: "NAME",
      // customComp: EditProductType,
      Wid: 150,
    },
    {
      title: "Description",
      slector: "DESCRIPTION",
      customComp: EditProductType,
      Wid: 150,
    },
    {
      title: "Notes",
      slector: "NOTES",
      customComp: EditProdTypeNotes,
      Wid: 150,
    },

    {
      title: "Status",
      slector: "",
      Wid: 150,
      Status: ProductTypeStatus,
    },
  ]);

  const filterTabs = {
    actionBtn: {
      // option: option,
      // label: "New",
      // icon: IoIosAdd,
      // onClick: () => {
      //   // dispatch(setNewPromoModal());
      // },
    },

    filter: {
      handleFilter: () => { },
      // FilterComp: PromotionFilter,
    },
    // navigatorShow :  false ,
    sortShow: false,
    // hideShow : false ,

    filterShow: false,
    //  search :{
    //   searchShow : false
    //  }
    //  filterTool : false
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
        // toolBar : false
      },
    },
  ];
  //Payloads
  const payload = {
    data: {
      RNUM_FROM: "1",
      RNUM_TO: "100",
      SEARCH: "",
      ACTIVE_FLAG: "",
      ORDER: "PROD_TYPE_ID DESC",
    },
    action: "Administration",
    method: "GetProductTypeList",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  //functions
  const handleCloseDrawer = () => {
    dispatch(closeDrawer(false));
  };
  const handleGetPartDetList = (data:ApiResponse) => {
    setData(data.Result);
    const dataInActive = data?.Result?.filter((item) => {
      return item.ACTIVE_FLAG === "N";
    });
    const dataActive = data?.Result?.filter((item) => {
      return item.ACTIVE_FLAG === "Y";
    });

    setActiveData(dataActive);
    setInactiveData(dataInActive);
  };

  const onRefreshHandle = () => {
    setRefresh(true);
  };
  const onRefresh = {
    onRefreshHandle: onRefreshHandle,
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
  const handleCheckboxChange = (rowI: number, rowData: ProductType | 'all') => {
    if (rowData == "all" && checkedAll == false) {
      setCheckedAll(true);
      setCheckedItems(data.map((SData, i) => ({ rowI: i, rowData: SData })));
    } else if (rowData == "all" && checkedAll == true) {
      setCheckedAll(false);
      setCheckedItems([]);
    } else  if (typeof rowData !== 'string'){
      if (checked(rowI, rowData)) {
        // Remove the item if it's already checked
        setCheckedItems(
          checkedItems.filter(
            (item) => item.rowI !== rowI && item.rowData !== rowData
          )
        );
      } else {
        // Add the item if it's not checked
        setCheckedItems([...checkedItems, { rowI, rowData }]);
      }
    }
  };
  const selectedRow = (index: any, data: any) => { };
  // const checked = (rowI, rowData) => {
  //   return checkedItems.some(
  //     (item) => item.rowI === rowI && item.rowData === rowData
  //   );
  // };

  const checked = (rowI: number, rowData: ProductType) => {
    return Array.isArray(checkedItems) && checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );
  };


  //useEffect
  useEffect(() => {
    setRefresh(true);
    if (refreshing) {
      dispatch(setInputData(activeData));
    }
    // dispatch(setRefreshing(false));
  }, [refreshing]);
  useEffect(() => {
    dispatch(setRefreshing(false));
  }, [refresh]);

  // for token
  useEffect(() => {
    const Token =
      typeof localStorage !== "undefined"
        ? localStorage.getItem("tokenSession")
        : null;
    setAccessToken(Token);
  }, []);

  // for grid Array
  useEffect(() => {
    const gridArr:GridConfig[] = [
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
          GriddFooterAdd: NewProductType,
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
          colaps: colapsComp,
          setColaps: setColapsComp,
          colapsfunc: colapsfuncComp,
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
  console.log("active Data: ", activeData);
  console.log("inactive Data: ", inactiveData);
  // for api
  useEffect(() => {
    let apiData = {
      PromotionApiData: [
        {
          api: Administration.GetProductTypeList,
          payload: payload,
          func: handleGetPartDetList,
          token: accessToken,
          title: "Active",
        },
      ],
    };

    setAPIProp(apiData as any);
  }, [accessToken]);
  // for multi scrollbar
  useEffect(() => {
    if (data?.length > 0) {
      const container = containerRef?.current;
      const handleOverflowChange = () => {
        setScrollChange((pre) => pre + 1);
      };
      const resizeObserver = new ResizeObserver(handleOverflowChange);
      if(container){

        resizeObserver?.observe(container);
      }

      return () => {
        resizeObserver?.disconnect();
      };
    }
  }, [data]);
  return (
    <div className="w-full  h-fit  flex flex-col overflow-auto pb-5">
      {loading == true && <Loading />}
      <div ref={containerRef}>
        <MainTabsGrid
          tabs={tabsmains as any}
          onRefresh={onRefresh}
          exportProps={exportProps}
          refArray={[activeGridRef, InactiveGridRef]}
          scroll={scrollChange}
          addButton={true}
          GriddFooterAdd={NewProductType}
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

export default ProductTypeBody;
