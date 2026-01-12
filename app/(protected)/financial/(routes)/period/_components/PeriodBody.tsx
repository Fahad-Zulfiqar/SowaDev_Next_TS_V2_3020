"use client";
import React, { useEffect, useRef } from "react";
import { useState } from "react";
import { setFormIndex } from "../_redux/PeriodSlice";
import { useDispatch, useSelector } from "react-redux";
import { setNewModal, closeEditModal } from "../_redux/PeriodSlice";
import Loading from "../../../../../../components/misc/loader/loading";
import MainTabsGrid from "../../../../../../components/misc/bindComponent/MainTabsGrid";
import { Administration, Inventory } from "../../../../../../components/misc/pureComponents/constants/apiConstant";
import { GoHome } from "react-icons/go";
import { closeDrawer } from "../_redux/PeriodSlice";
// import PeriodYear from "./customComponents/PeriodYear";
// import PeriodStartDate from "./customComponents/PeriodStartDate";
// import PeriodEndDate from "./customComponents/PeriodEndDate";
// import PeriodCloseDate from "./customComponents/PeriodCloseDate"
import PeriodActivity from "./customComponents/PeriodActivity";
// import MonthDays from "./customComponents/PeriodMonthDays";
// import YearDays from "./customComponents/PeriodYearDays";
// import PeriodDescription from "./customComponents/PeriodDescription";
import PeriodRightDrawer from "./customComponents/PeriodRightDrawer";
import Owner from "../../../../settings/(routes)/tax/_components/grid/Owner";
import ActivityLog from "../../../../../../components/misc/globalComponents/activitylog/ActivityLog";
import NewCustomModal from "../../../../../../components/misc/pureComponents/custommodal/NewCustomModal";
import { GrHomeRounded } from "react-icons/gr";
import { IoIosAdd } from "react-icons/io";
import PeriodForm from "./PeriodForm/PeriodForm"
import { RootState } from "../../../../../../redux/store";
import { ApiData, FiscalYear, GridColumn, GridItem } from "../types/periodTypes";

const PeriodBody = () => {
    //states
    const [OpenNewModall, setOpenNewModall] = useState(false);
const [openModallForm, setOpenModallForm] = useState(false);
const [isModalOpenC, setIsModalOpenC] = useState(false);
    const [scrollChange, setScrollChange] = useState(1);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [refresh, setRefresh] = useState(false);
    const [loading, setLoading] = useState(false);
    const [accessToken, setAccessToken] = useState<string | null | undefined>();
    let [aPIProp, setAPIProp] = useState<ApiData | []>([]);
    let [gridArrP, setGridArrP] = useState<GridItem[]>();
    const [data, setData] = useState<FiscalYear[]>([]);
    const [inactiveData, setInactiveData] = useState<FiscalYear[]>();
    const [activeData, setActiveData] = useState<FiscalYear[]>();
    const [colaps, setColaps] = useState(false);
    const [colapsComp, setColapsComp] = useState(false);
    const [checkedItems, setCheckedItems] = useState<Array<{ rowI: number, rowData: FiscalYear }>>([]);
    const [checkedAll, setCheckedAll] = useState(false);
    const refreshes = useSelector((state: RootState) => state.periodSlice.refreshing);
    const [showAuditLog, setShowAuditLog] = useState(false);
    const [auditLogs, setAuditLogs] = useState<any[]>([]);
    const [auditLoading, setAuditLoading] = useState(false);
    const [auditError, setAuditError] = useState<string | null>(null);

    //useSelectors
    const activityDrawer = useSelector(
        (state: RootState) => state.prodCategorySlice.activityDrawer
    );
    
    const formIndex = useSelector((state: RootState) => state.periodSlice.formIndex);
    const newFormModal = useSelector((state: RootState) => state.periodSlice.newFormModal);
    //   Refs
    const containerRef = useRef(null);
    const activeGridRef = useRef(null);
    const InactiveGridRef = useRef(null);
    const dispatch = useDispatch();
    //Arrays
    const Drawertabs = [
        {
            label: "Activity",
            icon: <GrHomeRounded className="text-customIcon text-[14px]" />,
            content: <ActivityLog payloadid={0} />,
        },
    ];

    const [head, setHead] = useState<GridColumn[]>([
        {
            title: "Year",
            slector: "NAME",
            Wid: 280,
            filter: "textFilter",
            // customComp: PeriodActivity,
            Modal: PeriodRightDrawer,
            Drawer: PeriodActivity,
        },
        // {
        //     title: "Owner",
        //     slector: "",
        //     Wid: 100,
        //     customComp: Owner,
        //     hidden: false,
        //     def: false,
        //     edit: false,
        // },
        {
            title: "Start Date",
            slector: "FY_START_DATE",
            // customComp: PeriodStartDate,
            Wid: 150,
        },
        {
            title: "End Date",
            slector: "FY_END_DATE",
            // customComp: PeriodEndDate,
            Wid: 150,
        },
        {
            title: "Closing Date",
            slector: "FY_CLOSING_DATE",
            // customComp: PeriodCloseDate,
            Wid: 150,
        },
        {
            title: "Working Days In Month",
            slector: "WORKING_DAYS",
            // customComp: MonthDays,
            Wid: 150,
        },
        {
            title: "Working Days In Year",
            slector: "WORKING_DAYS_IN_YEAR",
            // customComp: YearDays,
            Wid: 150,
        }, {
            title: "Description",
            slector: "DESCRIPTION",
            // customComp: PeriodDescription,
            Wid: 200,
        },
    ]);
    useEffect(() => {
        if (formIndex !== null && formIndex !== undefined) {
          setIsModalOpen(true); // Open modal when formIndex is set
        }
      }, [formIndex]);
      
      useEffect(() => {
        if (OpenNewModall == true) {
          setIsModalOpen(true)
        } else {
          setIsModalOpen(false)
        }
      }, [OpenNewModall])
      useEffect(() => {
        if (openModallForm == true) {
          setIsModalOpenC(true)
        } else {
          setIsModalOpenC(false)
        }
      }, [openModallForm])
    
    

      const handleCloseModal = () => {
        setIsModalOpen(false); // Close modal
        dispatch(closeEditModal(false)); // Optional: if you're using this elsewhere
        dispatch(setFormIndex(null)); // Reset the formIndex
      };
          const option = [{}];

    const handleAuditLogClick = () => setShowAuditLog(true);
    const handleDetailsClick = () => setShowAuditLog(false);

    const tabs = [
        {
            icon: <GoHome />,
            label: "Details",
            content: <PeriodForm />,
        },
        {
            label: "Audit Log",
            content: auditLoading ? (
                <div style={{ padding: 20, textAlign: "center" }}>Loading...</div>
            ) : auditError ? (
                <div style={{ color: "red", padding: 20 }}>{auditError}</div>
            ) : (
                <table style={{ width: "100%", marginTop: 10, border: "1px solid #ccc" }}>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Message</th>
                            <th>User Name</th>
                        </tr>
                    </thead>
                    <tbody>
                        {auditLogs.length > 0 ? (
                            auditLogs.map((log, idx) => (
                                <tr key={idx}>
                                    <td>{log.DATE || log.date || ""}</td>
                                    <td>{log.MESSAGE || log.message || ""}</td>
                                    <td>{log.USER_NAME || log.userName || ""}</td>
                                </tr>
                            ))
                        ) : null}
                    </tbody>
                </table>
            ),
        },
    ];

    const handleIconClick = () => {
        console.log('Icon clicked, opening modal'); // Debugging log
        setIsModalOpen(true);
    };

    const filterTabs = {
        actionBtn: {
            option: option,
            label: "New",
            icon: <IoIosAdd onClick={handleIconClick} />,
            onClick: () => {
                dispatch(setNewModal(false));
                handleIconClick()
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
                handleApi: Array.isArray(aPIProp) ? [] : aPIProp.PromotionApiData,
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
            RNUM_FROM: "1",
            RNUM_TO: "100",
            SEARCH: "",
            ORDER: "",
            ACTIVE_FLAG: "Y",
            FY_ID: "",
        },
        action: "Administration",
        method: "GetFiscalYearList",
        username: "SALES",
        type: "rpc",
        tid: "144",
    };

    //functions
    const handleCloseDrawer = () => {
        dispatch(closeDrawer(false));
    };
    const handleGetPartDetList = (data: { Result: FiscalYear[] }) => {
        const updatedData = data.Result.map((item, index) => ({
            ...item,
            FY_START_DATE: item.FY_START_DATE || '31 Dec 1969',
            FY_END_DATE: item.FY_END_DATE || '31 Dec 1969',
            FY_CLOSING_DATE: item.FY_CLOSING_DATE || '31 Dec 1969',
            WORKING_DAYS_IN_YEAR: index === 3 ? '12' : (item.WORKING_DAYS_IN_YEAR || 'Y'),
        }));
        setData(updatedData);
        const dataInActive = updatedData.filter((item) => {
            return item.ACTIVE_FLAG === "y";
        });
        const dataActive = updatedData.filter((item) => {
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
    const handleCheckboxChange = (rowI: number, rowData: FiscalYear | 'all') => {
        if (rowData == "all" && checkedAll == false) {
            setCheckedAll(true);
            const arr = data.map((SData, i) => ({ rowI: i, rowData: SData }));
            setCheckedItems(arr);
        } else if (rowData == "all" && checkedAll == true) {
            setCheckedAll(false);
            setCheckedItems([]);
        } else if (typeof rowData !== 'string') {
            if (checked(rowI, rowData)) {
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
    const selectedRow = (index: any, data: any) => { };
    const checked = (rowI: number, rowData: FiscalYear) => {
        return checkedItems.some(
            (item) => item.rowI === rowI && item.rowData === rowData
        );
    };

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
        const gridArr: GridItem[] = [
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
                    // GriddFooterAdd: PeriodYear,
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
        let apiData: ApiData = {
            PromotionApiData: [
                {
                    api: Administration.GetFiscalYearList,
                    payload: payload,
                    func: handleGetPartDetList,
                    token: accessToken,
                    title: "Active",
                },
            ],
        };
        setAPIProp(apiData);
    }, [accessToken, refreshes]);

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

    const fetchAuditLogs = async () => {
        setAuditLoading(true);
        setAuditError(null);
        try {
            const params = new URLSearchParams({
                SOURCEORASEQ: "1212008",
                USE_ID: "1212008",
                RNUM_FROM: "1",
                RNUM_TO: "100000",
                action: "FieldOrderWeb",
                method: "GetAuditLog",
                tid: "144",
                type: "rpc",
            });
            const apiUrl = `${process.env.NEXT_PUBLIC_REACT_APP_CDN_PATH}InventoryWeb/GetAuditLog?${params.toString()}`;
            console.log('API URL:', apiUrl);
            const res = await fetch(apiUrl, {
                method: "GET",
                headers: { "Content-Type": "application/json" },
            });
            console.log('Fetch status:', res.status, res.ok);
            const data: any = await res.json();
            // @ts-ignore
            setAuditLogs(Array.isArray(data?.Result) ? data.Result : []);
        } catch (err: any) {
            setAuditError(err.message || "Failed to fetch audit logs");
        } finally {
            setAuditLoading(false);
        }
    };

    useEffect(() => {
        console.log('isModalOpen:', isModalOpen, 'showAuditLog:', showAuditLog);
        if (isModalOpen && showAuditLog) {
            fetchAuditLogs();
        }
    }, [isModalOpen, showAuditLog]);

    return (
        <div className="w-full  h-fit  flex flex-col overflow-auto pb-5">
            {loading == true && <Loading />}
            <div ref={containerRef}>
                <MainTabsGrid
                    tabs={tabsmains}
                    onRefresh={onRefresh}
                    exportProps={exportProps}
                    refArray={[activeGridRef, InactiveGridRef]}
                    scroll={scrollChange}
                    addButton={true} GriddFooterAdd={undefined}                // GriddFooterAdd={PeriodYear}
                />
            </div>
            <NewCustomModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                tabs={tabs}
                heading="Period Form"
            />
            {auditError && <div style={{color: 'red'}}>{auditError}</div>}
        </div>
    );
};

export default PeriodBody;
