"use client";
import React, { useEffect, useRef, useState } from "react";
import Loading from "../../../../../../../components/misc/loader/loading";
import MainTabsGrid from "../../../../../../../components/misc/bindComponent/MainTabsGrid";
import BranchStatus from "./customComponent/BranchStatus";
import BranchFilter from "../BranchFilter";
import BranchRightDrawer from "./BranchRightDrawer";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import { GoHome } from "react-icons/go";
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { IoIosAdd } from "react-icons/io";
import BranchForm from "../BranchForm/BranchForm";
import BranchWarehouse from "./customComponent/BranchWarehouse";
import NewCustomModal from "../../../../../../../components/misc/pureComponents/custommodal/NewCustomModal";
import ActivityLog from "../../../../../../../components/misc/globalComponents/activitylog/ActivityLog";
import { useDispatch, useSelector } from "react-redux";
import {
  closeModal,
  setNewModal,
  setOrganization,
  setWarehouse,
} from "../../_redux/branchSlice";
import BranchFormModal from "./customComponent/BranchFormModal";
import { RootState } from "../../../../../../../redux/store";
import { BranchItem, CheckedItem } from "../../types/BranchTypes";
const BranchBody = () => {
  //states
  const [scrollChange, setScrollChange] = useState<number>(1);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [aPIProp, setAPIProp] = useState<{ BranchApiDataA: any[] }>({ BranchApiDataA: [] });
  const [gridArrP, setGridArrP] = useState<any[]>();
  const [data, setData] = useState<BranchItem[]>([]);
  const [inactiveData, setInactiveData] = useState<BranchItem[]>();
  const [activeData, setActiveData] = useState<BranchItem[]>();
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [colaps, setColaps] = useState<boolean>(false);
  const [colapsComp, setColapsComp] = useState<boolean>(false);
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([]);
  const [checkedAll, setCheckedAll] = useState<boolean>(false);
  let [error, sendRequest] = useApiFetch();
  //   Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const activeGridRef = useRef<any>(null);
  const InactiveGridRef = useRef<any>(null);
  //useSelectors

  const locEditModal = useSelector((state: RootState) => state.branchSlice.locEditModal);
  const newFormModal = useSelector((state: RootState) => state.branchSlice.newFormModal);
  const locFormIndex = useSelector((state: RootState) => state.branchSlice.formIndex);
  const locID = locFormIndex?.LOC_ID;
  //Arrays
  const option = {
    label: "New ",
    icon: IoIosAdd,
    onClick: () => { },
  };
  const modalTabs = [
    {
      icon: <GoHome />,
      label: "Details",
      content: <BranchForm />,
    },
    {
      label: "Warehouse",
      content: <BranchWarehouse />,
    },
    {
      // icon: <GoHome />,
      label: "Activity",
      content: <ActivityLog payloadid={locID as any} />,
    },
  ];
  const NewmodalTabs = [
    {
      icon: <GoHome />,
      label: "Details",
      content: <BranchForm />,
    },
  ];
  const [head, setHead] = useState([
    {
      title: "Code",
      slector: "CODE",
      Wid: 350,
      filter: "textFilter",
      Modal: BranchRightDrawer,
      Drawer: BranchFormModal,
    },
    {
      title: "Branch Name",
      slector: "BRANCH_NAME",
      Wid: 150,
    },
    {
      title: "Email",
      slector: "EMAIL",
      Wid: 150,
      //   date: true,
    },
    {
      title: "Address",
      slector: "ADDRESS_1",
      Wid: 100,
      //   date: true,
    },
    {
      title: "City",
      slector: "CITY",
      Wid: 100,
    },

    { title: "Status", slector: "", Wid: 150, customComp: BranchStatus },
  ]);

  const filterTabs = {
    actionBtn: {
      option: option,
      label: "New",
      icon: IoIosAdd,
      onClick: () => {
        // setIsModalOpen(true);
        dispatch(setNewModal(true));
      },
    },

    filter: {
      handleFilter: () => { },
      // FilterComp: BranchFilter,
    },
    filterShow: false,
    sortShow: false,
  };

  const tabsmains = [
    {
      icon: <GoHome />,
      label: "Main Tab",
      Gridcontent: {
        gridArr: gridArrP,
        setGridArr: setGridArrP,
        handleApi: aPIProp.BranchApiDataA,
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
  const payloadBranchA = {
    data: {
      ACTIVE_FLAG: null,
      ORDER: "",
      OFFSET: "",
      RNUM_FROM: "1",
      RNUM_TO: "50",
      SEARCH: "",
    },
    action: "Administration",
    method: "GetBranchList",
    tid: "144",
    type: "rpc",
  };
  const dispatch = useDispatch();
  //payloads
  const payloadCorporate = {
    data: {
      SEARCH: "",
      ORDER: "",
      RNUM_FROM: "1",
      RNUM_TO: "100",
      ACTIVE_FLAG: "Y",
    },
    action: "Administration",
    method: "GetBranchList",
    username: "admin",
    password: "1234",
    type: "rpc",
    tid: "144",
  };
  const payloadWarehouse = {
    data: {
      SEARCH: "",
      RNUM_FROM: "1",
      RNUM_TO: "100",
      ACTIVE_FLAG: null,
    },
    action: "Administration",
    method: "GetWarehousesList",
    username: "admin",
    type: "rpc",
    tid: "144",
  };
  const handleCorporate = (data: { Result: any }) => {
    dispatch(setOrganization(data?.Result));
  };
  const handleWarehouse = (data: { Result: any }) => {
    dispatch(setWarehouse(data?.Result));
  };
  //   useEffects
  // for api hit
  useEffect(() => {
    sendRequest(
      Administration.GetCorporateList,
      "POST",
      payloadCorporate,
      handleCorporate,
      accessToken
    );
    sendRequest(
      Administration.GetWarehousesList,
      "POST",
      payloadWarehouse,
      handleWarehouse,
      accessToken
    );
  }, [accessToken]);
  //functions
  const handleBranchA = (data: { Result: BranchItem[] }) => {
    setData(data.Result);
    const dataInActive = data?.Result?.filter((item) => {
      return item.ACTIVE_FLAG == "N";
    });
    const dataActive = data?.Result?.filter((item) => {
      return item.ACTIVE_FLAG == "Y";
    });

    setInactiveData(dataInActive);
    setActiveData(dataActive);
  };
  const handleCloseModal = () => {
    dispatch(closeModal(false));
    setRefresh(true);
    // setIsModalOpen(false);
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
  const handleCheckboxChange = (rowI: number, rowData: BranchItem | 'all') => {
    if (rowData == "all" && checkedAll == false) {
      setCheckedAll(true);
      const arr = data?.map((SData, i) => ({
        rowI: i,
        rowData: SData
      }));
      setCheckedItems(arr || []);

      setCheckedItems(arr);
    } else if (rowData == "all" && checkedAll == true) {
      setCheckedAll(false);
      setCheckedItems([]);
    } else {
      if (checked(rowI, rowData as any)) {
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
  const selectedRow = (index: any, data: any) => {
    // console.log('check slected row Data and index' , index , data);
  };
  const checked = (rowI: number, rowData: BranchItem) => {
    return checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );
  };
  //useEffect
  // for token
  useEffect(() => {
    if (typeof window !== "undefined") {
      const Token = localStorage.getItem("tokenSession");
      setAccessToken(Token);
    }
  }, []);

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
          addFooterComp: true,
          addFooterSubComp: false,
        },
        checkBox: {
          selectedRow: selectedRow,
          checked: checked,
          handleCheckboxChange: handleCheckboxChange,
        },

        ref: activeGridRef,
        fixHight: true,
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
  }, [activeData, inactiveData, colaps, colapsComp, head]);
  // for api
  useEffect(() => {
    let apiData = {
      BranchApiDataA: [
        {
          api: Administration.GetBranchList,
          payload: payloadBranchA,
          func: handleBranchA,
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
        />
      </div>
      <NewCustomModal
        isOpen={locID ? locEditModal : newFormModal}
        onClose={handleCloseModal}
        tabs={locID ? modalTabs : NewmodalTabs}
        heading="Branch"
      />
    </div>
  );
};

export default BranchBody;
