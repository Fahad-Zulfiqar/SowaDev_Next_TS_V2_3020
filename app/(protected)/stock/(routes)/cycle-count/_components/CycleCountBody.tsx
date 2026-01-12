import React, { useEffect, useRef, useState } from "react";
import { GoHome } from "react-icons/go";
import Loading from "../../../../../../components/misc/loader/loading";
import MainTabsGrid from "../../../../../../components/misc/bindComponent/MainTabsGrid";
import useApiFetch from "../../../../../../customHook/useApiFetch";
import {
  Administration,
  ItemMaster,
  SessionManagement,
  PhysicalCount,
} from "../../../../../../components/misc/pureComponents/constants/apiConstant";
import BranchRightDrawer from "../../../../settings/(routes)/branch/_components/BranchMainListing/BranchRightDrawer";
import { IoIosAdd } from "react-icons/io";
// import NewCustomModal from "../../../../../../components/misc/pureComponents/custommodal/NewCustomModal";
import NewCustomModal from "../../../../../../components/misc/pureComponents/custommodal/NewCustomModal";
import { useDispatch,  shallowEqual ,useSelector} from "react-redux";
// import {
//   orderProductUpdate,
//   setAssignDrawer,
//   setCSvData,
//   setIsModalOpen,
//   setLoader,
//   setLocations,
//   setNewForm,
//   setNewModal,
//   setPCList,
//   setPCModal,
//   setPartList,
//   setPhysicalCountDetails,
//   setPhysicalCountForm,
//   setRefresh,
//   setSelectedWarid,
//   setSessionId,
//   setUsers,
//   setVerifyCodeModal,
//   setWareHouse,
// } from "../redux/CycleCountSlice";
import  {
  orderProductUpdate,
  setAssignDrawer,
  setCSvData,
  setIsModalOpen,
  setLoader,
  setLocations,
  setNewForm,
  setNewModal,
  setPCList,
  setPCModal,
  setPartList,
  setPhysicalCountDetails,
  setPhysicalCountForm,
  setRefresh,
  setSelectedWarid,
  setSessionId,
  setUsers,
  setVerifyCodeModal,
  setWareHouse,
} from "../redux/CycleCountSlice"
import NewPhysicalCount from "./NewCycleCount/NewCycleCount";
import PCFormOpen from "./CycleCountMainGrid/CycleCountFormOpen";
import CustomModal from "../../../../../../components/misc/pureComponents/custommodal/CustomModal";
import CycleCountForm from "./CycleCountForm/CycleCountForm";
import ActivityLog from "../../../../../../components/misc/globalComponents/activitylog/ActivityLog";
import VerifyModal from "../../../../../../components/misc/pureComponents/modal/VerifyModal";
import InputModal from "../../../../../../components/misc/pureComponents/modal/InputModal";
import PCFilter from "./FilterComp/PCFilter";
import Modal from "../../../../../../components/misc/pureComponents/modal/Modal";
import BinLocSelect from './CycleCountSubGrid/BinLocSelect';
import SecLocSelect from './CycleCountSubGrid/SecLocSelect';
import RowLocSelect from './CycleCountSubGrid/RowLocSelect';
import CycleCountQTY from './CycleCountSubGrid/CycleCountQTY';
import ItemSplit from './CycleCountSubGrid/ItemSplit';
import LotNumber from './CycleCountSubGrid/LotNumber';
import RightDrawer from "../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer";
import PCMainAction from './CycleCountMainAction';
import AssignDropDown from "./CycleCountForm/AssignDropDown";
import AssignDrawer from './AssignDrawer';
import type { ReactNode } from "react";
import { any } from "zod";
import { SetStateAction } from 'react';
import { RootState } from "../../../../../../redux/store";
// Define types for the Redux state
interface User {
  USE_ID: string;
  USERNAME: string;
}

interface PhysicalCountItem {
  PHYCOU_ID: string;
  PC_NUMBER: string;
  PC_DATE: string;
  INVENTORY: string;
  FINAL_DATE: string;
  PC_STATUS: string;
  TOTALROW: number;
  Result?: PhysicalCountItem[];
  CODE?: string;
}
interface RightDrawerProps {
  // ...
  tabs?: { label: string; content: React.JSX.Element; icon?: React.JSX.Element }[];
}
interface Location {
  SECTION: string;
  ROW_NUMBER: string;
  BIN_NUMBER: string;
  PART_NUMBER: string;
  SKU_MANUFACTURE: string;
  ONHAND_QTY: number;
  LOT_NUMBER: string;
  COUNT_QTY: number;
  ADJUSTMENT: number;
}
interface PCIndexType {
  PHYCOU_ID: string;
  // other properties...
}

interface GridContent {
  gridArr: PhysicalCountItem[];
  setGridArr: React.Dispatch<React.SetStateAction<PhysicalCountItem[]>>;
  handleApi: (data: PhysicalCountItem[]) => void;
  defColmn: GridColumn[];
  setDefColmn: React.Dispatch<React.SetStateAction<GridColumn[]>>;
  filterTabs: FilterTabs;
  refresh: boolean;
  setRefresh: (value: boolean | SetStateAction<boolean>) => void;
  toolBar: boolean;
}

interface GridColumn {
  title: string;
  slector: string;
  Wid: number;
  filter?: string;
  Modal?: React.ComponentType;
  Drawer?: React.ComponentType;
  Status?: React.ComponentType;
  customComp?: React.ComponentType;
  date?: boolean;
}

interface FilterTabs {
  actionBtn: {
    option: ActionOption[];
    label: string;
    icon: ReactNode;
    onClick: () => void;
  };
  filter: {
    handleFilter: (e: FilterEvent) => void;
    FilterComp: React.ComponentType;
  };
}

interface ActionOption {
  label: string;
  icon: ReactNode;
  onClick: () => void;
}

interface FilterEvent {
  Ln?: string;
  Df?: string;
  Dt?: string;
  Cn?: string;
  Cs?: string;
  Wi?: string;
  Wn?: string;
}

interface ApiResponse<T> {
  CODE: string;
  Result: T;
}

interface ApiPayload {
  data: {
    SEARCH?: string;
    ORDER?: string;
    LOC_ID?: string;
    OFFSET?: string;
    RNUM_FROM?: string;
    RNUM_TO?: string;
    FINZ_FLAG?: string;
    VOID_FLAG?: string;
    CYCLE_COUNT_FLAG?: string;
    PHYSICAL_COUNT_NUMBER?: string;
    PHYSICAL_COUNT_DATE_FROM?: string;
    PHYSICAL_COUNT_DATE_TO?: string;
    PART_DETAILS?: string;
    LOT_NUMBER?: string;
    LOT_EXPIRY_DATE?: string;
    PHYSICAL_COUNT_STATUS?: string;
    WAR_ID?: string;
    NON_STOCK_ITEMS_FLAG?: string;
    PHYCOU_ID?: string;
  };
  action: string;
  method: string;
  type: string;
  tid: string;
  username?: string;
}

interface Tab {
  label: string;
  icon: ReactNode;
  Gridcontent?: GridContent;
  content?: ReactNode;
}

interface ApiProps {
  BranchApiDataA: {
    api: string;
    payload: ApiPayload;
    func: (data: ApiResponse<PhysicalCountItem[]>) => void;
    token: string | null | undefined;
    title: string;
  }[];
}

interface GridData {
  colmnList: {
    colmn: GridColumn[];
    setColmn: React.Dispatch<React.SetStateAction<GridColumn[]>>;
  };
  subColumnList: {
    subComln: GridColumn[];
    setSubColmn: React.Dispatch<React.SetStateAction<GridColumn[]>>;
  };
  title: {
    GridTitle: string;
    GridColor: string;
  };
  data: {
    Griddata: PhysicalCountItem[];
    subGridData: PhysicalCountItem[];
  };
  colapsList: {
    GridColaps: boolean;
    colaps: boolean;
    setColaps: React.Dispatch<React.SetStateAction<boolean>>;
    colapsfunc: () => void;
  };
  footerComp: {
    addFooterComp: boolean;
    addFooterSubComp: boolean;
  };
  checkBox: {
    selectedRow: (index: number, data: PhysicalCountItem) => void;
    checked: (rowI: number, rowData: PhysicalCountItem) => boolean;
    handleCheckboxChange: (rowI: number, rowData: PhysicalCountItem | "all") => void;
  };
  subGridActive: {
    subActiveKey: string;
    subInActiveVal: number;
    subGridOpen: (getData: PhysicalCountItem, perform: string) => void;
    idKey: string;
  };
  MoreOpt: () => void;
  ref: React.RefObject<HTMLDivElement>;
  fixHight: boolean;
}

const CycleCountBody: React.FC = () => {
  const dispatch = useDispatch();
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [session, setSession] = useState<string>("");

  const [scrollChange, setScrollChange] = useState<number>(1);
  const [accessToken, setAccessToken] = useState<string | null | undefined>();
  const [aPIProp, setAPIProp] = useState<ApiProps>({ BranchApiDataA: [] });
  const [gridArrP, setGridArrP] = useState<GridData[]>([]);
  const [data, setData] = useState<PhysicalCountItem[]>([]);
  const [isNewModalOpen, setIsNewModalOpen] = useState<boolean>(false);
  const [inactiveData, setInactiveData] = useState<PhysicalCountItem[]>([]);
  const [checkOpenSubGrid, setCheckOpenSubGrid] = useState<string | undefined>();

  // Define refs with initial null values
  const activeGridRef = useRef<HTMLDivElement | null>(null);
  const InactiveGridRef = useRef<HTMLDivElement | null>(null);

  const [colaps, setColaps] = useState<boolean>(false);
  const [colapsComp, setColapsComp] = useState<boolean>(false);
  const [checkedItems, setCheckedItems] = useState<Array<{rowI: number, rowData: PhysicalCountItem}>>([]);
  const [checkedAll, setCheckedAll] = useState<boolean>(false);
  const [code, setCode] = useState<string>("");
  const [eMessage, setEMessage] = useState<string>("");
  const [isEMessage, setIsErrorMessage] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [error, sendRequest] = useApiFetch();
  //   Refs
  const containerRef = useRef<HTMLDivElement | null>(null);
  const verifyCodeModal = useSelector((state: RootState) => state.CycleCountSlice.verifyCodeModal, shallowEqual);
  const isModalOpen = useSelector((state: RootState) => state.CycleCountSlice.isModalOpen, shallowEqual);
  const newModal = useSelector((state: RootState) => state.CycleCountSlice.newModal,shallowEqual);
  const PCModal = useSelector((state: RootState) => state.CycleCountSlice.PCModal,shallowEqual);
  const loading = useSelector((state: RootState) => state.CycleCountSlice.mainLoader,shallowEqual);
  const refresh = useSelector((state: RootState) => state.CycleCountSlice.refresh,shallowEqual);
  const PCIndex = useSelector((state: RootState) => state.CycleCountSlice.PCIndex,shallowEqual);
  const CsvData = useSelector((state: RootState) => state.CycleCountSlice.CsvData,shallowEqual);
  const sessionId = useSelector((state: RootState) => state.CycleCountSlice.sessionId,shallowEqual);
  const subData = useSelector((state: RootState) => state.CycleCountSlice.subData,shallowEqual);
  const assignDrawer = useSelector((state: RootState) => state.CycleCountSlice.assignDrawer,shallowEqual);

  const setOnRefresh = (value: boolean) => {
    dispatch(setRefresh(value));
  };

  const ToggleNewModal = (set: boolean) => {
    dispatch(setPhysicalCountDetails([]));
    dispatch(setSelectedWarid({}));
    dispatch(setNewForm({ /* your payload object */ }));
        dispatch(setNewModal(set));
  };

  const handleVerifyNewModal = () => {
    ToggleNewModal(true);
    setIsNewModalOpen(false);
  };

  const option = [
    {
      label: "New PC",
      icon: IoIosAdd,
      onClick: () => setIsNewModalOpen(true),
    },
  ];

  const [head, setHead] = useState<any[]>([
    {
      title: "Count #",
      slector: "PC_NUMBER",
      Wid: 350,
      filter: "textFilter",
      Modal: BranchRightDrawer,
      Drawer: PCFormOpen,
    },
    {
      title: "Date",
      slector: "PC_DATE",
      Wid: 150,
      date: true,
    },
    {
      title: "Warehouse",
      slector: "INVENTORY",
      Wid: 150,
    },
    {
      title: "Finalized Date",
      slector: "FINAL_DATE",
      Wid: 100,
      date: true,
    },
    {
      title: "Status",
      slector: "PC_STATUS",
      Wid: 100,
    },
    {
      title: "Action",
      slector: "PC_STATUS",
      Wid: 250,
      Status: PCMainAction,   
      }
     ]);

     const [subHead, setSubHead] = useState<any[]>([
          { title: "Sec", slector: "SECTION", customComp: SecLocSelect, Wid: 40 },
    { title: "Row", slector: "ROW_NUMBER", customComp: RowLocSelect, Wid: 40 },
    { title: "Bin", slector: "BIN_NUMBER", customComp: BinLocSelect, Wid: 40 },
    { title: "Item", slector: "PART_NUMBER", customComp: ItemSplit, Wid: 250 },
    { title: "Product", slector: "SKU_MANUFACTURE", Wid: 20 },
    { title: "OH QTY", slector: "ONHAND_QTY", Wid: 120 },
    { title: "LOT", slector: "LOT_NUMBER", customComp: LotNumber, Wid: 120 },
    {
      title: "Count",
      slector: "COUNT_QTY",
      customComp: CycleCountQTY,
      Wid: 120,
    },
    {
      title: "Adjustment",
      slector: "ADJUSTMENT",
      Wid: 120,
    },
  ]);

  //Payloads
  const [payloadBranchA, setPayloadBranchA] = useState<ApiPayload>({
    data: {
      SEARCH: "",
      ORDER: "",
      LOC_ID: "",
      OFFSET: "+5:00",
      RNUM_FROM: "1",
      RNUM_TO: "5",
      FINZ_FLAG: "",
      VOID_FLAG: "",
      CYCLE_COUNT_FLAG: "Y",
      PHYSICAL_COUNT_NUMBER: "",
      PHYSICAL_COUNT_DATE_FROM: "",
      PHYSICAL_COUNT_DATE_TO: "",
      PART_DETAILS: "",
      LOT_NUMBER: "",
      LOT_EXPIRY_DATE: "",
      PHYSICAL_COUNT_STATUS: "",
      WAR_ID: "",
      NON_STOCK_ITEMS_FLAG: "",
    },
    action: "InventoryWeb",
    method: "GetPhysicalCountList",
    tid: "144",
    type: "rpc",
  });

  const [payloadBranch, setPayloadBranch] = useState<ApiPayload>({
    data: {
      SEARCH: "",
      ORDER: "",
      LOC_ID: "",
      OFFSET: "+5:00",
      RNUM_FROM: "1",
      RNUM_TO: "5",
      FINZ_FLAG: "",
      VOID_FLAG: "",
      CYCLE_COUNT_FLAG: "Y",
      PHYSICAL_COUNT_NUMBER: "",
      PHYSICAL_COUNT_DATE_FROM: "",
      PHYSICAL_COUNT_DATE_TO: "",
      PART_DETAILS: "",
      LOT_NUMBER: "",
      LOT_EXPIRY_DATE: "",
      PHYSICAL_COUNT_STATUS: "",
      WAR_ID: "",
      NON_STOCK_ITEMS_FLAG: "",
    },
    action: "InventoryWeb",
    method: "GetPhysicalCountList",
    tid: "144",
    type: "rpc",
  });

  //functions
  const handleBranchA = (data: ApiResponse<PhysicalCountItem[]>) => {
    const items = data.Result.filter((item) => item.PC_STATUS !== "Complete" && item.PC_STATUS !== "Void" && item.PC_STATUS !== "Assigned");
    setData(items);
    
    dispatch(setPCList(items));
    dispatch(setLoader(false));
  };
  const handleBranch = (data: ApiResponse<PhysicalCountItem[]>) => {
    const items = data.Result.filter((item) => item.PC_STATUS === "Complete" || item.PC_STATUS === "Void" || item.PC_STATUS === "Assigned");
    setInactiveData(items);
    dispatch(setLoader(false));
  };

  useEffect(() => {
    if (sendRequest) {
      sendRequest(
        PhysicalCount.GetPhysicalCountList,
        "POST",
        payloadBranchA,
        handleBranchA,
        accessToken
      );
    }
  }, [payloadBranchA]);
  
  useEffect(() => {
    if (sendRequest) {
      sendRequest(
        PhysicalCount.GetPhysicalCountList,
        "POST",
        payloadBranch,
        handleBranch,
        accessToken
      );
    }
  }, [payloadBranch]);
  const handleFilter = (e: FilterEvent) => {
    const newData = {
      ...payloadBranchA.data,
      LOT_NUMBER: e.Ln ? e.Ln : "",
      PHYSICAL_COUNT_DATE_FROM: e.Df ? e.Df : "",
      PHYSICAL_COUNT_DATE_TO: e.Dt ? e.Dt : "",
      PHYSICAL_COUNT_NUMBER: e.Cn ? e.Cn : "",
      PHYSICAL_COUNT_STATUS: e.Cs ? e.Cs : "",
      WAR_ID: e.Wi ? e.Wn : "",
    };
    const newPayload = { ...payloadBranchA, data: newData };
    setPayloadBranchA(newPayload);

    const newData2 = {
      ...payloadBranch.data,
      LOT_NUMBER: e.Ln ? e.Ln : "",
      PHYSICAL_COUNT_DATE_FROM: e.Df ? e.Df : "",
      PHYSICAL_COUNT_DATE_TO: e.Dt ? e.Dt : "",
      PHYSICAL_COUNT_NUMBER: e.Cn ? e.Cn : "",
      PHYSICAL_COUNT_STATUS: e.Cs ? e.Cs : "",
      WAR_ID: e.Wi ? e.Wn : "",
    };
    const newPayload2 = { ...payloadBranch, data: newData2 };
    setPayloadBranch(newPayload2);
  };

  const filterTabs = {
    actionBtn: {
      option: option,
      label: "New PC",
      icon: IoIosAdd,
      onClick: () => setIsNewModalOpen(true),
    },

    filter: {
      handleFilter: handleFilter,
      FilterComp: PCFilter,
    },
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
        setRefresh: setOnRefresh,
        toolBar: true,
      },
    },
  ];

  const onRefreshHandle = () => {
    setOnRefresh(true);
  };
  const onRefresh = {
    onRefreshHandle: onRefreshHandle,
  };
  const exportProps = {
    fileName: "Download",
    fileExtension: "csv",
    data: CsvData,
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
  const handleCheckboxChange = (rowI: number, rowData: any) => {
        if (rowData === "all" && checkedAll === false) {
      setCheckedAll(true);
      const arr = data.map((SData, i) => ({
        rowI: i,
        rowData: SData
      }));
      setCheckedItems(arr);
    } else if (rowData === "all" && checkedAll === true) {
      setCheckedAll(false);
      setCheckedItems([]);
    } else {
      if (checked(rowI, rowData)) {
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
  const selectedRow = (index: number, data: PhysicalCountItem) => {
    // console.log('check slected row Data and index' , index , data);
  };
  const checked = (rowI: number, rowData: PhysicalCountItem) => {
    return checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );
  };

  const getAllWarehouse = (data: ApiResponse<Location[]>) => {
    if (data.CODE === "SUCCESS") {
      dispatch(setWareHouse(data.Result));
    }
  };

  const [wPayload, setWPayload] = useState<any>({
    data: {
      SEARCH: "",
    },
    action: "InventoryWeb",
    method: "GetWarehouse",
    password: "admin",
    tid: "144",
    type: "rpc",
    username: "admin",
  });
  //useEffect
  // for token
  useEffect(() => {
    if (typeof window !== "undefined") {
      const Token = localStorage.getItem("tokenSession");
      setAccessToken(Token);
    }
  }, []);


  const killSessionPayload = {
    action: "Inventory",
    data: { EDISCRSES_ID: session },
    method: "PostKillScreenSessions",
    tid: "144",
    type: "rpc",
    username: "admin",
  };

  const postSessionRes = (data: ApiResponse<string>) => {
    setSession(data.Result);
  };

  const killSessionRes = () => {
    if (data[0].CODE === "SUCCESS") {
      setSession("");
      dispatch(setSessionId(""))
    }
  };
  useEffect(() => {
    if (refresh === true) {
      sendRequest?.(
        SessionManagement.PostKillScreenSessions,
        "POST",
        killSessionPayload,
        killSessionRes,
        accessToken
      );
    }
  }, [refresh]);

  const subGridOpen = (getData: PhysicalCountItem, perform: string) => {
    if (sessionId !== "") {
      sendRequest?.(
        SessionManagement.PostKillScreenSessions,
        "POST",
        killSessionPayload,
        killSessionRes,
        accessToken
      );
    }
    
 const getOpenSession = {
      action: "Inventory",
      data: {
        SOURCE_PK: getData?.PHYCOU_ID,
        SOURCE_TABLE: "PHYSICAL_COUNT",
        LOGGED_IN_USER_ID: "2694",
      },
      method: "GetEditScreenSessions",
      tid: "144",
      type: "rpc",
      username: "admin",
    };
    const sessionPayload = {
      action: "Inventory",
      data: {
        EDISCRSES_ID: "",
        SOURCE_NO: getData?.PC_NUMBER,
        SOURCE_PK: getData?.PHYCOU_ID.toString(),
        SOURCE_TABLE: "PHYSICAL_COUNT",
        USE_ID: "2694",
      },
      method: "PostEditScreenSessions",
      tid: "144",
      type: "rpc",
      username: "admin",
    };
    if (perform === "close") {
      sendRequest?.(
        SessionManagement.PostKillScreenSessions,
        "POST",
        killSessionPayload,
        killSessionRes,
        accessToken
      );
    } else {
      const getSessionRes = (data: ApiResponse<{SOURCE_NO: string}[]>) => {
        if (data?.Result.length === 0) {
          openSubGridWithSessionCheck(getData);
          sendRequest?.(
            SessionManagement.PostEditScreenSessions,
            "POST",
            sessionPayload,
            postSessionRes,
            accessToken
          );        } else {
          setEMessage(
            `Order # ${data.Result[0].SOURCE_NO}, session in use by admin.`
          );
          setIsErrorMessage(true);
        }
      };
sendRequest?.(
  SessionManagement.GetEditScreenSessions,
  "POST",
  getOpenSession, 
  getSessionRes,
  accessToken
);
    }
  };

  const getLocations = (res: ApiResponse<Location[]>) => {
    if (res?.CODE === "SUCCESS") {
      let secOptions: string[] = [];
      let rowOptions: string[] = [];
      let binOptions: string[] = [];
  
      let locList = res?.Result?.map((item: any) => {
        let location = item.location;
                        const hasAlphabets = /[A-Za-z]{2,}/.test(location);
        if (location === "SOSROSBOS") {
          location = "OS";
        } else if (hasAlphabets) {
          location = location.replace(/[SRB]/g, "");
        }
  
        if (!secOptions.includes(item?.SECTION)) {
          secOptions.push(item?.SECTION);
        }
  
        if (!rowOptions.includes(item?.ROW)) {
          rowOptions.push(item?.ROW);
        }
  
        if (!binOptions.includes(item?.BIN)) {
          binOptions.push(item?.BIN);
        }
  
        return { ...item, value: item.LOCATION, label: location };
      });
  
  
      const customSort = (a: string, b: string) => {
        if (a === "OS") return 1; 
        if (b === "OS") return -1; 
      
        const numA = Number(a);
        const numB = Number(b);
        
        if (!isNaN(numA) && !isNaN(numB)) {
          return numA - numB;
        } else {
          return a.localeCompare(b);
        }
      };
            secOptions = secOptions.sort(customSort);
      rowOptions = rowOptions.sort(customSort);
      binOptions = binOptions.sort(customSort);
      dispatch(
        setLocations({
          sec: secOptions,
          row: rowOptions,
          bin: binOptions,
          loc: locList,
        })
      );
    }
  };
  

  function getAllTask(data: any) {
        dispatch(setPhysicalCountForm(data.Result));
    const warehouseLocationPayload = {
      action: "Administration",
      data: {
        ACTIVE_FLAG: "Y",
        SEARCH: "",
        ORDER: "LOCATION ASC",
        RNUM_FROM: "1",
        RNUM_TO: "100000",
        OFFSET: "",
        WAR_ID: data.Result[0].WAR_ID,
      },
      method: "GetWarehouseLocationList",
      tid: "144",
      type: "rpc",
      username: "admin",
    };
sendRequest?.(
  Administration.GetWareHouseLocations,
  "POST",
  warehouseLocationPayload, 
  getLocations,
  accessToken
);
  }

  function getDetail(data: ApiResponse<PhysicalCountItem[]>) {
    const getDataDet = {
      // statusId: getData.PO_CURRENT_STATUS,
      id: data.Result[0].PHYCOU_ID,
      product: data.Result,
    };
    dispatch(orderProductUpdate(getDataDet as any));
  }

  const openSubGridWithSessionCheck = (getData: PhysicalCountItem) => {
    setCheckOpenSubGrid(getData.PHYCOU_ID);
    const payload = {
      data: {
        PHYCOU_ID: `${getData.PHYCOU_ID}`,
        OFFSET: "+5.00",
      },
      action: "InventoryWeb",
      method: "GetPhysicalCount",
      type: "rpc",
      tid: "144",
      username: "admin",
    };

    const payloadDetail = {
      data: {
        PHYCOU_ID: `${getData.PHYCOU_ID}`,
        OFFSET: "+5:00",
        ORDER: "ORDER BY 1 DESC",
      },
      action: "InventoryWeb",
      method: "GetPhysicalCountDetails",
      type: "rpc",
      tid: "144",
      username: "admin",
    };

    let finde = subData.some((data: any) => data.id == getData.PHYCOU_ID);
    if (finde == false) {
      sendRequest?.(
        PhysicalCount.GetPhysicalCount,
        "POST",
        payload, 
        getAllTask,
        accessToken
      );
      
      sendRequest?.(
        PhysicalCount.GetPhysicalCountDetails,
        "POST",
        payloadDetail,
        getDetail,
        accessToken
      );
    }
       
  };
  
  
  const subColapsfunc = () => {};
  const selectedSubRow = (index: number, data: PhysicalCountItem) => {
    // // console.log('check slected row Data and index' , index , data);
  };

  useEffect(() => {
    const gridArr: GridData[] = [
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
          subGridData: subData as any,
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
          subActiveKey: "TOTALROW",
          subInActiveVal: 0,
          subGridOpen: subGridOpen,
          idKey: "PHYCOU_ID",
        },
        MoreOpt: () => {},
        ref: activeGridRef as React.RefObject<HTMLDivElement>, // Assign ref
        fixHight: true,      },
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
          GridTitle: "Completed",
          GridColor: "#F87171",
        },
        data: {
          Griddata: inactiveData,
          subGridData: subData as any,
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
          subActiveKey: "TOTALROW",
          subInActiveVal: 0,
          subGridOpen: subGridOpen,
          idKey: "PHYCOU_ID",
        },
        MoreOpt: () => {},
        ref: InactiveGridRef as React.RefObject<HTMLDivElement>, // Assign ref
        fixHight: false,      },
    ];

    setGridArrP(gridArr); 
  }, [data, inactiveData, subData, colaps, colapsComp, head]);
  const userPayload = {
    data: {
      SEARCH: "",
      RNUM_FROM: "1",
      RNUM_TO: "100",
      ORDER: "",
    },
    action: "Security",
    method: "GetUserList",
    username: "admin",
    type: "rpc",
    tid: "144",
  };

  const setUserList = (data: ApiResponse<User[]>) => {
    if (data.CODE === "SUCCESS") {
      dispatch(setUsers(data.Result));
    }
  };
  const getPartList = (data: ApiResponse<{Results: Location[]}>) => {
    dispatch(setPartList(data.Result.Results));
  };
  const partPayload = {
    data: {
      OFFSET: "+4:00",
      ORDER: "PAR_ID DESC",
      ACTIVE_FLAG: "Y",
      RNUM_FROM: "1",
      RNUM_TO: "100000",
    },
    action: "ItemMaster",
    method: "",
    username: "admin",
    password: "admin",
    type: "rpc",
    tid: "144",
  };
  const csvPayload = {
    data: {
      SEARCH: "",
      ORDER: "",
      LOC_ID: "",
      OFFSET: "",
      RNUM_FROM: "1",
      RNUM_TO: "100000",
      FINZ_FLAG: "N",
      VOID_FLAG: "N",
      CYCLE_COUNT_FLAG: "N",
    },
    action: "InventoryWeb",
    method: "GetPhysicalCountList",
    username: "admin",
    type: "rpc",
    tid: "144",
  };
  function getAllTaskCsv(data: ApiResponse<{Results: PhysicalCountItem[]}>) {
    dispatch(setCSvData(data.Result.Results));
    dispatch(setLoader(false));
  }
  // for api
  useEffect(() => {
    if (accessToken) {
      dispatch(setLoader(true));
      
      sendRequest?.(
        PhysicalCount.GetPhysicalCountList,
        "POST",
        csvPayload,
        getAllTaskCsv,
        accessToken
      );
      
      sendRequest?.(
        PhysicalCount.GetUserList,
        "POST",
        userPayload,
        setUserList,
        accessToken
      );
      
      sendRequest?.(
        PhysicalCount.GetWarehouse,
        "POST",
        wPayload,
        getAllWarehouse,
        accessToken
      );
      
      sendRequest?.(
        ItemMaster.GetPartsList,
        "POST",
        partPayload,
        getPartList,
        accessToken
      );
    }
  }, [accessToken]); 
      let apiData: ApiProps = {
      BranchApiDataA: [
        {
          api: PhysicalCount.GetPhysicalCountList,
          payload: payloadBranchA,
          func: handleBranchA,
          token: accessToken,
          title: "Active",
        },
        {
          api: PhysicalCount.GetPhysicalCountList,
          payload: payloadBranch,
          func: handleBranch,
          token: accessToken,
          title: "Inactive",
        },
      ],
    };
useEffect(()=>{
  setAPIProp(apiData);},
  [accessToken]
)
  
  useEffect(() => {
    if (data?.length > 0) {
      const container = containerRef?.current;
      const handleOverflowChange = (entries: ResizeObserverEntry[]) => {
        setScrollChange((pre) => pre + 1);
      };
      const resizeObserver = new ResizeObserver(handleOverflowChange);
      resizeObserver.observe(container!);  
            return () => {
        resizeObserver?.disconnect();
      };
    }
  }, [data]);
  const tabs = [
    {
      icon: <GoHome />,
      label: "Details",
      content: <NewPhysicalCount nonSPC={false} />,
    },
  ];
  const [Modaltabs, setModaltabs] = useState<any[]>([
    {
      icon: <GoHome />,
      label: "Main",
      content: <CycleCountForm />,
    },
    {
      label: "Activity",
      content: <ActivityLog payloadid={(PCIndex as any)?.PHYCOU_ID} />,    },
  ]);  
  const generateKillSessionPayload = () => ({
    action: "Inventory",
    data: { EDISCRSES_ID: sessionId },
    method: "PostKillScreenSessions",
    tid: "144",
    type: "rpc",
    username: "admin",
  });

  const handleApply = () => {};
  const handleCloseModal = () => {
    setOnRefresh(true);
    dispatch(setPCModal(false));
    const killSessionPayload = generateKillSessionPayload();
    sendRequest?.(
      SessionManagement.PostKillScreenSessions,
      "POST",
      killSessionPayload,
      killSessionRes,
      accessToken
    );
      };

  const verifyModalOpen = () => {
    dispatch(setVerifyCodeModal(true));
    verifyModalClose();
  };

  const verifyModalClose = () => {
    dispatch(setIsModalOpen(false));
    const killSessionPayload = generateKillSessionPayload();
    sendRequest?.(
      SessionManagement.PostKillScreenSessions,
      "POST",
      killSessionPayload,
      killSessionRes,
      accessToken
    );
        dispatch(setRefresh(true));
  };

  const verifyCodeModalClose = () => {
    dispatch(setVerifyCodeModal(false));
  };

  const overridePayload = {
    data: {
      ADMIN_PASSWORD: code,
    },
    action: "Administration",
    method: "GetAdminAccess",
    username: "admin",
  };

  const handleVerifyCodeResData = (data: ApiResponse<{ALLOW_ADMIN_OVERRIDE: string[]}>) => {
    if (data?.CODE === "SUCCESS") {
      if (data?.Result.ALLOW_ADMIN_OVERRIDE[0] === "Y") {
                dispatch(setPCModal(true));
      }
    }
  };

  const handleVerifyCode = () => {
    if (code === "12123") {
      sendRequest?.(
        Administration.GetAdminAccess,
        "POST",
        overridePayload,
        handleVerifyCodeResData,
        accessToken
      );
      verifyCodeModalClose();
      setCode("");
    } else {
      setIsError(true);
    }
  };
    const closeAssign = () => {
    dispatch(setAssignDrawer(false))
  } 
  

  const drawerTabs = [
    {
      label: "Assign",
      icon: "null",
      content: (
        <AssignDrawer/>
      ),
    },
  ];  const handleTabs = (tabIndex: number) => {
    const tab = tabsmains[tabIndex];
    console.log("Tab selected:", tab);
  };

// const collapse = () => {
//   setColaps(!colaps); 
// };
const collapse = () => {
  // Only toggle if the state is actually changing
  if (colaps !== !colaps) {
    setColaps(!colaps);
  }
};


  return (
    <div className="w-full  h-fit  flex flex-col overflow-auto pb-5">
      {loading == true && <Loading />}
      <div ref={containerRef}>
      <MainTabsGrid
tabs={tabsmains.map((tab) => ({ ...tab, Gridcontent: { ...tab.Gridcontent, toolBar: true, setRefresh: (value: boolean | ((prevState: boolean) => boolean)) => {}, handleApi: () => {} } }))}  
  onRefresh={{ onRefreshHandle: () => setOnRefresh(true) }}  exportProps={exportProps}
  refArray={[activeGridRef, InactiveGridRef]}
  scroll={scrollChange}
  handleTabs={handleTabs}
  collapse={true}
  />

     </div>
      <NewCustomModal
  isOpen={newModal}
  onClose={() => ToggleNewModal(false)}
  tabs={tabs}
  heading="Cycle Count"
  CustomComponent={null} 
  tooltipContent=""  
  btnText="" 
/>
<CustomModal
  tabs={Modaltabs}
  isOpen={PCModal}
  onClose={handleCloseModal}
  onClickApply={handleApply}
  heading="Cycle Count"
  number={""}
  date={""}
/>
<RightDrawer
  isOpen={assignDrawer}
  onClose={closeAssign}  
  heading={"Assign Drawer"}
  tabs={drawerTabs}
    children={null}         
  handleApply={closeAssign}  
  handleReport={() => {}}
/>
      {isNewModalOpen && (
        <VerifyModal
  isOpen={isNewModalOpen} // Add the isOpen prop with appropriate value
  onClose={() => setIsNewModalOpen(false)}
  cancle={"cancel"}
  verify={"Verify"}
  msg="Continuing with the inventory count while sales and transfers are in progress might result in discrepancies. Do you wish to proceed ?"
  action={handleVerifyNewModal}
/>
      )}
      {isModalOpen && (
<VerifyModal
  isOpen={isModalVisible}
  onClose={() => {
    setIsModalVisible(false);
    verifyModalClose();
  }}
  cancle={"cancel"}
  verify={"Verify"}
  msg="Continuing with the inventory count while sales and transfers are in progress might result in discrepancies. Do you wish to proceed ?"
  action={verifyModalOpen}
/>      )}
      {verifyCodeModal && (
<InputModal
  isOpen={verifyCodeModal}
  onClose={() => dispatch(setVerifyCodeModal(false))}
  code={code}
  setCode={setCode}
  isError={isError}
  action={handleVerifyCode}
/>      )}
      {isEMessage && (
        <Modal setIsErrorMessage={setIsErrorMessage} eMessage={eMessage} />
      )}
    </div>
  );
};

export default CycleCountBody;
