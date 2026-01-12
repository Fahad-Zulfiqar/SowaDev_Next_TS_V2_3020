"use client";
import react, { useEffect, useRef, useState } from "react";
import Loading from "../../../../../../../components/misc/loader/loading";
import { useDispatch, useSelector } from "react-redux";
import { GoHome } from "react-icons/go";
import Adduom from "../grid/Adduom";
import NewCustomModal from "../.././../../../../../components/misc/pureComponents/custommodal/NewCustomModal";
import useApiFetch from "../../../../../.././../customHook/useApiFetch";
import MainTabsGrid from "../../../../../../../components/misc/bindComponent/MainTabsGrid";
import UomStatus from "../grid/UomStatus";
import RightDrawer from "../../../.././../../../components/misc/pureComponents/rightdrawer/RightDrawer";
import { GrHomeRounded } from "react-icons/gr";
import { setRefreshing, closeDrawer } from "../../redux/uomSlice";
import UomActivity from "../grid/UomActivity";
import InlineEditInput from "../grid/InlineEditInput";

import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import ActivityLog from "../../../../../../../components/misc/globalComponents/activitylog/ActivityLog";
import UMRightDrawer from "../UMRightDrawer";
import { RootState } from "../../../../../../../redux/store";
import { ApiResponse, CheckedItemsState, ColumnDefinition, DrawerTab, GridItem, RowData, TabItem } from "../../types/UomTypes";
const UoMBody = () => {
  //states
  const [scrollChange, setScrollChange] = useState<number>(1);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [aPIProp, setAPIProp] = useState<any>([]);
  const [gridArrP, setGridArrP] = useState<GridItem[] | undefined>(undefined);
  const [data, setData] = useState<ApiResponse>({ Result: [] });
  const [inactiveData, setInactiveData] = useState<any[]>();
  const [activeData, setActiveData] = useState<any[]>();
  const [colaps, setColaps] = useState<boolean>(false);
  const [colapsComp, setColapsComp] = useState<boolean>(false);
  const [checkedItems, setCheckedItems] = useState<CheckedItemsState>({ Result: [] });
  const [checkedAll, setCheckedAll] = useState<boolean>(false);

  //useSelectors
  const refreshing = useSelector((state: RootState) => state.uom.refreshing);
  // console.log("refreshing ", refreshing);
  const activityDrawer = useSelector((state: RootState) => state.uom.activityDrawer);
  const formIndex = useSelector((state: RootState) => state.uom.formIndex);
  //   Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const activeGridRef = useRef(null);
  const InactiveGridRef = useRef(null);
  const dispatch = useDispatch();
  //Arrays
  const Drawertabs: DrawerTab[] = [
    {
      label: "Activity",
      icon: <GrHomeRounded className="text-customIcon text-[14px]" />,
      content: <ActivityLog payloadid={formIndex?.UOM_ID ?? 0} />,
    },
  ];

  const [head, setHead] = useState<ColumnDefinition[]>([
    {
      title: "ID",
      slector: "UOM_ID",
      Wid: 407,
      Modal: UMRightDrawer,
      Drawer: UomActivity,
    },
    {
      title: "Name",
      slector: "CODE",
      Wid: 200,
      Status: "",
      filter: "checkFilter",
      checkFilterOptions: ["NEW"],
      // customComp: InlineEditInput,
    },
    {
      title: "Description",
      slector: "DESCRIPTION",
      Wid: 200,
      Status: "",
      filter: "checkFilter",
      checkFilterOptions: ["NEW"],
      customComp: InlineEditInput,
    },
    {
      title: "Status",
      slector: "RECEIVING_STATUS",
      Wid: 150,
      // Status: "",
      Status: UomStatus,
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

  const tabsmains: TabItem[] = [
    {
      icon: <GoHome />,
      label: "Details",
      Gridcontent: {
        gridArr: gridArrP ?? [],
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
  const PayloadPartList = {
    data: {
      SEARCH: "",
      ORDER: "UOM_ID DESC",
      RNUM_FROM: "1",
      RNUM_TO: "100",
      ACTIVE_FLAG: "",
    },
    action: "Administration",
    method: "GetUomList",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  //functions
  const handleCloseDrawer = () => {
    dispatch(closeDrawer(false));
  };
  const handleGetPartDetList = (data: ApiResponse) => {
    setData(data.Result);
    const dataInActive = data?.Result?.filter((item: { ACTIVE_FLAG: string; }) => {
      return item.ACTIVE_FLAG == "N";
    });
    const dataActive = data?.Result?.filter((item: { ACTIVE_FLAG: string; }) => {
      return item.ACTIVE_FLAG == "Y";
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
  const handleCheckboxChange = (rowI: number, rowData: RowData | 'all') => {
    if (rowData == "all" && checkedAll == false) {
      setCheckedAll(true);
      const items: RowData[] = data.Result?.map((item: RowData) => item) || [];

      setCheckedItems({ Result: items });
    } else if (rowData == "all" && checkedAll == true) {
      setCheckedAll(false);
      setCheckedItems({ Result: [] });
    } else {
      if (typeof rowData !== "string") {
        if (checked(rowI, rowData)) {
          // Remove the item if it's already checked
          const filtered = (checkedItems?.Result ?? []).filter(
            (item) => item.rowI !== rowI || item.rowData.CODE !== rowData.CODE
          );

          setCheckedItems({ Result: filtered });
        };
      } else {
        // Add the item if it's not checked
        [
          ...(checkedItems?.Result ?? []), // Safely access Result or default to an empty array
          { rowI, rowData }
        ]
      }
    }
  };
  const selectedRow = (index: number, data: any) => { };
  const checked = (rowI: number, rowData: any): boolean => {
    if (rowData !== "all" && checkedItems?.Result) {
      return checkedItems.Result.some(
        (item) => item.rowI === rowI && item.rowData.CODE === rowData.CODE
      );
    }
    return false; // 
  };

  //useEffect
  useEffect(() => {
    setRefresh(true);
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
    const gridArr: GridItem[] = [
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
          GriddFooterAdd: Adduom,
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
  // for api
  useEffect(() => {
    let apiData = {
      PromotionApiData: [
        {
          api: Administration.GetUoMList,
          payload: PayloadPartList,
          func: handleGetPartDetList,
          token: accessToken,
          title: "Active",
        },
      ],
    };

    setAPIProp(apiData);
  }, [accessToken]);
  // for multi scrollbar
  useEffect(() => {
    if (data?.length > 0) {
      const container = containerRef?.current;
      const handleOverflowChange = () => {
        setScrollChange((pre) => pre + 1);
      };
      const resizeObserver = new ResizeObserver(handleOverflowChange);
      if (container) {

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
          GriddFooterAdd={Adduom}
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
export default UoMBody;
