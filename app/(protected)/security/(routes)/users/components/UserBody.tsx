"use client"
import { useRef, useEffect, useState } from "react"
import Loading from "../../../../../../components/misc/loader/loading"
import MainTabsGrid from "../../../../../../components/misc/bindComponent/MainTabsGrid"
import { useSelector, useDispatch } from "react-redux"
import { RootState } from "../../../../../../redux/store"
import { loaderToggle, userList, setRefresh, cleanCheckItems } from '../_redux/securityUserSlice'
import { GoHome } from "react-icons/go"
import { ApiDataItem, ExportProps, FilterTabsForm, HeadItem, OptionItem, UserPayload, UserRowData } from "../types/userTypes"
import UserFormModal from "./userRightDrawer/UserFormModal"
import OpenDrawer from "./userMainGrid/UserOpenDrawer"
import MoreOption from "../../../../../../components/misc/pureComponents/GridTable/MoreOption"
import UserMGrid from "./userMainGrid/UserMGrid"
import { TbReportAnalytics } from "react-icons/tb"
import CustomModal from "../../../../../../components/misc/pureComponents/custommodal/CustomModal";
import UserForm from '../components/UserForm'
import useApiFetch from "../../../../../../customHook/useApiFetch"
import { Security } from "../../../../../../components/misc/pureComponents/constants/apiConstant"
import UserEditModal from '../components/UserEditModal'
import { SlArrowDown } from "react-icons/sl"
export default function UserBody() {
    const dispatch = useDispatch()
    let [error, sendRequest] = useApiFetch()
    
    const [gridArr, setGridArr] = useState()
    const [aPIProp, setAPIProp] = useState<ApiDataItem[]>([])
    
    const [accessToken, setAccessToken] = useState<string | null>(null)
    const [eMessage, setEMessage] = useState("")
    const [getUserData, setGetUserData] = useState<any[]>([])
    const [userRowActive, setUserRowActive] = useState<UserRowData[]>([])
    const [userRowInactive, setUserRowInactive] = useState<UserRowData[]>([])
    const [colapsActive, setColapsActive] = useState<boolean>(false)
    const [colapsInactive, setColapsInactive] = useState<boolean>(false)
    const [scrollChange, setScrollChange] = useState<number>(1)
    const [checkedAll, setCheckedAll] = useState<boolean>(false);
    const [checkedItems, setCheckedItems] = useState<Array<{ rowI: number, rowData: any }>>([]);
    const [userPayload, setUserPayload] = useState<UserPayload>({
        data: {
            SEARCH: "",
            RNUM_FROM: "1",
            RNUM_TO: "100",
            ORDER: ""
        },
        action: "Security",
        method: "GetUserList",
        username: "admin",
        type: "rpc",
        tid: "144"
    })
    const activeVal = userRowActive.map((userRow) => userRow.ACTIVE_FLAG == 'Y' ? 'Active' : '')
    let [head, setHead] = useState<HeadItem[]>([
        {
            title: "Username",
            slector: "USERNAME",
            Wid: 265,
            filter: "textFilter",
            Modal: UserFormModal,
            Drawer: UserEditModal,
            More: MoreOption,
            def: false,
            edit: false,
        },
        {
            title: "Name",
            slector: "NAME",
            Wid: 150,

            def: false,
            edit: false,
            sticky: true,
        },

        {
            title: "Role",
            Wid: 150,
            slector: "AUTH_GROUP_NAME",
            date: false,

            def: false,
        },
        {
            title: "Phone",
            Wid: 150,
            slector: "PHONE",
            date: false,

            def: false,
        },
        {
            title: "Email",
            slector: "EMAIL",
            filter: "checkFilter",
            checkFilterOptions: [],
            // customComp: UserMGrid,
            Wid: 250,

            def: false,
        },



        // { title: "Comp Date", Wid: 150, slector: "COMPLETED_DATE", date: true },

        // { title: "Comments", slector: "REFERENCE_NUMBER", Wid: 170 },
    ])


    // Redux states
    const loading = useSelector((state: RootState) => state.securityUserSlice.mainLoader)
    const refresh = useSelector((state: RootState) => state.securityUserSlice.Refresh)
    const CsvData = useSelector((state: RootState) => state.securityUserSlice.CsvData)
    const isModal = useSelector((state: any) => state.securityUserSlice.isModal);
    // ref
    const userContainer = useRef<HTMLDivElement>(null)
    const activeGridRef = useRef(null)
    const inactiveGridRef = useRef(null)
    // Apis requesting

    // const apiUrl = `${process.env.NEXT_PUBLIC_REACT_APP_API_BASE_URL}Security/GetUserList`

    useEffect(() => {
        const accessTokenN: string | null =
            typeof localStorage !== "undefined" ? localStorage.getItem("tokenSession") : null
        setAccessToken(accessTokenN)
    }, [])
    useEffect(() => {
        if (accessToken) {
            dispatch(loaderToggle(true))
            sendRequest(Security.GetUserList, "POST", userPayload, getAllUsers, accessToken)
        }
        let apiData: ApiDataItem[] = [
            {
                api: Security.GetUserList,
                payload: userPayload,
                func: getAllUsers,
                token: accessToken,
                title: "Active",
            },
            {
                api: Security.GetUserList,
                payload: userPayload,
                func: getAllUsers,
                token: accessToken,
                pagination: true,
                title: "Inactive",
            },
        ]

        setAPIProp(apiData)

    }, [accessToken])

    // useEffect(() => {
    //     const active: UserRowData[] = [];
    //     const inactive: UserRowData[] = [];

    //     getUserData.forEach((user) => {
    //         if (user?.ACTIVE_FLAG === 'Y') {
    //             active.push(user);
    //         } else if (user?.ACTIVE_FLAG === 'N') {
    //             inactive.push(user);
    //         }
    //     });

    //     // Update both states at once
    //     setUserRowActive(active);
    //     setUserRowInactive(inactive);

    // }, [getUserData])

    useEffect(() => {
        if (userRowActive.length > 0 && userContainer.current) {

            const container = userContainer?.current

            const handleOverflowChange = () => {
                setScrollChange((pre) => pre + 1)
            }
            const resizeObserver = new ResizeObserver(handleOverflowChange)
            if (container) resizeObserver?.observe(container)

            return () => {
                resizeObserver?.disconnect()
            }
        }
    }, [userRowActive])



    useEffect(() => {
        if (userRowInactive.length > 0 && userContainer.current) {

            const container = userContainer?.current

            const handleOverflowChange = () => {
                setScrollChange((pre) => pre + 1)
            }
            const resizeObserver = new ResizeObserver(handleOverflowChange)
            if (container) resizeObserver?.observe(container)

            return () => {
                resizeObserver?.disconnect()
            }
        }
    }, [userRowInactive])
    const [Modaltabs, setModaltabs] = useState([
        {
            icon: <GoHome />,
            label: "Main",
            content: <UserForm />,
        },
        {
            icon: <SlArrowDown className="pl-2 text-md" />,
            label: "Activity",
            content: "",
        },
    ]);

    const handleCloseModal = () => {
        setOnRefresh(true);
        dispatch(cleanCheckItems({}));

    };
    const getAllUsers = (data: any) => {

        //setLoading(false);

        dispatch(loaderToggle(false))
        setGetUserData(data.Result)
        dispatch(userList(data.Result))
        const active: UserRowData[] = [];
        const inactive: UserRowData[] = [];

        data?.Result.forEach((user: UserRowData) => {
            if (user?.ACTIVE_FLAG === 'Y') {
                active.push(user);
            } else if (user?.ACTIVE_FLAG === 'N') {
                inactive.push(user);
            }
        });

        // Update both states at once
        setUserRowActive(active);
        setUserRowInactive(inactive);
        setEMessage(error || "")
        // setIsErrorMessage(true);
    }

    const colapsfuncActive = () => {

        if (colapsActive && !colapsInactive) {

            setColapsActive(false)
            setColapsInactive(true)
        } else {
            setColapsActive(!colapsActive)

        }
    }
    const colapsfuncInactive = () => {
        if (!colapsInactive && colapsActive) {
            setColapsActive(false)
            setColapsInactive(true)
        } else {
            setColapsActive(!colapsActive)
        }
    }

    const newFuncForm = (): void => {
        // sendRequest(apiUrlPdf, "POST", payloadPdf, getPdfData, token)
    }
    const handleFilter = (e: any) => {
        const newData = {
            ...userPayload.data,
            USERNAME: e.USERNAME ? e.USERNAME : "",
            NAME: e.NAME ? e.NAME : "",
            AUTH_GROUP_NAME: e.AUTH_GROUP_NAME ? e.AUTH_GROUP_NAME : "",
            PHONE: e.PHONE ? e.PHONE : "",
            ACTIVE_FLAG: e.ACTIVE_FLAG ? e.ACTIVE_FLAG : "",

        };
        const newPayload = { ...userPayload, data: newData };
        setUserPayload(newPayload);
    }

    const optionForm: OptionItem[] = [
        {
            label: "Restock",
            icon: TbReportAnalytics,
            onClick: newFuncForm,
        },
    ]
    const setOnRefresh = (value: boolean) => {
        // dispatch(setRefresh(value))
    }


    const filterTabs = {
        filter: {
            handleFilter: handleFilter,
            searchShow: true,
        },
    }
    const exportProps: ExportProps = {
        fileName: "Download",
        fileExtension: "csv",
        data: CsvData,
    }

    const selectedRow = (index: number, data: any) => { }
    const handleCheckboxChange = (rowI: number, rowData: any | "all") => {
        if (rowData == "all" && checkedAll == false) {
            setCheckedAll(true)
            const arr = getUserData?.map((SData: any, i: any) => ({
                rowI: i,
                rowData: SData,
            })) ?? [];


            setCheckedItems(arr)
        } else if (rowData == "all" && checkedAll == true) {
            setCheckedAll(false)
            setCheckedItems([])
        } else {
            //@ts-ignore
            if (checked(rowI, rowData)) {
                // Remove the item if it's already checked
                setCheckedItems(checkedItems.filter((item: any) => item.rowI !== rowI && item.rowData !== rowData))
            } else {
                // Add the item if it's not checked
                setCheckedItems([...checkedItems, { rowI, rowData }])
            }
        }
    }
    const checked = (rowI: number, rowData: any) => {
        // return checkedItems.some((item: any) => item.rowI === rowI && item.rowData === rowData)
    }
    const tabsmains = [
        {
            icon: <GoHome />,
            label: "Details",
            Gridcontent: {
                gridArr: gridArr,
                setGridArr: setGridArr,
                handleApi: aPIProp,
                defColmn: head,
                setDefColmn: setHead,
                filterTabs: filterTabs,
                refresh: refresh,
                setRefresh: setOnRefresh,
                // toolBar : false
            },
        },
    ]
    const handleApply = () => {
        // ("Apply is chulling");
        // sendRequest(apiUrlC, "POST", payloadC, getAllTaskC, token);
        // sendRequest(
        //   apiUrlDetails,
        //   "POST",
        //   payloadDetails,
        //   getProdectDetailRes,
        //   token
        // );
    };

   
    useEffect(() => {
        const gridArr = [
            {
                colmnList: {
                    colmn: head,
                    setColmn: setHead,
                },
                // subColumnList: {
                //     subComln: subHead,
                //     setSubColmn: setSubHead,
                // },
                title: {
                    GridTitle: "Active",
                    GridColor: "#4ade80",
                },
                data: {
                    Griddata: userRowActive,
                    // subGridData: subData,
                },
                colapsList: {
                    GridColaps: true,
                    colaps: colapsActive,
                    setColaps: setColapsActive,
                    colapsfunc: colapsfuncActive,
                },
                footerComp: {
                    // addButton : true ,
                    addFooterComp: false,
                    addFooterSubComp: false,
                    // subAddButton : false ,
                    // GriddFooterAdd: PurchaseGridAdd,
                    // SubGriddFooterAdd: PurchaseAddSubGrid,
                },
                checkBox: {
                    selectedRow: selectedRow,
                    checked: checked,
                    handleCheckboxChange: handleCheckboxChange,
                    // handleSubCheckboxChange: {},
                    // isSubChecked: {},
                },
                // subGridActive: {
                //     // setHActive : setHActive ,
                //     // hActive : hActive ,
                //     subActiveKey: "PO_COUNT",
                //     subInActiveVal: 0,
                //     subGridOpen: subGridOpen,
                //     idKey: "PURORD_ID",
                // },

                MoreOption: MoreOption,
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
                    GridColor: "#f472b6",
                },
                data: {
                    Griddata: userRowInactive,
                },
                colapsList: {
                    GridColaps: false,
                    colaps: colapsInactive,
                    setColaps: setColapsInactive,
                    colapsfunc: colapsfuncInactive,
                },
                footerComp: {
                    // addButton : true ,
                    addFooterComp: true,
                    addFooterSubComp: false,
                    // subAddButton : false ,
                },
                checkBox: {
                    selectedRow: selectedRow,
                    checked: checked,
                    // handleCheckboxChange: handleCheckboxChange,
                },
                // subGridActive: {
                //   // hActive : hActive ,
                //   // setHActive : setHActive ,
                //   subActiveKey: "PO_COUNT",
                //   subInActiveVal: 0,
                //   subGridOpen: subGridOpen,
                //   idKey: "PURORD_ID",
                // },
                paginationList: {
                    fixHight: "def",
                    pagination: true,
                },

                MoreOption: MoreOption,

                // MoreOpt : MoreOption ,
                // setEdite : setEdite ,

                ref: inactiveGridRef,
                // fixHight : true
            },

        ]
        //@ts-ignore
        setGridArr(gridArr)
    }, [userRowInactive, userRowActive, colapsActive, colapsInactive])
    return (
        <div className="flex h-fit w-full flex-col overflow-auto pb-5">
            {loading == true && <Loading />}
            <div ref={userContainer}>
                <MainTabsGrid scroll={scrollChange} tabs={tabsmains} refArray={[activeGridRef, inactiveGridRef]} exportProps={exportProps} addButton={false} GriddFooterAdd={undefined} />
            </div>
            <CustomModal
                tabs={Modaltabs}
                isOpen={isModal}
                onClose={handleCloseModal}
                onClickApply={handleApply}
                heading="Edit User" number={""} date={""}                
            />
        </div>
    )
}