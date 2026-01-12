import React, { useEffect, useRef, useState } from "react";
import DropdownMenu from "../../../../../../../../components/misc/pureComponents/buttons/DropdownMenu";
import PMDetail from "../../PMForm/PMDetailTab/PMDetail";
import PMCost from "../../PMForm/PMCostTab/PMCost";
import PMPrice from "../../PMForm/PMPriceTab/PMPrice";
import PMVariance from "../../PMForm/PMVarianceTab/PMVariance";
import PMWebAttributes from "../../PMForm/PMWebAttributesTab/PMWebAttributes";
import CustomScrollBar from "../../../../../../../../components/misc/pureComponents/multiScroll/CustomScrollBar";
import PMFormModal from "../OrganizationFormModal";
import PMRightDrawer from "../OrganizationRightDrawer";
import GridTable from "../../../../../../../../components/misc/pureComponents/GridTable/GridTable";
import useApiFetch from "../../../../../../../../customHook/useApiFetch";
import {  IoIosRemoveCircleOutline } from "react-icons/io";
import { GoHome } from "react-icons/go";
import { useDispatch, useSelector } from "react-redux";
import { closeModal } from "../../../redux/pmSlice";
import NewCustomModal from "../../../../../../../../components/misc/pureComponents/custommodal/NewCustomModal";
import {
  Administration,
  ItemMaster,
} from "../../../../../../../../components/misc/pureComponents/constants/apiConstant";
import Loading from "../../../../../../../../components/misc/loader/loading";
import MainTabsGrid from "../../../../../../../../components/misc/bindComponent/MainTabsGrid";
import PMGridMoreOption from "../../OrganizationGridMoreOption";

interface PayloadPartListType {
  data: {
    SEARCH: string;
    ORDER: string;
    RNUM_FROM: string;
    RNUM_TO: string;
    ACTIVE_FLAG: string;
    CORPORATE_NAME: string;
    ADDRESS_1: string;
    PHONE_1: string;
    EMAIL: string;
  };
  action: string;
  method: string;
  username: string;
  password: string;
  type: string;
  tid: string;
}

interface GridColumn {
  title: string;
  slector: string;
  Wid: number;
  filter?: string;
  Modal?: React.FC;
  Drawer?: React.FC;
  Status?: string;
  hidden?: boolean;
  def?: boolean;
  mWid?: number;
}

interface GridRow {
  SubItem: string;
  LOCATION: string;
  Lot_number: string;
  Expiry: string;
  Rem_Months: string;
  OH_Qty: string;
  AV_Qty: string;
  MinMax: string;
}

const PMMainGrid: React.FC = () => {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [hActive, setHActive] = useState<Record<string, any>>({});
  const [compRow, setCompRow] = useState<any[]>([]);
  const [compRowA, setCompRowA] = useState<any[]>([]);
  const [aPIProp, setAPIProp] = useState<any[]>([]);
  const [gridArrP, setGridArrP] = useState<any[]>([]);
  const [subData, setSubData] = useState<any[]>([]);
  const [scrollChange, setScrollChange] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [colaps, setColaps] = useState<boolean>(false);
  const [colapsComp, setColapsComp] = useState<boolean>(false);
  const [checkedItems, setCheckedItems] = useState<any[]>([]);
  const [checkedAll, setCheckedAll] = useState<boolean>(false);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [refresh, setRefresh] = useState<boolean>(false);

  const dispatch = useDispatch();
  const [errorM, setErrorM] = useState<any>();
  const [data, setData] = useState<any>();

  const [error, sendRequest] = useApiFetch();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeGridRef = useRef<any>(null);
  const completedGridRef = useRef<any>(null);

  const isOpenModal = useSelector((state: any) => state.pmSlices.isModal);

  useEffect(() => {
    const apiData = [
      {
        api: Administration.GetCorporateList,
        payload: PayloadPartList,
        func: handlePartList,
        token: accessToken,
        title: "Active",
      },
    ];
    setAPIProp(apiData);
  }, [accessToken]);

  const PayloadPartList: PayloadPartListType = {
    data: {
      SEARCH: "",
      ORDER: "",
      RNUM_FROM: "1",
      RNUM_TO: "100",
      ACTIVE_FLAG: "",
      CORPORATE_NAME: "",
      ADDRESS_1: "",
      PHONE_1: "",
      EMAIL: "",
    },
    action: "Administration",
    method: "GetBranchList",
    username: "admin",
    password: "1234",
    type: "rpc",
    tid: "144",
  };

  const handlePartList = (data: any) => {
    setData(data.Result);
    setLoading(false);
    setErrorM(error);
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
    if (rowData === "all" && !checkedAll) {
      setCheckedAll(true);
      const arr = data?.Result.map((SData: any, i: number) => ({
        rowI: i,
        rowData: SData,
      }));
      setCheckedItems(arr);
    } else if (rowData === "all" && checkedAll) {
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

  const selectedRow = (index: number, data: any) => {};

  const checked = (rowI: number, rowData: any) => {
    return checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );
  };

  const subGridOpen = () => {
    setSubRow(subRow);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    dispatch(closeModal(null));
  };

  const handleBtnClick = () => {
    setIsModalOpen(true);
    console.log("Modal Open On Button Click");
  };

  const onRefreshHandle = () => {
    setRefresh(true);
  };

  const onRefresh = {
    onRefreshHandle: onRefreshHandle,
  };

  const exportProps = {
    fileName: "Download",
    fileExtension: "csv",
    data: [],
  };

  const handleEdit = () => {};

  const options = [
    {
      label: "New Part",
      icon: IoIosRemoveCircleOutline,
      onClick: handleBtnClick,
    },
    { label: "Non-Stock", icon: IoIosRemoveCircleOutline, onClick: () => {} },
    { label: "Duplicate", icon: IoIosRemoveCircleOutline, onClick: "" },
    { label: "Kit", icon: IoIosRemoveCircleOutline, onClick: "" },
    { label: "Bolton", icon: IoIosRemoveCircleOutline, onClick: "" },
  ];

  const ModalTabs = [
    {
      icon: <GoHome />,
      label: "Details",
      content: <PMDetail />,
    },
    {
      label: "Conversation",
      content: <div>This is Conversation content</div>,
    },
    {
      label: "Channel",
      content: <div>This is Channel content</div>,
    },
    {
      label: "Cost",
      content: <PMCost />,
    },
    {
      label: "Price",
      content: <PMPrice />,
    },
    {
      label: "Web Attributes",
      content: <PMWebAttributes />,
    },
    {
      label: "Variance",
      content: <PMVariance />,
    },
    {
      label: "Part Identifier",
      content: <div>This is Part Identifier content</div>,
    },
    {
      label: "Promotion",
      content: <div>This is Promotion content</div>,
    },
  ];

  const [head, setHead] = useState<any[]>([
    {
      title: "Name",
      slector: "CORPORATE_NAME",
      Wid: 400,
      filter: "textFilter",
      Modal: PMRightDrawer,
      Drawer: PMFormModal,
    },
    {
      title: "Address",
      slector: "ADDRESS_1",
      Wid: 250,
      Status: "",
      filter: "checkFilter",
      checkFilterOptions: ["NEW"],
    },
    {
      title: "Phone",
      slector: "PHONE_1",
      Wid: 150,
      hidden: false,
      def: false,
    },
    {
      title: "Email",
      Wid: 300,
      slector: "EMAIL",
      hidden: false,
      def: false,
    },
    {
      title: "Status",
      Wid: 50,
      mWid: 60,
      slector: "ACTIVE_FLAG",
      hidden: false,
      def: false,
    },
    {
      title: "Action",
      Wid: 50,
      slector: "CORPORATE_CODE",
      hidden: false,
      def: false,
    },
  ]);

  const [subHead, setSubHead] = useState<GridColumn[]>([
    { title: "SubItem", slector: "CORPORATE_NAME", Wid: 250 },
  ]);

  const [subRow, setSubRow] = useState<GridRow[]>([
    {
      SubItem: "NC-Main Inventory",
      LOCATION: "10101010",
      Lot_number: "Lot253467",
      Expiry: "25 Apr",
      Rem_Months: "12",
      OH_Qty: "540",
      AV_Qty: "540",
      MinMax: "10/100",
    },
  ]);

  const tabsmains = [
    {
      icon: <GoHome />,
      label: "Details",
      content: <div />,
      Gridcontent: {
        gridArr: gridArrP,
        setGridArr: setGridArrP,
        handleApi: () => {},
        defColmn: head,
        setDefColmn: setHead,
        refresh: refresh,
        setRefresh: setRefresh,
        filterTabs: [],
        toolBar: [],
      },
    },
  ];
  useEffect(() => {
    if (compRowA.length > 0) {
      const container = containerRef?.current;
      const handleOverflowChange = () => {
        setScrollChange((pre) => pre + 1);
      };
      const resizeObserver = new ResizeObserver(handleOverflowChange);
      if (container) resizeObserver.observe(container);

      return () => {
        resizeObserver.disconnect();
      };
    }
  }, [compRowA]);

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
          subGridData: subData,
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
          setHActive: setHActive,
          hActive: hActive,
        },
        MoreOpt: PMGridMoreOption,
        setEdite: handleEdit,
        ref: activeGridRef,
        fixHight: false,
      },
    ];
    setGridArrP(gridArr);
  }, [data, colaps, colapsComp, subData, head, hActive]);

  return (
    <div className="w-full h-fit flex flex-col overflow-auto pb-5">
      {loading && <Loading />}
      <div ref={containerRef}>
        <MainTabsGrid
          tabs={tabsmains}
          onRefresh={onRefresh}
          exportProps={exportProps}
          refArray={[activeGridRef]}
          scroll={scrollChange}
        />
      </div>

      <NewCustomModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        tabs={ModalTabs}
        heading="Product Master"
      />
    </div>
  );
};

export default PMMainGrid;