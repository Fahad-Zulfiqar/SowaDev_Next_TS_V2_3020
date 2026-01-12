"use client"
import React, { useEffect, useRef, useState } from "react"
import { IoIosAdd, IoIosRemoveCircleOutline } from "react-icons/io"
import { GoHome } from "react-icons/go"
import { useDispatch, useSelector } from "react-redux"
import Loading from "../../../../../../../components/misc/loader/loading"
import useApiFetch from "../../../../../../../customHook/useApiFetch"
import MainTabsGrid from "../../../../../../../components/misc/bindComponent/MainTabsGrid"
import NewCustomModal from "../../../../../../../components/misc/pureComponents/custommodal/NewCustomModal"
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant"
import WarehouseStatus from "./customComponents/WarehouseStatus"
import WarehouseFormModal from "./customComponents/WarehouseFormModal"
import WarehouseFilter from "../WarehouseFilter"
import WarehouseOwner from "../WarehouseOwner"
import WarehouseForm from "../warehouseForm/WarehouseForm"
import WarehouseLocation from "./customComponents/WarehouseLocation"
import WarehouseRightDrawer from "./WarehouseRightDrawer"
import { closeModal, setBranch, setNewModal, setPriority, setWarehouseMainList } from "../../_redux/warehouseSlice"
import ActivityLog from "../../../../../../../components/misc/globalComponents/activitylog/ActivityLog"
import SalesPriority from "./customComponents/SalesPriority"
import { RootState } from "../../../../../../../redux/store"
import { ApiResponse } from "../../../../../../../types/dashboard/ApiResponse"

interface WarehouseData {
  WAR_ID: string
  WAREHOUSE_CODE: string
  DESCRIPTION: string
  SALES_PRIORITY: string
  RECEIVING_STATUS: string
  ACTIVE_FLAG: "Y" | "N"
  [key: string]: any
}

interface GridColumn {
  title: string
  slector: string
  Wid: number
  Modal?: React.ComponentType<any>
  Drawer?: React.ComponentType<any>
  customComp?: React.ComponentType<{ rowData: WarehouseData }>
  Status?: React.ComponentType<{ rowData: WarehouseData }>
  filter?: string
  checkFilterOptions?: string[]
}

interface GridData {
  Griddata: WarehouseData[]
  subGridData: any[] // You might want to define a more specific type for subGridData
}

interface GridCheckBox {
  selectedRow: (index: number, data: WarehouseData) => void
  checked: (rowI: number, rowData: WarehouseData) => boolean
  handleCheckboxChange: (rowI: number, rowData: WarehouseData | "all") => void
}

interface Column {
  title: string
  slector: string
  Wid: number
  Modal?: React.ComponentType<any>
  Drawer?: React.ComponentType<any>
  customComp?: React.ComponentType<any>
  Status?: React.ComponentType<any>
  filter?: string
  checkFilterOptions?: string[]
}

interface Tab {
  icon?: React.ReactNode
  label: string
  content?: React.ReactNode
  Gridcontent?: any
}

interface CheckedItem {
  rowI: number
  rowData: WarehouseData
}

interface GridItem {
  colmnList: {
    colmn: GridColumn[]
    setColmn: React.Dispatch<React.SetStateAction<GridColumn[]>>
  }
  title: {
    GridTitle: string
    GridColor: string
  }
  data: GridData
  colapsList: {
    GridColaps: boolean
    colaps: boolean
    setColaps: React.Dispatch<React.SetStateAction<boolean>>
    colapsfunc: () => void
  }
  footerComp: {
    addFooterComp: boolean
    addFooterSubComp: boolean
  }
  checkBox: GridCheckBox
  subGridActive: {
    setHActive: React.Dispatch<React.SetStateAction<Record<string, any>>>
    hActive: Record<string, any>
  }
  ref: React.RefObject<any>
  fixHight: boolean
}

const WarehouseBody: React.FC = () => {
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [hActive, setHActive] = useState<Record<string, any>>({})
  const [compRow, setCompRow] = useState<WarehouseData[]>([])
  const [compRowA, setCompRowA] = useState<WarehouseData[]>([])
  const [aPIProp, setAPIProp] = useState<any[]>([])
  const [gridArrP, setGridArrP] = useState<any>()
  const [subData, setSubData] = useState<any[]>([])
  const [scrollChange, setScrollChange] = useState(1)
  const [loading, setLoading] = useState(false)
  const [colaps, setColaps] = useState(false)
  const [colapsComp, setColapsComp] = useState(false)
  const [checkedItems, setCheckedItems] = useState<CheckedItem[]>([])
  const [checkedAll, setCheckedAll] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [refresh, setRefresh] = useState(false)
  const [errorM, setErrorM] = useState<any>()
  const [data, setData] = useState<WarehouseData[]>([])

  let [error, sendRequest] = useApiFetch()
  //   Refs
  const containerRef = useRef<HTMLDivElement>(null)
  const activeGridRef = useRef<any>(null)
  const completedGridRef = useRef<any>(null)

  //useSelectors
  const warEditModal = useSelector((state: RootState) => state.warehouseSlice.warEditModal)
  const newFormModal = useSelector((state: RootState) => state.warehouseSlice.newFormModal)
  const warFormIndex = useSelector((state: RootState) => state.warehouseSlice.formIndex)
  const updateSalePriority = useSelector((state: RootState) => state.warehouseSlice.updateSalePriority)
  //@ts-ignore
  const warID = warFormIndex?.WAR_ID
  const onRefreshHandle = () => {
    setRefresh(true)
  }
  const handleCloseModal = () => {
    dispatch(closeModal(false))
    setRefresh(true)
    setIsModalOpen(false)
  }
  useEffect(() => {
    if (updateSalePriority) {
      setRefresh(true)
    }
  }, [updateSalePriority])
  const [head, setHead] = useState<Column[]>([
    {
      title: "ID",
      slector: "WAR_ID",
      Wid: 407,
      Modal: WarehouseRightDrawer,
      Drawer: WarehouseFormModal,
    },
    {
      title: "Owner",
      slector: "",
      Wid: 100,
      customComp: WarehouseOwner,
    },
    {
      title: "Name",
      slector: "WAREHOUSE_CODE",
      Wid: 200,
      // Status="",
      filter: "checkFilter",
      checkFilterOptions: ["NEW"],
    },
    {
      title: "Description",
      slector: "DESCRIPTION",
      Wid: 250,
      // Status: "",
      filter: "checkFilter",
      checkFilterOptions: ["NEW"],
    },
    {
      title: "Warehouse Priority",
      slector: "SALES_PRIORITY",
      Wid: 90,
      customComp: SalesPriority,
      filter: "checkFilter",
      checkFilterOptions: ["NEW"],
    },
    {
      title: "Status",
      slector: "RECEIVING_STATUS",
      Wid: 150,
      Status: WarehouseStatus,
    },
  ])
  // const [inActivedHead, setInActiveHead] = useState([
  //   {
  //     title: "ID",
  //     slector: "WAR_ID",
  //     Wid: 407,
  //     Modal: WarehouseRightDrawer,
  //     Drawer: WarehouseFormModal,
  //   },
  //   {
  //     title: "Owner",
  //     slector: "",
  //     Wid: 100,
  //     customComp: WarehouseOwner,
  //   },
  //   {
  //     title: "Name",
  //     slector: "WAREHOUSE_CODE",
  //     Wid: 200,
  //     Status: "",
  //     filter: "checkFilter",
  //     checkFilterOptions: ["NEW"],
  //   },

  //   {
  //     title: "Description",
  //     slector: "DESCRIPTION",
  //     Wid: 250,
  //     Status: "",
  //     filter: "checkFilter",
  //     checkFilterOptions: ["NEW"],
  //   },
  //   {
  //     title: "Warehouse Priority",
  //     slector: "SALES_PRIORITY",
  //     Wid: 90,
  //     // customComp: SalesPriority,
  //     filter: "checkFilter",
  //     checkFilterOptions: ["NEW"],
  //   },
  //   {
  //     title: "Status",
  //     slector: "RECEIVING_STATUS",
  //     Wid: 150,
  //     Status: WarehouseStatus,
  //   },
  // ]);
  const NewModalTabs: Tab[] = [
    {
      icon: <GoHome />,
      label: "Details",
      content: <WarehouseForm />,
    },
  ]
  const EditModalTabs: Tab[] = [
    {
      icon: <GoHome />,
      label: "Details",
      content: <WarehouseForm />,
    },
    {
      label: "Activity",
      content: <ActivityLog payloadid={warID} />,
    },
    {
      label: "Location",
      content: <WarehouseLocation />,
    },
  ]
  const onRefresh = {
    onRefreshHandle: onRefreshHandle,
  }

  const exportProps = {
    fileName: "",
    fileExtension: "xls",
    data: data,
  }
  const dispatch = useDispatch()
  //payloads
  const payloadBranch = {
    data: {
      SEARCH: "",
      ORDER: "",
      RNUM_FROM: "1",
      RNUM_TO: "100",
      OFFSET: "",
      ACTIVE_FLAG: "",
    },
    action: "Administration",
    method: "GetBranchList",
    username: "admin",
    password: "1234",
    type: "rpc",
    tid: "144",
  }
  const handleBranch = (data: ApiResponse) => {
    dispatch(setBranch(data?.Result))
  }
  //   useEffects
  // for api hit
  useEffect(() => {
    sendRequest(Administration.GetBranchList, "POST", payloadBranch, handleBranch, accessToken)
  }, [accessToken])
  useEffect(() => {
    let apiData = [
      {
        api: Administration.GetWarehousesList,
        payload: PayloadPartList,
        func: handlePartList,
        token: accessToken,
        title: "Active",
      },
    ]
    setAPIProp(apiData)
  }, [accessToken])

  useEffect(() => {
    if (compRowA.length > 0) {
      const container = containerRef?.current
      if (!container) return
      const handleOverflowChange = () => {
        setScrollChange((pre) => pre + 1)
      }
      const resizeObserver = new ResizeObserver(handleOverflowChange)
      resizeObserver?.observe(container)

      return () => {
        resizeObserver?.disconnect()
      }
    }
  }, [compRowA, compRow])
  const colapsfunc = () => {
    if (colaps && !colapsComp) {
      setColaps(false)
      // setColapsComp(true);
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
  const selectedRow = (index: number, data: any) => {}

  const handleCheckboxChange = (rowI: number, rowData: WarehouseData, data: any) => {
    if (data == "all" && checkedAll == false) {
      setCheckedAll(true)

      const arr = compRowA?.map((SData, i) => {
        let obj = {}
        obj = { rowI: i, rowData: SData }
        return obj
      })
      //@ts-ignore
      setCheckedItems(arr)
    } else if (data == "all" && checkedAll == true) {
      setCheckedAll(false)
      setCheckedItems([])
      // dispatch(setIsCheckedFItem([]))
    } else {
      if (checked(rowI, data)) {
        // Remove the item if it's already checked
        setCheckedItems(checkedItems.filter((item) => item.rowI !== rowI))
        // dispatch(removeSameIndex(rowI));
      } else {
        setCheckedItems([...checkedItems, { rowI, rowData: data }])
        // dispatch(setIsCheckedFItem(rowI));
      }
    }
    // if (rowData == "all" && checkedAll == false) {
    //   setCheckedAll(true);
    //   const arr = data?.Result.map((SData, i) => {
    //     let obj = {};
    //     obj = { rowI: i, rowData: SData };

    //     return obj;
    //   });

    //   setCheckedItems(arr);
    // } else if (rowData == "all" && checkedAll == true) {
    //   setCheckedAll(false);
    //   setCheckedItems([]);
    // } else {
    //   if (checked(rowI, rowData)) {
    //     // Remove the item if it's already checked
    //     setCheckedItems(
    //       checkedItems.filter(
    //         (item) => item.rowI !== rowI && item.rowData !== rowData
    //       )
    //     );
    //   } else {
    //     // Add the item if it's not checked
    //     setCheckedItems([...checkedItems, { rowI, rowData }]);
    //   }
    // }
  }
  const checked = (rowI: number, rowData: WarehouseData) => {
    return checkedItems.some((item) => item.rowI === rowI)
    // return checkedItems.some((item) => item === rowData);
  }
  useEffect(() => {
    const Token = typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null
    setAccessToken(Token)
  }, [])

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
          Griddata: compRowA,

          subGridData: subData,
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
        subGridActive: {
          setHActive: setHActive,
          hActive: hActive,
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
          GridTitle: "InActive",
          GridColor: "#FF0000",
        },
        data: {
          Griddata: compRow,

          subGridData: subData,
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
        subGridActive: {
          setHActive: setHActive,
          hActive: hActive,
        },

        ref: completedGridRef,
        fixHight: false,
      },
    ]
    setGridArrP(gridArr)
  }, [compRow, compRowA, colaps, subData, head, hActive])
  const handleFilter = () => {}
  // Payloads
  const PayloadPartList = {
    data: {
      SEARCH: "",
      RNUM_FROM: "1",
      RNUM_TO: "1000",
      ACTIVE_FLAG: null,
      OFFSET: "",
      ORDER: "",
    },
    action: "Administration",
    method: "GetWarehousesList",
    username: "admin",
    type: "rpc",
    tid: "144",
  }
  const option: any[] = [
    // {
    //   label: "New",
    //   icon: IoIosAdd,
    //   onClick: () => {},
    // },
  ]
  const filterTabs = {
    actionBtn: {
      option: option,
      label: "New",
      icon: IoIosAdd,
      onClick: () => {
        // setIsModalOpen(true);
        dispatch(setNewModal(true))
      },
    },
    filter: {
      handleFilter: handleFilter,
      FilterComp: WarehouseFilter,
    },
  }
  function handlePartList(data: ApiResponse) {
    setData(data.Result)
    if (data) {
      const dataActive = data?.Result?.filter((item: WarehouseData) => {
        return item.ACTIVE_FLAG == "Y"
      })
      const dataInActive = data?.Result?.filter((item: WarehouseData) => {
        return item.ACTIVE_FLAG == "N"
      })
      setCompRowA(dataActive)
      setCompRow(dataInActive)
      dispatch(setWarehouseMainList(dataActive))
      // dispatch(setPriority(dataActive));
    }
    setLoading(false)
    setErrorM(error)
  }

  const tabsmains = [
    {
      icon: <GoHome />,
      label: "Details",
      Gridcontent: {
        gridArr: gridArrP,
        setGridArr: setGridArrP,
        handleApi: aPIProp,
        defColmn: head,
        setDefColmn: setHead,
        filterTabs: filterTabs,
        refresh: refresh,
        setRefresh: setRefresh,
        // toolBar : false
      },
    },
  ]

  //   Grid Head

  return (
    <div className="flex h-fit w-full flex-col overflow-auto pb-5">
      {loading == true && <Loading />}
      <div ref={containerRef}>
        <MainTabsGrid
        //@ts-ignore
          tabs={tabsmains}
          onRefresh={onRefresh}
          exportProps={exportProps}
          refArray={[activeGridRef, completedGridRef]}
          scroll={scrollChange}
        />
      </div>

      <NewCustomModal
        isOpen={warID ? warEditModal : newFormModal}
        onClose={handleCloseModal}
        tabs={warID ? EditModalTabs : NewModalTabs}
        heading="Warehouse"
      />
    </div>
  )
}
export default WarehouseBody
