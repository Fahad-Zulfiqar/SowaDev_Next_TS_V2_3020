"use client";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Loading from "../../../../../../../components/misc/loader/loading";
import MainTabsGrid from "../../../../../../../components/misc/bindComponent/MainTabsGrid";
import SessionFilter from "../SessionFilter";
import SessionRightDrawer from "./SessionRightDrawer";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { GoHome } from "react-icons/go";
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import ActionColumn from "../ActionColumn";
import { setRefreshing } from "../../_redux/sessionSlice";
import { RootState } from "../../../../../../../redux/store";
import { APIProp, SessionData } from "../../types/Sessiontypes";
import { CheckedItem, ForexItem } from "../../../forex/types/ForexTypes";

const SessionBody = () => {
  // States
  const [scrollChange, setScrollChange] = useState<number>(1);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  let [aPIProp, setAPIProp] = useState<APIProp | null>(null); // Adjust type based on your API response structure
  let [gridArrP, setGridArrP] = useState<any[] | undefined>(undefined); // Adjust type as needed
  const [data, setData] = useState<SessionData | undefined>(undefined);
  const [colaps, setColaps] = useState<boolean>(false);
  const [colapsComp, setColapsComp] = useState<boolean>(false);
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([]); // Define more specific type for checked items
  const [checkedAll, setCheckedAll] = useState<boolean>(false);

  const gridrefresh = useSelector((state: RootState) => state.sessionSlice.refresh);
  console.log("checking refresh", gridrefresh);

  let [error, sendRequest] = useApiFetch();
  // Refs
  const containerRef = useRef(null);
  const activeGridRef = useRef(null);
  const InactiveGridRef = useRef(null);
  const dispatch = useDispatch();
  // Arrays
  // const option = {
  //   label: "New Part",
  //   onClick: () => {},
  // };
  const [head, setHead] = useState([
    {
      title: "Order#",
      slector: "SOURCE_NO",
      Wid: 250,
      filter: "textFilter",
      Modal: SessionRightDrawer,
    },
    {
      title: "Program",
      slector: "SOURCE_TABLE",
      Wid: 200,
    },
    {
      title: "Date",
      slector: "SESSION_START_DATE",
      Wid: 100,
      date: true,
    },
    {
      title: "Time",
      slector: "",
      Wid: 100,
    },
    {
      title: "Username",
      slector: "USERNAME",
      Wid: 100,
    },
    {
      title: "Action",
      slector: "",
      Wid: 150,
      customComp: ActionColumn,
    },
  ]);

  const filterTabs = {
    actionBtn: {
      // option: option,
    },
    filter: {
      handleFilter: () => { },
      // FilterComp: SessionFilter,
    },
    filterShow: false,
    sortShow: false,
  };

  useEffect(() => {
    if (gridrefresh) {
      setRefresh(true);
      dispatch(setRefreshing(false));
    }
  }, [gridrefresh]);
  const tabsmains = [
    {
      icon: <GoHome />,
      label: "Main Tab",
      Gridcontent: {
        gridArr: gridArrP,
        setGridArr: setGridArrP,
        handleApi: aPIProp?.SessionApiData,
        defColmn: head,
        setDefColmn: setHead,
        filterTabs: filterTabs,
        refresh: refresh,
        setRefresh: setRefresh,
      },
    },
  ];

  const payloadSession = {
    data: {
      OFFSET: "+4:00",
      ORDER: "EDISCRSES_ID DESC",
      ACTIVE_FLAG: "Y",
      RNUM_FROM: "1",
      RNUM_TO: "100",
    },
    action: "Inventory",
    method: "GetEditScreenSessionsList",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  const handleSession = (data: { Result: SessionData | undefined }) => {
    setData(data.Result);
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
    data: [],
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

  const handleCheckboxChange = (rowI: number, rowData: ForexItem | 'all') => {
    if (rowData === "all" && checkedAll === false) {
      setCheckedAll(true);
      const arr = data?.Result?.map((SData, i) => ({
        rowI: i,
        rowData: SData,
      })) ?? [];

      setCheckedItems(arr);
    } else if (rowData === "all" && checkedAll === true) {
      setCheckedAll(false);
      setCheckedItems([]);
    } else {
      if (checked(rowI, rowData as ForexItem)) {
        setCheckedItems(
          checkedItems.filter(
            (item) => item.rowI !== rowI && item.rowData !== rowData
          )
        );
      } else {
        if (rowData === "all") return;
        setCheckedItems([...checkedItems, { rowI, rowData }]);
      }
    }
  };

  const selectedRow = (index: any, data: any) => { };

  const checked = (rowI: number, rowData: ForexItem) => {
    return checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );
  };

  useEffect(() => {
    const Token =
      typeof localStorage !== "undefined"
        ? localStorage.getItem("tokenSession")
        : null;
    setAccessToken(Token);
  }, []);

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
          Griddata: data,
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
        ref: activeGridRef,
        fixHight: false,
      },
    ];
    setGridArrP(gridArr);
  }, [data, colaps, colapsComp, head]);

  useEffect(() => {
    let apiData = {
      SessionApiData: [
        {
          api: Administration.GetEditScreenSessionsList,
          payload: payloadSession,
          func: handleSession,
          token: accessToken,
          title: "Active",
        },
      ],
    };

    setAPIProp(apiData as any);
  }, [accessToken]);

  useEffect(() => {
    // if ((data.length)  > 0) {
    //   const container = containerRef?.current;
    //   const handleOverflowChange = () => {
    //     setScrollChange((pre) => pre + 1);
    //   };
    //   const resizeObserver = new ResizeObserver(handleOverflowChange);
    //   if (container) {
    //     resizeObserver?.observe(container);

    //   }

    //   return () => {
    //     resizeObserver?.disconnect();
    //   };
    // }
  }, [data]);

  return (
    <div className="w-full h-fit flex flex-col overflow-auto pb-5">
      {loading && <Loading />}
      <div ref={containerRef}>
        <MainTabsGrid
          tabs={tabsmains as any}
          onRefresh={onRefresh}
          exportProps={exportProps}
          refArray={[activeGridRef, InactiveGridRef]}
          scroll={scrollChange}
        />
      </div>
    </div>
  );
};

export default SessionBody;
