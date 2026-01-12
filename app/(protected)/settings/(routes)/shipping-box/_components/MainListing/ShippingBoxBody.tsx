"use client";
import React, { useEffect, useRef, useState } from "react";
import Loading from "../../../../../../../components/misc/loader/loading";
import MainTabsGrid from "../../../../../../../components/misc/bindComponent/MainTabsGrid";
import ShippingBoxFilter from "../ShippingBoxFilter";
import ShipBoxRightDrawer from "./ShipBoxRightDrawer";
import ShippingBoxWeight from "./customComponents/ShippingBoxWeight";
import ShippingBoxDimensionL from "./customComponents/ShippingBoxDimensionL";
import ShippingBoxDimensionW from "./customComponents/ShippingBoxDimensionW";
import ShippingBoxDimensionH from "./customComponents/ShippingBoxDimensionH";
import ShippingBoxAction from "./customComponents/ShippingBoxAction";
import useApiFetch from "../../../../../../../customHook/useApiFetch";
import InlineEditing from "../InlineEditing";
import { GoHome } from "react-icons/go";
import { Administration } from "../../../../../../../components/misc/pureComponents/constants/apiConstant";
import { APIPropType, HeadType, Row, ShipBoxApiResponse } from "../../types/ShippingBoxTypes";

const ShippingBoxBody = () => {
  //states
  const [scrollChange, setScrollChange] = useState(1);
  const [refresh, setRefresh] = useState(false);
  const [loading, setLoading] = useState(false);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [aPIProp, setAPIProp] = useState<APIPropType>({ ShipBoxApiData: [] });
  const [gridArrP, setGridArrP] = useState<any[]>();
  const [data, setData] = useState<any>();
  const [inactiveData, setInactiveData] = useState<any>();
  const [colaps, setColaps] = useState(false);
  const [colapsComp, setColapsComp] = useState(false);
  const [checkedItems, setCheckedItems] = useState<{ Result: Row[] }>({ Result: [] });
  const [checkedAll, setCheckedAll] = useState(false);
  const [error, sendRequest] = useApiFetch();

  const containerRef = useRef<HTMLDivElement>(null);
  const activeGridRef = useRef(null);
  const InactiveGridRef = useRef(null);
  //Arrays

  const [head, setHead] = useState<HeadType[]>([
    {
      title: "Code",
      slector: "CODE",
      Wid: 250,
      filter: "textFilter",
      Modal: ShipBoxRightDrawer,
      customComp: InlineEditing,
      //   Drawer: CustomerFormModal,
    },
    {
      title: "Length",
      slector: "DIMENSION_L",
      Wid: 100,
      customComp: ShippingBoxDimensionL,
      // customComp: InlineEditing,
    },
    {
      title: "Width",
      slector: "DIMENSION_W",
      Wid: 100,
      customComp: ShippingBoxDimensionW,
    },
    {
      title: "Height",
      slector: "DIMENSION_H",
      Wid: 100,
      customComp: ShippingBoxDimensionH,
      // customComp: InlineEditing,
    },
    {
      title: "Weight",
      slector: "WEIGHT",
      Wid: 100,
      customComp: ShippingBoxWeight,
      // customComp: InlineEditing,
    },
    { title: "Notes", slector: "NOTES", Wid: 100 },
    { title: "Status", slector: "", Wid: 200, customComp: ShippingBoxAction },
  ]);

  const filterTabs = {
    actionBtn: {
      // option: option,
    },

    filter: {
      handleFilter: () => { },
      // FilterComp: ShippingBoxFilter,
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
      label: "Main Tab",
      Gridcontent: {
        gridArr: gridArrP,
        setGridArr: setGridArrP,
        handleApi: aPIProp.ShipBoxApiData,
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
  const payloadShipBoxA = {
    data: {
      ACTIVE_FLAG: "Y",
      ORDER: "",
      RNUM_FROM: 1,
      RNUM_TO: 25,
      SEARCH: "",
    },
    action: "Administration",
    method: "GetShippingBoxList",
    tid: "144",
    type: "rpc",
  };
  const payloadShipBox = {
    data: {
      ACTIVE_FLAG: "N",
      ORDER: "",
      RNUM_FROM: 1,
      RNUM_TO: 25,
      SEARCH: "",
    },
    action: "Administration",
    method: "GetShippingBoxList",
    tid: "144",
    type: "rpc",
  };
  //functions
  const handleShipBoxA = (data: ShipBoxApiResponse) => {
    setData(data.Result);
  };
  const handleShipBox = (data: ShipBoxApiResponse) => {
    setInactiveData(data.Result);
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
  const handleCheckboxChange = (rowI: number, rowData: Row | 'all') => {
    if (rowData == "all" && checkedAll == false) {
      setCheckedAll(true);
      setCheckedAll(true);
      const arr = data?.map((SData: any, i: any) => {
        return { rowI: i, rowData: SData };
      }) ?? [];

      setCheckedItems(arr);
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
  }

  const selectedRow = (index: number, data: any) => {
    // console.log('check slected row Data and index' , index , data);
  };
  const checked = (rowI: number, rowData: any) => {
    if (rowData !== "all" && checkedItems?.Result) {
      return checkedItems.Result.some(
        (item) => item.rowI === rowI && item.rowData.CODE === rowData.CODE
      );
    }
    return false;
  }
  //useEffect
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
    const gridArr = [
      {
        colmnList: {
          colmn: head,
          setColmn: setHead,
        },
        // subColumnList: {
        //   subComln: subHead,
        //   setSubColmn: setSubHead,
        // },
        title: {
          GridTitle: "Active",
          GridColor: "#4ade80",
        },
        data: {
          Griddata: data,
          //   subGridData: subData,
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

          // GriddFooterAdd: PurchaseGridAdd,
          // SubGriddFooterAdd: PurchaseAddSubGrid,
        },
        checkBox: {
          selectedRow: selectedRow,
          checked: checked,
          handleCheckboxChange: handleCheckboxChange,
        },
        // subGridActive: {
        //   // setHActive: setHActive,
        //   // hActive: hActive,
        //   subActiveKey: "UOM_ID_REORDERING",
        //   subInActiveVal: 0,
        //   subGridOpen: subGridOpen,
        //   idKey: "PAR_ID",
        // },
        // MoreOpt: CustomerMoreOption,
        ref: activeGridRef,
        fixHight: false,
      },
      {
        colmnList: {
          colmn: head,
          setColmn: setHead,
        },
        // subColumnList: {
        //   subComln: subHead,
        //   setSubColmn: setSubHead,
        // },
        title: {
          GridTitle: "Inactive",
          GridColor: "#F87171",
        },
        data: {
          Griddata: inactiveData,
          //   subGridData: subData,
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

          // GriddFooterAdd: PurchaseGridAdd,
          // SubGriddFooterAdd: PurchaseAddSubGrid,
        },
        checkBox: {
          selectedRow: selectedRow,
          checked: checked,
          handleCheckboxChange: handleCheckboxChange,
        },
        // subGridActive: {
        //   // setHActive: setHActive,
        //   // hActive: hActive,
        //   subActiveKey: "UOM_ID_REORDERING",
        //   subInActiveVal: 0,
        //   subGridOpen: subGridOpen,
        //   idKey: "PAR_ID",
        // },
        // MoreOpt: CustomerMoreOption,
        ref: InactiveGridRef,
        fixHight: false,
      },
    ];
    setGridArrP(gridArr);
  }, [data, inactiveData, colaps, colapsComp, head]);
  // for api
  useEffect(() => {
    let apiData: APIPropType = {
      ShipBoxApiData: [
        {
          api: Administration.GetShippingBoxList,
          payload: payloadShipBoxA,
          func: handleShipBoxA,
          token: accessToken,
          title: "Active",
        },
        {
          api: Administration.GetShippingBoxList,
          payload: payloadShipBox,
          func: handleShipBox,
          token: accessToken,
          title: "Inactive",
        },
      ],
    };

    setAPIProp(apiData);
  }, [accessToken]);
  // for multi scrollbar
  useEffect(() => {
    if (data?.length > 0) {
      const container = containerRef?.current;
      const handleOverflowChange = (entries: any) => {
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
          scroll={scrollChange} addButton={false}        // gridHeader = {false}

        // tabsShow={false}
        />
      </div>
    </div>
  );
}

export default ShippingBoxBody
