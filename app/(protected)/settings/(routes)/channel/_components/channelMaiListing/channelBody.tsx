"use client"
import { useState, useRef, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { setRefreshing, setNewModal, closeEditModal } from "../../_redux/channelSlice"
import Channeldrawer from "./Channeldrawer"
import channelStatus from "./channelStatus"
import { GoHome } from "react-icons/go"
import MainTabsGrid from "../../../../../../../components/misc/bindComponent/MainTabsGrid"
import MainGrid from "../../../../../../../components/misc/bindComponent/MainGrid"
import { IoIosAdd } from "react-icons/io"
import ActivityLog from "../../../../../../../components/misc/globalComponents/activitylog/ActivityLog"
import NewCustomModal from "../../../../../../../components/misc/pureComponents/custommodal/NewCustomModal"
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant"
import React from "react"
import { RootState } from "../../../../../../../redux/store"
import { ApiResponse } from "../../../../../../../types/dashboard/ApiResponse"
import Loading from "../../../../../../loading"

interface ChannelData {
  NAME: string
  CURRENCY: string
  CURRENCY_SHORT_NAME: string
  UOW: string
  UOD_NAME: string
  UOV: string
  ACTIVE_FLAG: "Y" | "N"
  [key: string]: any
}

interface ColumnDef {
  title: string
  slector: string
  Wid: number
  filter?: string
  child?: boolean
  Modal?: React.ComponentType<any>
  Status?: React.ComponentType<any>
  checkFilterOptions?: string[]
  customComp?: React.ComponentType<any>
}

interface GridConfig {
  colmnList: {
    colmn: ColumnDef[]
    setColmn: React.Dispatch<React.SetStateAction<ColumnDef[]>>
  }
  title: {
    GridTitle: string
    GridColor: string
  }
  data: {
    Griddata: ChannelData[] | undefined
  }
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
  checkBox: {
    selectedRow: (index: number, data: any) => void
    checked: (rowI: number, rowData: any) => boolean
    handleCheckboxChange: (rowI: number, rowData: any | "all") => void
  }
  ref: React.RefObject<any>
  fixHight: boolean
}

interface TabItem {
  icon?: React.ReactNode
  label: string
  content?: React.ReactNode
  HT_CODE_ID?: string
  Gridcontent?: {
    gridArr: GridConfig[] | undefined
    setGridArr: React.Dispatch<React.SetStateAction<GridConfig[] | undefined>>
    handleApi: any
    defColmn: ColumnDef[]
    setDefColmn: React.Dispatch<React.SetStateAction<ColumnDef[]>>
    filterTabs: any
    refresh: boolean
    setRefresh: React.Dispatch<React.SetStateAction<boolean>>
  }
}

interface RowData {
  NAME: string
  CURRENCY: string
  CURRENCY_SHORT_NAME: string
  UOW: string
  UOD_NAME: string
  UOV: string
  ACTIVE_FLAG: "Y" | "N"
  HT_CODE_ID?: string
  [key: string]: any
}

interface CheckedItem {
  rowI: number
  rowData: RowData
}

interface Payload {
  data: {
    RNUM_FROM: string
    RNUM_TO: string
    SEARCH: string
    ACTIVE_FLAG: string
    ORDER: string
  }
  action: string
  method: string
  username: string
  type: string
  tid: string
}

interface ApiData {
  PromotionApiData: {
    api: any
    payload: Payload
    func: (data: ApiResponse) => void
    token: string | null
    title: string
  }[]
}

interface OnRefresh {
  onRefreshHandle: () => void
}

interface ExportProps {
  fileName: string
  fileExtension: string
  data: ChannelData[]
}

export default function ChannelBody() {
  //states
  const [scrollChange, setScrollChange] = useState<number>(1)
  const [refresh, setRefresh] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)
  const [aPIProp, setAPIProp] = useState<any>([])
  const [gridArrP, setGridArrP] = useState<GridConfig[]>()
  const [data, setData] = useState<ChannelData[]>([])
  const [inactiveData, setInactiveData] = useState<ChannelData[]>()
  const [activeData, setActiveData] = useState<ChannelData[]>()
  const [colaps, setColaps] = useState<boolean>(false)
  const [colapsComp, setColapsComp] = useState<boolean>(false)
  const [checkedItems, setCheckedItems] = useState<{ rowI: number; rowData: RowData }[]>([])
  const [checkedAll, setCheckedAll] = useState<boolean>(false)

  //useSelectors
  const accessToken = useSelector((state: RootState) => state.user.tokenSession)

  //   const refreshing = useSelector((state) => state.prodCategorySlice.refreshing);
  const editFormModal = useSelector((state: RootState) => state.channelSlice.editFormModal)
  const newFormModal = useSelector((state: RootState) => state.channelSlice.newFormModal)
  const formIndex = useSelector((state: RootState) => state.channelSlice.formIndex)
  const refreshing = useSelector((state: RootState) => state.channelSlice.refreshing)
  //   Refs
  const containerRef = useRef<HTMLDivElement>(null)
  const activeGridRef = useRef(null)
  const InactiveGridRef = useRef(null)
  const dispatch = useDispatch()

  const [head, setHead] = useState<ColumnDef[]>([
    {
      title: "Channel Name",
      slector: "NAME",
      Wid: 300,
      filter: "textFilter",
      child: true,
      //  customComp: ,
      Modal: Channeldrawer,
      //   Drawer: HtCodeFormModal,
    },
    {
      title: "Currency",
      slector: "CURRENCY",
      Wid: 270,
      // Status: "",
      filter: "checkFilter",
      checkFilterOptions: ["NEW"],
      //   customComp: HTowner,
    },
    {
      title: "Currency Short Name",
      slector: "CURRENCY_SHORT_NAME",
      //   customComp: HTinlineEditing
      Wid: 150,
    },
    {
      title: "Weight",
      slector: "UOW",
      //   customComp: HTinlineEditing,
      Wid: 150,
    },
    {
      title: "Distance",
      slector: "UOD_NAME",
      //   customComp: HTinlineEditing,
      Wid: 150,
    },
    {
      title: "Volume",
      slector: "UOV",
      // customComp: HTinlineEditing,
      Wid: 150,
    },

    {
      title: "Status",
      slector: "",
      Wid: 150,
      Status: channelStatus,
    },
  ])

  const option = [{}]
  const NewModalTabs: TabItem[] = [
    {
      icon: <GoHome />,
      label: "Details",
      //   content: <HtCodeForm />,
    },
  ]
  const EditModalTabs: TabItem[] = [
    {
      icon: <GoHome />,
      label: "Details",
      //   content: <HtCodeForm />,
    },
    {
      label: "Activity Log",
      //@ts-ignore
      content: <ActivityLog payloadid={formIndex?.HT_CODE_ID} />,
    },
  ]

  const handleCloseModal = () => {
    // setIsModalOpen(false);
    dispatch(closeEditModal(true))
  }
  const filterTabs = {
    actionBtn: {
      option: option,
      label: "New",
      icon: IoIosAdd,
      onClick: () => {
        dispatch(setNewModal(false))
      },
    },

    filter: {
      handleFilter: () => {},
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
  }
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
  ]
  //Payloads
  const payload = {
    data: {
      RNUM_FROM: "1",
      RNUM_TO: "100",
      SEARCH: "",
      ACTIVE_FLAG: "",
      ORDER: "CODE DESC",
    },
    action: "Administration",
    method: "GetChannelList",
    username: "admin",
    type: "rpc",
    tid: "144",
  }
  //functions

  // const handleGetPartDetList = (data: ApiResponse) => {
  //   setData(data.Result || data.Results)
  //   const dataToUse = data?.Result || data?.Results

  //   const dataInActive = dataToUse?.filter((item) => {
  //     return item.ACTIVE_FLAG === "N"
  //   })

  //   const dataActive = dataToUse.filter((item) => {
  //     return item.ACTIVE_FLAG == "Y"
  //   })

  //   setActiveData(dataActive)
  //   setInactiveData(dataInActive)
  // }

  const handleGetPartDetList = (data: ApiResponse) => {
    setData(data.Result)
    const dataToUse = data.Result
    const dataInActive = dataToUse?.filter((item: any) => item.ACTIVE_FLAG === "N")
    const dataActive = dataToUse.filter((item: any) => item.ACTIVE_FLAG === "Y")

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
    data: data,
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
  //     setCheckedAll(true)
  //     const arr = data?.Result.map((SData, i) => {
  //       let obj = {}
  //       obj = { rowI: i, rowData: SData }

  //       return obj
  //     })

  //     setCheckedItems(arr)
  //   } else if (rowData == "all" && checkedAll == true) {
  //     setCheckedAll(false)
  //     setCheckedItems([])
  //   } else {
  //     if (checked(rowI, rowData)) {
  //       // Remove the item if it's already checked
  //       setCheckedItems(checkedItems.filter((item) => item.rowI !== rowI && item.rowData !== rowData))
  //     } else {
  //       // Add the item if it's not checked
  //       setCheckedItems([...checkedItems, { rowI, rowData }])
  //     }
  //   }
  // }

  const handleCheckboxChange = (rowI: number, rowData: any | "all") => {
    if (rowData === "all" && checkedAll === false) {
      setCheckedAll(true)
      const arr = data.map((SData, i) => ({ rowI: i, rowData: SData }))
      setCheckedItems(arr)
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

  const selectedRow = (index: number, data: any) => {}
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

  // for token
  // useEffect(() => {
  //   const Token =
  //     typeof localStorage !== "undefined"
  //       ? localStorage.getItem("tokenSession")
  //       : null;
  //   setAccessToken(Token);
  // }, []);
  // for grid Array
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
    ]
    setGridArrP(gridArr)
  }, [inactiveData, activeData, colaps, colapsComp, head])

  // for api
  useEffect(() => {
    let apiData = {
      PromotionApiData: [
        {
          api: Administration.GetChannelList,
          payload: payload,
          func: handleGetPartDetList,
          token: accessToken,
          title: "Active",
        },
      ],
    }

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
      resizeObserver?.observe(container!)
      // resizeObserver?.observe(container as HTMLDivElement)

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
        //@ts-ignore
          tabs={tabsmains}
          onRefresh={onRefresh}
          exportProps={exportProps}
          refArray={[activeGridRef, InactiveGridRef]}
          scroll={scrollChange}
          // addButton={false}

          //   GriddFooterAdd={NewProdCategory}
        />
      </div>
      <NewCustomModal
        //@ts-ignore
        isOpen={formIndex?.HT_CODE_ID ? editFormModal : newFormModal}
        onClose={handleCloseModal}
        //@ts-ignore
        tabs={formIndex?.HT_CODE_ID ? EditModalTabs : NewModalTabs}
        heading="Channel Form"
      />
    </div>
  )
}
