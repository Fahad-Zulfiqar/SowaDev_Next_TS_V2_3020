"use client";
import React, { useEffect, useRef, useState } from "react";
import TaxAdd from "./grid/TaxAdd";
import Loading from "../../../../../../components/misc/loader/loading";
import MainTabsGrid from "../../../../../../components/misc/bindComponent/MainTabsGrid";
import useApiFetch from "../../../../../../customHook/useApiFetch";
import { useDispatch, useSelector } from "react-redux";
import { GoHome } from "react-icons/go";
import { RefObject } from "react";
import TaxStatus from "./grid/TaxStatus";
import { Administration } from "../../../../../../components/misc/pureComponents/constants/apiConstant";
import { IoIosAdd } from "react-icons/io";
import { closeDrawer, setRefreshing } from "../redux/taxSlice";
import TaxRightDrawer from "./grid/TaxRightDrawer";
import RightDrawer from "../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer";
import ActivityLog from "../../../../../../components/misc/globalComponents/activitylog/ActivityLog";
import TaxActivity from "./grid/TaxActivity";
import Owner from "./grid/Owner";
import InlineEditInput from "./grid/inlineEditInput";
import NewCustomModal from "../../../../../../components/misc/pureComponents/custommodal/NewCustomModal";
import { GrHomeRounded } from "react-icons/gr";
import { setNewModal, closeModal } from "../redux/taxSlice";
import TaxForm from "./taxForm/taxform";
import TaxName from "./customComponent/taxName";
import TaxName2 from "./customComponent/taxName2";
import TaxRateValue2 from "./customComponent/taxRateValueTwo";
import TaxRateValue from "./customComponent/taxRateValue";
import { RootState } from "../../../../../../redux/store";
interface GridColumn {
  title: string;
  slector: string;
  Wid: number;
  Modal?: React.ComponentType;
  Drawer?: React.ComponentType;
  Status?: React.ComponentType;
  filter?: string;
  checkFilterOptions?: string[];
  customComp?: React.ComponentType;
  selector?: string;
  wid?: number;
  hidden?: boolean;
  def?: boolean;
  edit?: boolean;
}
type FormItem = {
  CODE: string;
  // add other properties as needed
};

interface TaxState {
  formIndex: FormItem[];
  // other state fields...
}

interface ApiResponse<T> {
  Result: T;
}
interface TaxFormIndex {
  TAX_ID: string; // Add this property
  // ...
}
interface TaxState {
  searchedData: any[];
   newFormModal: boolean;
  isHitApi: boolean;
  refreshing: boolean;
  activityDrawer: boolean;
  taxEditModal: boolean;
  ChatData: never[];
  editorData: string;
  postLikes: never[];
  files: never[];
  inputData: never[];
  updateSalePriority: any; 
}
interface TaxFormData {
  TAX_ID: string; // or number, based on your data
  // ... other properties
}
// In root reducer:
interface TaxData {
  ACTIVE_FLAG: string;
  CODE: string;
  NAME: string;
  OTHER_NAME: string;
  OTHER_VALUE: string;
  PROVINCE_NAME: string;
  TAX_VALUE: string;
}
interface TaxFormIndex {
  TAX_ID: string; // Add this property
  // ...
}
interface GridData {
  colmnList: {
    colmn: GridColumn[];
    setColmn: React.Dispatch<React.SetStateAction<GridColumn[]>>;
  };
  title: {
    GridTitle: string;
    GridColor: string;
  };
  data: {
    Griddata: TaxData[] | undefined;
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
    GriddFooterAdd?: React.ComponentType;
  };
  checkBox: {
    selectedRow: (index: number, data: TaxData) => void;
    checked: (rowI: number, rowData: TaxData) => boolean;
    handleCheckboxChange: (rowI: number, rowData: TaxData | "all") => void;
  };
  ref: React.RefObject<HTMLDivElement>;
  fixHight: boolean;
}

const TaxBody: React.FC = () => {
  //states
  const [scrollChange, setScrollChange] = useState<number>(1);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [refresh, setRefresh] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [accessToken, setAccessToken] = useState<string | null | undefined>();
  const [aPIProp, setAPIProp] = useState<{ PromotionApiData: any[] } | undefined>();
  const [gridArrP, setGridArrP] = useState<GridData[] | undefined>();
  const [data, setData] = useState<TaxData[] | undefined>();
  const [inactiveData, setInactiveData] = useState<TaxData[] | undefined>();
  const [activeData, setActiveData] = useState<TaxData[] | undefined>();
  const [colapse, setColapse] = useState<boolean>(false);
  const [colapsComp, setColapsComp] = useState<boolean>(false);
  const [checkedItems, setCheckedItems] = useState<Array<{ rowI: number; rowData: TaxData }>>([]);
  const [checkedAll, setCheckedAll] = useState<boolean>(false);

  //ff
  const [errorM, setErrorM] = useState<string | undefined>();

  const [error, sendRequest] = useApiFetch();

  //useSelectors
  const refreshing = useSelector((state: RootState) => state.tax.refreshing);
  const activityDrawer = useSelector((state: RootState) => state.tax.activityDrawer);
  const formIndex = useSelector((state: RootState) => state.tax.formIndex);
  const Token = useSelector((state: RootState) => state.user.tokenSession);

  //f
  //useSelectors
  const taxFormIndex = useSelector((state: RootState) => state.tax.formIndex);
  const taxEditModal = useSelector((state: RootState) => state.tax.taxEditModal);
  const newFormModal = useSelector((state: RootState) => state.tax.newFormModal);

  const updateSalePriority = useSelector((state: RootState) => (state.tax as unknown as TaxState).updateSalePriority);
  
  const taxID = (taxFormIndex as any)?.TAX_ID;
  //f
  const handleCloseModal = () => {
    dispatch(closeModal(null));
    setRefresh(true);
    setIsModalOpen(false);
  };
  

  //   Refs
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeGridRef = useRef<HTMLDivElement | null>(null);
  const InactiveGridRef = useRef<HTMLDivElement | null>(null);
  const dispatch = useDispatch();

  //Arrays
  const Drawertabs = [
    {
      label: "Activity",
      icon: <GrHomeRounded className="text-customIcon text-[14px]" />,
      content: <ActivityLog payloadid={(formIndex as any)?.TAX_ID} />,    },
  ];

  const [head, setHead] = useState<any[]>([
    {
      title: "Province Name",
      slector: "PROVINCE_NAME",
      Wid: 407,
      Modal: TaxRightDrawer,
      Drawer: TaxActivity,
      // customComp:InlineEditInput,
    },
    {
      title: "Owner",
      slector: "CODE",
      Wid: 270,
      Status: undefined,
      filter: "checkFilter",
      checkFilterOptions: ["NEW"],
      customComp: Owner,
    },

    {
      title: " Tax Name",
      slector: "NAME",
      Wid: 150,
      Status: undefined,
      filter: "checkFilter",
      checkFilterOptions: ["NEW"],
      // customComp: TaxName,
    },
    {
      title: " Tax Rate",
      slector: "TAX_VALUE",
      Wid: 150,
      Status: undefined,
      filter: "checkFilter",
      checkFilterOptions: ["NEW"],
      // customComp: TaxRateValue,
      // Status: UowStatus
    },
    {
      title: " Tax Name Two",
      slector: "OTHER_NAME",
      Wid: 150,
      Status: undefined,
      filter: "checkFilter",
      checkFilterOptions: ["NEW"],
      // customComp:TaxName2,
      // Status: UowStatus
    },

    {
      title: "TAX Value Two",
      selector: "OTHER_VALUE",
      wid: 150,
      Status: undefined,
      filter: "checkFilter",
      checkFilterOptions: ["NEW"],
      // customComp: TaxRatevalue2,
    },

    {
      title: "Status",
      slector: "ACTIVE_FLAG",
      Wid: 150,
      Status: TaxStatus,
      hidden: false,
      def: false,
      edit: false,
    },
  ]);

  const onRefreshHandle = () => {
    setRefresh(true);
  };

  const onRefresh = {
    onRefreshHandle: onRefreshHandle,
  };

  const newFuncForm = () => {
    // dispatch(setnewInputFocus(true));
    // inputFocus()
    //Correct way to dispatch the action
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Implement search logic here
  };

  const option: any[] = [];
  const handleFilter = () => {};
  const filterTabs = {
    actionBtn: {
      option: option,
      label: "New",
      icon: IoIosAdd,
      onClick: () => {
        dispatch(setNewModal(null));
      },
    },
    filter: {
      handleFilter: handleFilter,
    },
  };

  const tabsmains = [
    {
      icon: <GoHome />,
      label: "Details",
      Gridcontent: {
        gridArr: gridArrP,
        setGridArr: setGridArrP,
        handleApi: aPIProp?.PromotionApiData,
        defColmn: head,
        setDefColmn: setHead,
        filterTabs: filterTabs,
        refresh: refresh,
        setRefresh: setRefresh,
      },
    },
  ];

  //Payloads
  const PayloadPartList = {
    action: "Administration",
    data: {
      SEARCH: "",
      ORDER: "CODE ASC",
      RNUM_FROM: 1,
      RNUM_TO: 25,
      PROSTA_ID: "",
      PROSTATAX_ID: "",
      ACTIVE_FLAG: "",
    },
    method: "GetAdmProvinceStateTaxesList",
    tid: "144",
    type: "rpc",
    username: "SALES",
  };

  const NewModalTabs = [
    {
      icon: <GoHome />,
      label: "Details",
      content: "null",  
    },
  ];  const EditModalTabs = [
    {
      icon: <GoHome />,
      label: "Details",
      content: (
<TaxForm
      isError={false}
      province=""
      setProvince={(value: string) => {}}
      country=""
      setCountry={(value: string) => {}}
      setCountryName={(value: string) => {}}
      taxName=""
      setTaxName={(value: string) => {}}
      taxRate={0}
      settaxRate={(value: number) => {}} 
    />
        ),
    },    {
      label: "Activity",
      content: <ActivityLog payloadid={taxID} />,  
    },
  ];

  //functions
  const handleCloseDrawer = () => {
    dispatch(closeDrawer(null));
  };
  const handleGetPartDetList = (data: ApiResponse<{ Results: TaxData[] }>) => {
    setData(data.Result?.Results);
    const dataInActive = data?.Result?.Results.filter((item) => {
      return item.ACTIVE_FLAG === "N";
    });
    const dataActive = data?.Result?.Results.filter((item) => {
      return item.ACTIVE_FLAG === "Y";
    });

    setActiveData(dataActive);
    setInactiveData(dataInActive);
  };

  const exportProps = {
    fileName: "",
    fileExtension: "xls",
    data: data,
  };
  const colapsfunc = () => {
    if (colapse && !colapsComp) {
      setColapse(false);
      setColapsComp(true);
    } else {
      setColapse(!colapse);
    }
  };
  const colapsfuncComp = () => {
    if (!colapse && colapsComp) {
      setColapse(true);
      setColapsComp(false);
    } else {
      setColapsComp(!colapsComp);
    }
  };
  const handleCheckboxChange = (rowI: number, rowData: TaxData | "all") => {
    if (rowData === "all" && checkedAll === false) {
      setCheckedAll(true);
      const arr = data?.map((SData, i) => ({
        rowI: i,
        rowData: SData,
      }));

      setCheckedItems(arr || []);
    } else if (rowData === "all" && checkedAll === true) {
      setCheckedAll(false);
      setCheckedItems([]);
    } else {
      if (rowData !== "all" && checked(rowI, rowData as TaxData)) {
        // Remove the item if it's already checked
        setCheckedItems(
          checkedItems.filter(
            (item) => item.rowI !== rowI && item.rowData !== rowData
          )
        );
      }

else {
  if (typeof rowData === "object") {
    setCheckedItems([...checkedItems, { rowI, rowData }]);
  }
}    }
  };  const selectedRow = (index: number, data: TaxData) => {};
  const checked = (rowI: number, rowData: TaxData) => {
    return checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );
  };

  //useEffect
  useEffect(() => {
    setRefresh(true);
  }, [refreshing]);
  useEffect(() => {
    dispatch(setRefreshing(false));
  }, [refresh]);

  useEffect(() => {
    const Token =
      typeof localStorage !== "undefined"
        ? localStorage.getItem("tokenSession")
        : null;
    setAccessToken(Token);
  }, []);

  // for grid Array
  useEffect(() => {
    const gridArr: GridData[] = [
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
          colaps: colapse,
          setColaps: setColapse,
          colapsfunc: colapsfunc,
        },
        footerComp: {
          addFooterComp: true,
          addFooterSubComp: false,
          GriddFooterAdd: TaxAdd,
        },
        checkBox: {
          selectedRow: selectedRow,
          checked: checked,
          handleCheckboxChange: handleCheckboxChange,
        },

        ref: activeGridRef as RefObject<HTMLDivElement>,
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

        ref: activeGridRef as RefObject<HTMLDivElement>,
        fixHight: false,   
          },
    ];

    setGridArrP(gridArr);
  }, [inactiveData, activeData, colapse, colapsComp, head]);

  // for api
  useEffect(() => {
    const apiData = {
      PromotionApiData: [
        {
          api: Administration.GetAdmProvinceStateTaxesList,
          payload: PayloadPartList,
          func: handleGetPartDetList,
          token: Token,
          title: "Active",
        },
      ],
    };

    setAPIProp(apiData);
  }, [accessToken]);
  // for multi scrollbar
  useEffect(() => {
    if (data && data.length > 0) {
      const container = containerRef?.current;
      const handleOverflowChange = (entries: ResizeObserverEntry[]) => {
        setScrollChange((pre) => pre + 1);
      };
      const resizeObserver = new ResizeObserver(handleOverflowChange);
      resizeObserver?.observe(container!);
  
      return () => {
        resizeObserver?.disconnect();
      };
    }
  }, [data]);
  return (
    <>
      <div className="w-full  h-fit  flex flex-col overflow-auto pb-5">
        {loading && <Loading />}
        <div ref={containerRef}>
        <MainTabsGrid
  tabs={tabsmains as any}
  onRefresh={onRefresh}
  exportProps={exportProps}
  refArray={[activeGridRef, InactiveGridRef]}
  scroll={scrollChange}
  addButton={true}
/>       </div>

        <NewCustomModal
          isOpen={taxID ? taxEditModal : newFormModal}
          onClose={handleCloseModal}
          tabs={taxID ? EditModalTabs : NewModalTabs}
          heading="Tax Rules"
        />

<RightDrawer
  isOpen={activityDrawer}
  onClose={handleCloseDrawer}
  heading={(formIndex?.[0] as { CODE: string })?.CODE}
  tabs={Drawertabs}
/> 
</div>
    </>
  );
};
export default TaxBody;
