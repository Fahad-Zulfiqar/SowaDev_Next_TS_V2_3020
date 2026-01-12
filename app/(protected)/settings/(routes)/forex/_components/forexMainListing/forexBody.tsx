"use client";
import { useState, useRef, useEffect, JSX } from "react";
import { useDispatch, useSelector } from "react-redux";
import Loading from "../../../../../../../components/misc/loader/loading";
import MainGrid from "../../../../../../../components/misc/bindComponent/MainGrid";
import {
  setRefreshing, closeEditModal, setNewModal
} from "../../_redux/forexSlice"
import { GoHome } from "react-icons/go";
import ActivityLog from "../../../../../../../components/misc/globalComponents/activitylog/ActivityLog";
import { IoIosAdd } from "react-icons/io";
import React from 'react'
import MainTabsGrid from "../../../../../../../components/misc/bindComponent/MainTabsGrid";
import NewCustomModal from "../../../../../../../components/misc/pureComponents/custommodal/NewCustomModal";
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import ForexStatus from "./customComponents/forexStatus";
import Forexdrawer from "./customComponents/Forexdrawer";
import ForexinlineEditing from "./customComponents/ForexinlineEditing";
import { RootState } from "../../../../../../../redux/store";
import { ApiProps, CheckedItem, ForexApiResponse, ForexItem, ForexRowData } from "../../types/ForexTypes";
export default function ForexBody(): JSX.Element {
  //states
  const [scrollChange, setScrollChange] = useState<number>(1);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [aPIProp, setAPIProp] = useState<ApiProps>({ PromotionApiData: [] });
  const [gridArrP, setGridArrP] = useState<Array<any>>([]);
  const [data, setData] = useState<ForexItem[]>([]);
  const [inactiveData, setInactiveData] = useState<Array<ForexRowData> | undefined>([]);
  const [activeData, setActiveData] = useState<Array<ForexRowData> | undefined>([]);
  const [colaps, setColaps] = useState<boolean>(false);
  const [colapsComp, setColapsComp] = useState<boolean>(false);
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([]);
  const [checkedAll, setCheckedAll] = useState<boolean>(false);
  //useSelectors
  const accessToken = useSelector((state: RootState) => state.user.tokenSession);

  //   const refreshing = useSelector((state) => state.prodCategorySlice.refreshing);
  const editFormModal = useSelector((state: RootState) => state.ForexSlice.editFormModal);
  const newFormModal = useSelector((state: RootState) => state.ForexSlice.newFormModal);
  const formIndex = useSelector((state: RootState) => state.ForexSlice.formIndex);
  const refreshing = useSelector((state: RootState) => state.ForexSlice.refreshing);

  //   Refs
  const containerRef = useRef(null);
  const activeGridRef = useRef(null);
  const InactiveGridRef = useRef(null);
  const dispatch = useDispatch();
  //Arrays

  const [head, setHead] = useState([
    {
      title: "Channel",
      slector: "DEFAULT_CHANNEL",
      Wid: 300,
      filter: "textFilter",
      child: true,
      //  customComp: ,
      Modal: Forexdrawer,
      //   Drawer: HtCodeFormModal,
    },
    {
      title: "Currency",
      slector: "CURRENCY",
      Wid: 270,
      Status: "",
      filter: "checkFilter",
      checkFilterOptions: ["NEW"],
      customComp: ForexinlineEditing,
    },
    {
      title: "Short Form",
      slector: "CHANNEL_CURR_SHORT_NAME",
      Wid: 150,
      customComp: ForexinlineEditing,
    },
    {
      title: "Conversion",
      slector: "CONVERSION_VALUE",
      customComp: ForexinlineEditing,
      Wid: 150,
    },
    {
      title: "Effective Date",
      slector: "EFFECTIVE_DATE",
      customComp: ForexinlineEditing,
      Wid: 150,
    },

    {
      title: "Status",
      slector: "",
      Wid: 150,
      Status: ForexStatus,
    },
  ]);
  const option = [{}];
  const NewModalTabs = [
    {
      icon: <GoHome />,
      label: "Details",
      //   content: <HtCodeForm />,
    },
  ];
  const EditModalTabs = [
    {
      icon: <GoHome />,
      label: "Details",
      //   content: <HtCodeForm />,
    },
    {
      label: "Activity Log",
      content: <ActivityLog payloadid={formIndex?.HT_CODE_ID ?? 0} />,
    },
  ];
  const handleCloseModal = () => {
    // setIsModalOpen(false);
    dispatch(closeEditModal({}));
  };
  const filterTabs = {
    actionBtn: {
      option: option,
      label: "New",
      icon: IoIosAdd,
      onClick: () => {
        dispatch(setNewModal(true));
      },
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
      ACTIVE_FLAG: "",
      ORDER: " CODE ASC",
      RNUM_FROM: "1",
      RNUM_TO: "100",
      SEARCH: "",
      //   SHIP_CARRIER_DET_ID: "",
      //   SHIP_CARRIER_ID: "",
      //   SHIP_CARRIER_TYP_VAL_ID: ""
    },
    action: "AdministrationWeb",
    method: "GetadmShipCarrierList",
    username: "admin",
    type: "rpc",
    tid: "144",
  };


  //functions

  const handleGetPartDetList = (data: ForexApiResponse) => {
    const dataToUse = data?.Result || data?.Results || [];

    setData(dataToUse);

    const dataInActive = dataToUse?.filter((item) => {
      return item.ACTIVE_FLAG === "N";
    })
    console.log(data, "data");

    const dataActive = dataToUse.filter((item) => {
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
  const handleCheckboxChange = (rowI: number, rowData: ForexItem | 'all') => {
    if (rowData == "all" && checkedAll == false) {
      setCheckedAll(true);
      const arr: CheckedItem[] = (data || []).map((SData, i) => ({
        rowI: i,
        rowData: SData,
      }));

      setCheckedItems(arr);
    } else if (rowData == "all" && checkedAll == true) {
      setCheckedAll(false);
      setCheckedItems([]);
    } else {
      if (checked(rowI, rowData as ForexItem)) {
        // Remove the item if it's already checked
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
  //useEffect
  useEffect(() => {
    setRefresh(true);
    // dispatch(setRefreshing(false));
  }, [refreshing]);
  useEffect(() => {
    dispatch(setRefreshing(false));
  }, [refresh]);

  // for token
  // useEffect(() => {
  //   const Token =
  //     typeof localStorage !== "undefined"
  //       ? localStorage.getItem("tokenSession")
  //       : null;
  //   setAccessToken(Token);
  // }, []);
  // for grid Array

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
          addFooterComp: false,
          addFooterSubComp: false,
          //   GriddFooterAdd: NewProdCategory,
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
  // for api
  useEffect(() => {
    let apiData = {
      PromotionApiData: [
        {
          api: Administration.GetadmForexDetailsList,

          payload: payload,
          func: handleGetPartDetList,
          token: accessToken,
          title: "Active",
        },
      ],
    };

    setAPIProp(apiData as any);
  }, [accessToken]);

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
          addButton={false}
        //   GriddFooterAdd={NewProdCategory}
        />
      </div>
      <NewCustomModal
        isOpen={formIndex?.HT_CODE_ID ? editFormModal : newFormModal}
        onClose={handleCloseModal}
        tabs={formIndex?.HT_CODE_ID ? EditModalTabs : NewModalTabs}
        heading="Forex Details"
      />
    </div>
  )
}
