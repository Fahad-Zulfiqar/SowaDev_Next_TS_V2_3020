"use client"
import React, { useEffect, useRef } from "react"
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import Loading from "../../../../../../components/misc/loader/loading"
import MainTabsGrid from "../../../../../../components/misc/bindComponent/MainTabsGrid"
import ChartStatus from "./customComponents/ChartStatus"
import ChartForm from "./customComponents/chartForm/ChartForm"
import ChartBudget from "./customComponents/chartBudgetForm/ChartBudgetForm"
// import ChartBudget from "./customComponents/chartBudgetForm";
// import { GrHomeRounded } from "react-icons/gr";
// import RightDrawer from "../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer";
// import ChartActivity from "../_components/customComponents/ChartActivity";
import ChartrightDrawer from "./customComponents/ChartRightDrawer"
// import TaxARighdd from "../_components/"
// import useApiFetch from "../../../../../../customHook/useApiFetch";
import { ItemMaster } from "../../../../../../components/misc/pureComponents/constants/apiConstant"
import ChartFormModal from "./customComponents/ChartFormModal"

// import HTdrawer from "../htCodeMainListing/HTdrawer";
// import HTowner from "../htCodeMainListing/customComponents/HTowner";
import { GoHome } from "react-icons/go"
// import HtCodeForm from "../htCodeForm/HtCodeForm";
import ActivityLog from "../../../../../../components/misc/globalComponents/activitylog/ActivityLog"
import { IoIosAdd } from "react-icons/io"
import NewCustomModal from "../../../../../../components/misc/pureComponents/custommodal/NewCustomModal"
// import EditChartForm from "../_components/customComponents/EditedFormModal";
// import HtCodeStatus from "./customComponents/HtCodeStatus";
import { closeEditModal, setGlGroup, setNewModal, setRefreshing } from "../_redux/chartSlice"
import { RootState } from "../../../../../../redux/store"
import CurrentBudget from "./mainGridCusComponents/CurrentBudget"
import ActualBudget from "./mainGridCusComponents/ActualBudget"
import useApiFetch from "../../../../../../customHook/useApiFetch"
// import HTinlineEditing from "../../_components/htCodeMainListing/HTinlineEditing";
// import HtCodeFormModal from "./customComponents/HtCodeFormModal";

interface FormIndexType {
  GLACC_ID?: number
  CODE?: string
  ACCOUNT_NAME?: string
  // Add any other properties you use from formIndex
}

interface GridDataItem {
  ACTIVE_FLAG: "Y" | "N"
  ACCOUNT_NUMBER?: string
  CODE?: string
  ACCOUNT_NAME?: string
  PROPOSED_BUDGET?: number
  CURRENT_BUDGET?: number
  CATEGORY_GROUP?: string
  GLACC_ID?: string
  // Add other properties as needed
}

interface ColumnDefinition {
  title: string
  slector: string
  Wid: number
  filter?: string
  child?: boolean
  Modal?: React.ComponentType<any>
  Drawer?: React.ComponentType<any>
  Status?: React.ComponentType<any>
  customComp?:React.ComponentType<any>
  // Add other properties as needed
}

interface TabItem {
  icon?: React.ReactNode
  label: string
  content?: React.ReactNode
  Gridcontent?: any // Replace with proper type
}

interface FilterTabs {
  actionBtn: {
    option: any[]
    label: string
    icon: any
    onClick: () => void
  }
  filter?: {
    handleFilter: () => void
  }
  sortShow: boolean
  filterShow: boolean
}

interface ApiResponse {
  Result: {
    Results: GridDataItem[]
  }
}

interface ApiProps {
  PromotionApiData?: {
    api: string
    payload: any
    func: (data: ApiResponse) => void
    token: string | null
    title: string
  }[]
}

const Chartbody = () => {
  let [error, sendRequest] = useApiFetch();
  //states
  const [scrollChange, setScrollChange] = useState<number>(1)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [refresh, setRefresh] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)

  // const [hActive, setHActive] = useState({});
  // const [compRow, setCompRow] = useState([]);
  // const [compRowA, setCompRowA] = useState([]);
  // const [accessToken, setAccessToken] = useState();
  // const [errorM, setErrorM] = useState();

  // let [error, sendRequest] = useApiFetch();
  //   Refs
  // const [aPIProp, setAPIProp] = useState<any[]>([]);
  const [aPIProp, setAPIProp] = useState<ApiProps>({})
  const [gridArrP, setGridArrP] = useState<any>()
  const [data, setData] = useState<GridDataItem[]>([])
  const [inactiveData, setInactiveData] = useState<GridDataItem[]>()
  const [activeData, setActiveData] = useState<GridDataItem[]>()
  const [colaps, setColaps] = useState<boolean>(false)
  const [colapsComp, setColapsComp] = useState<boolean>(false)
  const [checkedItems, setCheckedItems] = useState<{ rowI: number; rowData: any }[]>([])
  const [checkedAll, setCheckedAll] = useState<boolean>(false)

  //useSelectors
  const accessToken = useSelector((state: RootState) => state.user.tokenSession)
  // const activityDrawer = useSelector(
  //   (state) => state.ChartSlice.activityDrawer
  // );
  // const formIndex = useSelector((state) => state.ChartSlice.formIndex);
  // const refreshing = useSelector((state) => state.ChartSlice.refreshing);
  // const Token = useSelector((state) => state.user.tokenSession);
  // //   const refreshing = useSelector((state) => state.prodCategorySlice.refreshing);
  // const editFormModal = useSelector((state) => state.ChartSlice.editFormModal);

  //f
  //useSelectors
  // const chartFormIndex = useSelector((state) => state.ChartSlice.formIndex);
  // const chartEditModal = useSelector(
  //   (state) => state.ChartSlice.chartEditModal
  // );
  const editFormModal = useSelector((state: RootState) => state.ChartSlice.editFormModal)
  const newFormModal = useSelector((state: RootState) => state.ChartSlice.newFormModal)
  // const formIndex = useSelector((state:RootState) => state.ChartSlice.formIndex);
  const formIndex = useSelector((state: RootState) => state.ChartSlice.formIndex) as FormIndexType | null
  const refreshing = useSelector((state: RootState) => state.ChartSlice.refreshing)

    //Payloads
  const [payload, setPayload] = useState({
    data: {
      RNUM_FROM: 1,
      RNUM_TO: 100,
      SEARCH: "",
      ACTIVE_FLAG: "",
      ORDER: "",
      OFFSET: "",
    },
    action: "Administration",
    method: "GetShipCarrierList",
    username: "sales",
    type: "rpc",
    tid: "144",
  })

  // const apiUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}InventoryWeb/GetGlAccountGroup`;
  
  // const requestData = {
  //   data: {
  //     SEARCH: "",
  //     ORDER: "",
  //     ACTIVE_FLAG: "Y",
  //     RNUM_FROM: "1",
  //     RNUM_TO: "100"
  //   },
  //   action: "InventoryWeb",
  //   method: "GetGlAccountGroup",
  //   username: "admin",
  //   type: "rpc",
  //   tid: "144"
  // };

  // const getAllWarehouse = (data : any) => {
  //   if(data?.CODE == 'SUCCESS'){
  //     dispatch(setGlGroup(data))
  //   }
   
  // }

  // useEffect(() => {
  //     sendRequest(apiUrl, "POST", requestData, getAllWarehouse, accessToken);
  //   }, []);
  
  const containerRef = useRef<HTMLDivElement>(null)
  const activeGridRef = useRef(null)
  const InactiveGridRef = useRef(null)
  const dispatch = useDispatch()
  // const chartID = chartFormIndex?.CHART_ID;

  // //f
  // const handleCloseModal = () => {
  //   dispatch(closeModal());
  //   setRefresh(true);
  //   setIsModalOpen(false);
  // };
  // useEffect(() => {
  //   if (updateSalePriority) {
  //     setRefresh(true);
  //   }
  // }, [updateSalePriority]);

  // //Arrays
  // const Drawertabs = [
  //   {
  //     label: "Activity",
  //     icon: <GrHomeRounded className="text-customIcon text-[14px]" />,
  //     content: <ActivityLog payloadid={formIndex?.CHART_ID} />,
  //   },
  // ];

  const [head, setHead] = useState<ColumnDefinition[]>([
    {
      title: "Account Number",
      slector: "ACCOUNT_NUMBER",
      Wid: 300,
      filter: "textFilter",
      child: true,
      Modal: ChartrightDrawer,
      Drawer: ChartFormModal,

      //  customComp: ,
      //   Modal: HTdrawer,
      //   Drawer: HtCodeFormModal,
    },
    {
      title: "Code",
      slector: "CODE",
      Wid: 300,
      // filter: "textFilter",
      // child: true,
      // filter: "checkFilter",
      // checkFilterOptions: ["NEW"],
      //  customComp: ,
      //   Modal: HTdrawer,
      //   Drawer: HtCodeFormModal,
    },

    {
      title: " Name",
      slector: "ACCOUNT_NAME",
      Wid: 300,
      filter: "textFilter",
      // child: true,
      // filter: "checkFilter",
      // checkFilterOptions: ["NEW"],
      //  customComp: ,
      //   Modal: HTdrawer,
      //   Drawer: HtCodeFormModal,
    },

    // {
    //   title: "Description",
    //   slector: "DESCRIPTION",
    //   //   customComp: HTinlineEditing,
    //   Wid: 150,
    // },
    {
      title: "Proposed Budget",
      slector: "PROPOSED_BUDGET",
      //   customComp: HTinlineEditing,
      Wid: 150,
      // filter: "checkFilter",
      filter: "textFilter",
      // checkFilterOptions: ["NEW"],
    },
    {
      title: "Current Budget",
      slector: "CURRENT_BUDGET",
      customComp:CurrentBudget,
      Wid: 150,
      // filter: "checkFilter",
      // filter: "textFilter",
      // checkFilterOptions: ["NEW"],
    },
    {
      title: "Actual",
      slector: "ACTUAL_BUDGET",
      Wid: 270,
      // Status: "",
      // filter: "checkFilter",
      filter: "textFilter",
      // checkFilterOptions: ["NEW"],
        customComp: ActualBudget,
    },

    {
      title: "Status",
      slector: "",
      Wid: 150,
      Status: ChartStatus,
    },
  ])

  const option = [{}]
  const NewModalTabs = [
    {
      icon: <GoHome />,
      label: "Details",
      content: <ChartForm />,
    },
  
  ]
  const EditModalTabs = [
    {
      icon: <GoHome />,
      label: "Details",
      content: <ChartForm />,
    },
    {
      // icon: <GoHome />,
      label: "Budget",
      content: <ChartBudget />,
    },
    {
      label: "Activity Log",
      content: <ActivityLog payloadid={formIndex?.GLACC_ID || 0} />,
    },
  ]

  const handleCloseModal = () => {
    // setIsModalOpen(false);
    dispatch(closeEditModal(null))
  }

  const handleFilter = (e: { Rn: any; Stn: any; St: any; Wn: any; Df: any; Dt: any; }) => {
    const newData = {
      ...payload.data,
      REC_NUMBER: e.Rn ? e.Rn : "",
      PO_NUMBER: e.Stn ? e.Stn : "",
      REC_STATUS: e.St ? e.St : "",
      WAR_ID: e.Wn ? e.Wn : "",
      REC_DATE_FROM: e.Df ? e.Df : "",
      REC_DATE_TO: e.Dt ? e.Dt : "",
    };
    const newPayload = { ...payload, data: newData };
    setPayload(newPayload);
  };
  
  const filterTabs: FilterTabs = {
    actionBtn: {
      option: option,
      label: "New",
      icon: IoIosAdd,
      onClick: () => {
        dispatch(setNewModal(null))
      },
    },

    filter: {
      handleFilter: () => {},
      // FilterComp: PromotionFilter,
    },
    // navigatorShow :  false ,
    sortShow: true,
    // hideShow : false ,

    filterShow: true,
    //  search :{
    //   searchShow : false
    //  }
    //  filterTool : false
  }

  const tabsmains: TabItem[] = [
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
  ]



  //functions

  // const handleCloseDrawer = () => {
  //   dispatch(closeDrawer());
  // };
  const handleGetPartDetList = (data: ApiResponse) => {
    const dataToUse = data?.Result?.Results || []
    setData(dataToUse)
    const dataInActive = dataToUse?.filter((item) => {
      return item.ACTIVE_FLAG === "N"
    })

    const dataActive = dataToUse.filter((item) => {
      return item.ACTIVE_FLAG == "Y"
    })

    setActiveData(dataActive)
    setInactiveData(dataInActive)
  }

  const onRefreshHandle = () => {
    setRefresh(true)
  }
  const onRefresh = {
    onRefreshHandle: onRefreshHandle,
  }
  const exportProps = {
    fileName: "",
    fileExtension: "xls",
    data: [],
  }
  const colapsfunc = () => {
    if (colaps && !colapsComp) {
      setColaps(false)
      setColapsComp(true)
    } else {
      setColaps(!colaps)
    }
  }
  const colapsfuncComp = () => {
    if (!colaps && colapsComp) {
      setColaps(true)
      setColapsComp(false)
    } else {
      setColapsComp(!colapsComp)
    }
  }
  // const handleCheckboxChange = (rowI, rowData) => {
  //   if (rowData == "all" && checkedAll == false) {
  //     setCheckedAll(true);
  //     const arr = data?.Result?.map((SData, i) => {
  //       let obj = {};
  //       obj = { rowI: i, rowData: SData };

  //       return obj;
  //     });

  //     setCheckedItems(arr);
  //   } else if (rowData == "all" && checkedAll == true) {
  //     setCheckedAll(false);
  //     setCheckedItems([]);
  //   } else {
  //     if (checked(rowI, rowData)) {
  //       // Remove the item if it's already checked
  //       setCheckedItems(
  //         checkedItems.filter(
  //           (item) => item.rowI !== rowI && item.rowData !== rowData
  //         )
  //       );
  //     } else {
  //       // Add the item if it's not checked
  //       setCheckedItems([...checkedItems, { rowI, rowData }]);
  //     }
  //   }
  // };

  const handleCheckboxChange = (rowI: number, rowData: any): void => {
    if (rowData === "all" && checkedAll === false) {
      setCheckedAll(true)
      const arr = data?.map((SData, i) => ({ rowI: i, rowData: SData }))
      setCheckedItems(arr || [])
    } else if (rowData === "all" && checkedAll === true) {
      setCheckedAll(false)
      setCheckedItems([])
    } else {
      if (checked(rowI, rowData)) {
        setCheckedItems(checkedItems.filter((item) => item.rowI !== rowI && item.rowData !== rowData))
      } else {
        setCheckedItems([...checkedItems, { rowI, rowData }])
      }
    }
  }

  // const selectedRow = (index, data) => {};
  const checked = (rowI: number, rowData: any) => {
    return checkedItems.some((item) => item.rowI === rowI && item.rowData === rowData)
  }

  //useEffect
  useEffect(() => {
    setRefresh(true)
    // dispatch(setRefreshing(false));
  }, [refreshing])
  useEffect(() => {
    dispatch(setRefreshing(false))
  }, [refresh])

  // useEffect(() => {
  //   const Token =
  //     typeof localStorage !== "undefined"
  //       ? localStorage.getItem("tokenSession")
  //       : null;
  //   setAccessToken(Token);
  // }, []);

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
          addFooterComp: true,
          addFooterSubComp: false,
          //   GriddFooterAdd: NewProdCategory,
        },
        checkBox: {
          // selectedRow: selectedRow,
          checked: checked,
          handleCheckboxChange: handleCheckboxChange,
        },

        paginationList: {
          fixHight: "def",
          pagination: true,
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
          // selectedRow: selectedRow,
          checked: checked,
          handleCheckboxChange: handleCheckboxChange,
        },

        paginationList: {
          fixHight: "def",
          pagination: true,
        },

        ref: InactiveGridRef,
        fixHight: false,
      },
    ]
    setGridArrP(gridArr)
  }, [inactiveData, activeData, colaps, colapsComp, head])
  // for api
  useEffect(() => {
    let apiData = {
      PromotionApiData: [
        {
          api: ItemMaster.GetGlAccounts,
          payload: payload,
          func: handleGetPartDetList,
          token: accessToken,
          // token: Token,
          title: "Active",
        },
      ],
    }
    //@ts-ignore
    setAPIProp(apiData)
  }, [accessToken])

  // for multi scrollbar
  useEffect(() => {
    if (data?.length > 0) {
      const container = containerRef?.current
      const handleOverflowChange = () => {
        setScrollChange((pre) => pre + 1)
      }
      const resizeObserver = new ResizeObserver(handleOverflowChange)
      resizeObserver?.observe(container as HTMLElement)

      return () => {
        resizeObserver?.disconnect()
      }
    }
  }, [data])

  return (
    <div className="flex h-fit w-full flex-col overflow-auto pb-5">
      {loading == true && <Loading />}
      <div ref={containerRef}>
        <MainTabsGrid
          tabs={tabsmains}
          onRefresh={onRefresh}
          exportProps={exportProps}
          refArray={[activeGridRef, InactiveGridRef]}
          scroll={scrollChange}
          // addButton={false}
          // collapse={true}
          // GriddFooterAdd={TaxAdd}
        />
        {/* //   GriddFooterAdd={NewProdCategory} */}
      </div>
      <NewCustomModal
        isOpen={formIndex?.GLACC_ID ? editFormModal : newFormModal}
        onClose={handleCloseModal}
        tabs={formIndex?.GLACC_ID ? EditModalTabs : NewModalTabs}
        heading=" Chart Account Form"
      />
      {/* <RightDrawer
        isOpen={activityDrawer}
        onClose={handleCloseDrawer}
        heading={formIndex?.CODE}
        tabs={Drawertabs}
      /> */}
    </div>
  )
}

export default Chartbody
