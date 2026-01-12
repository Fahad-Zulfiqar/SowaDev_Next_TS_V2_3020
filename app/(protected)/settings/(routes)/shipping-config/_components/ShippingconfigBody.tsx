// "use client";
// import React, { useState, useRef, useEffect } from "react";
// import { GrHomeRounded } from "react-icons/gr";
// import { Administration } from '../../../../../../components/misc/pureComponents/constants/apiConstant';
// import Loading from '../../../../../../components/misc/loader/loading';
// import MainTabsGrid from '../../../../../../components/misc/bindComponent/MainTabsGrid';
// import { GoHome } from 'react-icons/go';
// import ActivityLog from '../../../../../../components/misc/globalComponents/activitylog/ActivityLog';
// import RightDrawer from '../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer';
// import { useDispatch,useSelector } from 'react-redux';
// import { closeDrawer,setInputData,setFormIndex,setRefreshing } from '../_redux/ShipingConfigSlice';
// import ShippingConRightDrawer from "./customcomponents/ShippingConRightDrawer";
// import ShippingConfigActivityLog from "./customcomponents/ShippingConfigActivityLog";
// import ShippConStatus from "./customcomponents/ShippingConStatus";
// import EditShippingConName from "./customcomponents/InlineEditingConName";
// import EditShippingDaysFrom from "./customcomponents/InlineEditingShipFrom";
// import EditShippingDayUpto from "./customcomponents/InlineEditingShipUpto";
// import EditchargeType from "./customcomponents/InlineEditingCargetype";
// import EditShippingCode from "./customcomponents/InlineEditingCode"

// // Single shipping carrier row
// export interface ShippingCarrier {
//   CODE: string;
//   DESCRIPTION: string;
//   SHIPPING_TIME: string;
//   SHIPPING_DAYS: string;
//   CHARGE_TYPE: string;
//   ACTIVE_FLAG: "Y" | "N";
//   [key: string]: any; // for any extra fields
// }

// // API response structure
// export interface ApiResponse {
//   Result?: {
//     Results?: ShippingCarrier[];
//   };
//   [key: string]: any;
// }
// interface FormIndex {
//   CODE?: string;
//   DESCRIPTION?: string;
//   SHIPPING_TIME?: string;
//   CHARGE_TYPE?: 'order_value_rate' | 'flat_rate' | string;
// }

// interface ShippingFormProps {
//   formIndex: FormIndex;
// }

// // Grid column definition
// export interface GridColumn {
//   title: string;
//   slector: string;
//   Wid: number;
//   Status?: any;
//   filter?: string;
//   checkFilterOptions?: string[];
//   customComp?: React.ComponentType<any>;
//   Modal?: React.ComponentType<any>;
//   Drawer?: React.ComponentType<any>;
// }

// // Grid item definition
// export interface GridItem {
//   colmnList: {
//     colmn: GridColumn[];
//     setColmn: React.Dispatch<React.SetStateAction<GridColumn[]>>;
//   };
//   title: {
//     GridTitle: string;
//     GridColor: string;
//   };
//   data: {
//     Griddata: ShippingCarrier[] | undefined;
//   };
//   colapsList: {
//     GridColaps: boolean;
//     colaps: boolean;
//     setColaps: React.Dispatch<React.SetStateAction<boolean>>;
//     colapsfunc: () => void;
//   };
//   footerComp: {
//     addFooterComp: boolean;
//     addFooterSubComp: boolean;
//   };
//   checkBox: {
//     selectedRow: (index: number, data: ShippingCarrier) => void;
//     checked: (rowI: number, rowData: ShippingCarrier) => boolean;
//     handleCheckboxChange: (rowI: number, rowData: ShippingCarrier | 'all') => void;
//   };
//   ref: React.RefObject<any>;
//   fixHight: boolean;
// }

// function ShippingconfigBody() {

//     const [loading, setLoading] = useState<boolean>(false);
//     const [compRowA, setCompRowA] = useState<ShippingCarrier[]>([]);
//     // const InactiveGridRef = useRef(null);
//     const [refresh, setRefresh] = useState<boolean>();
//     const [gridArr, setGridArr] = useState<any>();
//     const [accessToken, setAccessToken] = useState<string | null>();
//     const [scrollChange, setScrollChange] = useState<number>(1)
//     const [colaps, setColaps] = useState<boolean>(false);
//   const [colapsComp, setColapsComp] = useState<boolean>(false);
//     const [activeData, setActiveData] = useState<ShippingCarrier[]>();
//     const [inactiveData, setInactiveData] = useState<ShippingCarrier[]>();
//     let [aPIProp, setAPIProp] = useState<any>([]);
//     let [gridArrP, setGridArrP] = useState<GridItem[]>();
//     let [subData, setSubData] = useState<any[]>([]);
//     const [data, setData] = useState<ShippingCarrier[]>([]);
//     const [code, setCode] = useState<string>('');
//   const [description, setDescription] = useState<string>('');
//   const [shippingStart, setShippingStart] = useState<string>('');
//   const [shippingEnd, setShippingEnd] = useState<string>('');
//   const [chargeType, setChargeType] = useState<FormIndex['CHARGE_TYPE']>('');
//   const [isActive, setIsActive] = useState<boolean>(true);
//   const [orderValue, setOrderValue] = useState<string>('');
//   const [charges, setCharges] = useState<string>('');
//   const [flatRateCharge, setFlatRateCharge] = useState<string>(''); // Flat rate charge
//   const [chargeList, setChargeList] = useState<{ orderValue: string; charges: string }[]>([]);

   
//     const [checkedItems, setCheckedItems] = useState<{ rowI: number; rowData: ShippingCarrier }[]>([]);
//     const [checkedAll, setCheckedAll] = useState<boolean>(false);
   

//     //useSelectors
//   const refreshing = useSelector((state: any) => state.shippingConfigSlice.refreshing);
//   const formIndex = useSelector((state: any) => state.shippingConfigSlice.formIndex)
//   const activityDrawer = useSelector ((state: any) => state.shippingConfigSlice.activityDrawer) ;
//     //   Refs
//   const containerRef = useRef<HTMLDivElement>(null);
//   const activeGridRef = useRef<any>(null);
//   const InactiveGridRef = useRef<any>(null);
//   const dispatch = useDispatch();
//   const auditLogs = [
//     { date: '', message: '', userName: '' },
//     // ... more logs ...
// ];


// useEffect(() => {
//   setCode(formIndex?.CODE || '');
//   setDescription(formIndex?.DESCRIPTION || '');
//   const shipping = formIndex?.SHIPPING_TIME?.split('-') || ['', ''];
//   setShippingStart(shipping[0]);
//   setShippingEnd(shipping[1]);
//   setChargeType(formIndex?.CHARGE_TYPE || '');
// }, [formIndex]);

// const handleAddClick = () => {
//   if (orderValue && charges) {
//     setChargeList((prevList) => [...prevList, { orderValue, charges }]);
//     setOrderValue('');
//     setCharges('');
//   }
// };

// const handleApplyClick = () => {
//   // Compose the SHIPPING_TIME string
//   const shippingTime = shippingStart && shippingEnd ? `${shippingStart}-${shippingEnd}` : shippingStart || shippingEnd;
//   // Compose the new row object
//   const newRow: ShippingCarrier = {
//     CODE: code,
//     DESCRIPTION: description,
//     SHIPPING_TIME: shippingTime,
//     SHIPPING_DAYS: shippingEnd,
//     CHARGE_TYPE: chargeType || '',
//     ACTIVE_FLAG: isActive ? 'Y' : 'N',
//     // Add any other fields as needed
//   };
//   // Add the new row to the data array
//   setData(prev => [...(prev || []), newRow]);
//   // Optionally clear the form fields
//   setCode('');
//   setDescription('');
//   setShippingStart('');
//   setShippingEnd('');
//   setChargeType('');
//   setIsActive(true);
//   setOrderValue('');
//   setCharges('');
//   setFlatRateCharge('');
//   setChargeList([]);
// };

//    //Arrays
//    const Drawertabs = [
//     {
//       label: "Audit log",
//       icon: <GrHomeRounded className="text-customIcon text-[14px]" />,
//       content: <ActivityLog payloadid={formIndex?.SHIP_CARIER_ID} />,
//     },

//   {
//     label: "Detail",
//     content: (
// <div className="p-6 max-w-xl mt-8 w-full flex flex-col rounded-lg">
//    <div className="flex justify-start mb-6">
//           <button
//             type="button"
//             onClick={handleApplyClick}
//             className="bg-blue-600 text-white py-2 px-6 rounded-lg focus:outline-none hover:bg-blue-700"
//           >
//             Apply
//           </button>
//         </div>

//       <div className="flex justify-end ml-60 w-full -mb-10">
//         <div className="flex items-center gap-4">
//           <span className="text-sm font-medium text-gray-700">Active</span>
//           <label className="inline-flex items-end cursor-pointer">
//             <input
//               type="checkbox"
//               className="sr-only peer"
//               checked={isActive}
//               onChange={() => setIsActive(!isActive)}
//             />
//             <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer peer-checked:bg-blue-600 relative transition-all duration-300">
//               <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full shadow-md transition-transform duration-300 transform peer-checked:translate-x-5"></div>
//             </div>
//           </label>
//         </div>
//       </div>

//       <form className="w-full space-y-6">
//         <div className="grid grid-cols-3 gap-4 items-center">
//           <label className="text-sm font-medium text-gray-700">Code</label>
//           <input
//             type="text"
//             value={code}
//             onChange={(e) => setCode(e.target.value)}
//             className="col-span-2 bg-gray-200 border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none"
//           />
//         </div>

//         <div className="grid grid-cols-3 gap-4 items-center">
//           <label className="text-sm font-medium text-gray-700">Name</label>
//           <input
//             type="text"
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             className="col-span-2 border-b border-gray-300 px-3 py-2 w-full focus:outline-none"
//           />
//         </div>

//         <div className="grid grid-cols-3 gap-4 items-center">
//           <label className="text-sm font-medium text-gray-700">Shipping Time</label>
//           <div className="col-span-2 flex items-center gap-2">
//             <input
//               type="text"
//               value={shippingStart}
//               onChange={(e) => setShippingStart(e.target.value)}
//               className="w-16 border-b text-center py-1 focus:outline-none"
//             />
//             <span className="text-sm text-gray-700">Days</span>
//             <span className="text-sm text-gray-700">Up to</span>
//             <input
//               type="text"
//               value={shippingEnd}
//               onChange={(e) => setShippingEnd(e.target.value)}
//               className="w-16 border-b text-center py-1 focus:outline-none"
//             />
//             <span className="text-sm text-gray-700">Days</span>
//           </div>
//         </div>

//         <div className="grid grid-cols-3 gap-4 items-center mb-4">
//           <label className="text-sm font-medium text-gray-700">Charge Type</label>
//           <div className="col-span-2 relative">
//             <select
//               value={chargeType}
//               onChange={(e) => setChargeType(e.target.value)}
//               className="w-full appearance-none border-b border-gray-300 px-3 py-2 bg-white text-gray-800 focus:outline-none"
//             >
//               <option value="" disabled hidden></option>
//               <option value="order_value_rate">Order Value Rate</option>
//               <option value="flat_rate">Flat Rate</option>
//             </select>
//             <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
//               <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
//               </svg>
//             </div>
//           </div>
//         </div>

//         {chargeType === 'order_value_rate' && (
//           <div className="grid grid-cols-2 gap-4">
//             <div>
//               <div className="flex items-center gap-8">
//                 <div className="flex items-center gap-2 relative">
//                   <span className="text-sm text-gray-700 whitespace-nowrap">Order Value (CA$)</span>
//                   <div className="relative w-32">
//                     <div className="h-px bg-gray-400 w-full"></div>
//                     <input
//                       type="text"
//                       value={orderValue}
//                       onChange={(e) => setOrderValue(e.target.value)}
//                       placeholder="0.0"
//                       className="absolute -top-5 left-0 w-full text-center text-sm text-gray-800 bg-transparent outline-none placeholder-gray-400"
//                     />
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-2 relative">
//                   <span className="text-sm text-gray-700 whitespace-nowrap">Charges (CA$)</span>
//                   <div className="relative w-32">
//                     <div className="h-px bg-gray-400 w-full"></div>
//                     <input
//                       type="text"
//                       value={charges}
//                       onChange={(e) => setCharges(e.target.value)}
//                       placeholder="0.0"
//                       className="absolute -top-5 left-0 w-full text-center text-sm text-gray-800 bg-transparent outline-none placeholder-gray-400"
//                     />
//                   </div>
//                   <span
//                     className="ml-2 text-sm bg-gray-200 text-gray-700 px-3 py-1 rounded cursor-pointer"
//                     onClick={handleAddClick}
//                   >
//                     Add
//                   </span>
//                 </div>
//               </div>

//               {chargeList.length > 0 && (
//                 <div className="mt-6 space-y-2">
//                   {chargeList.map((item, index) => (
//                     <div key={index} className="grid grid-cols-2 gap-4 text-sm text-gray-800">
//                       <div>{`Charge value (CA$): ${item.orderValue}`}</div>
//                       <div className="ml-40 inline-block">{`Charges (CA$): ${item.charges}`}</div>
//                     </div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         )}

//         {/* Flat Rate Input */}
//         {chargeType === 'flat_rate' && (
//           <div className="grid grid-cols-3 gap-4 items-center">
//             <label className="text-sm font-medium text-gray-700">Flat Rate Charge (CA$)</label>
//             <input
//               type="text"
//               value={flatRateCharge}
//               onChange={(e) => setFlatRateCharge(e.target.value)}
//               placeholder="0.0"
//               className="col-span-2 border-b border-gray-300 px-3 py-2 w-full focus:outline-none"
//             />
//           </div>
//         )}
//       </form>
//     </div>
//         ),
//   },
// ];


//     //grid data
//     const [head, setHead] = useState<GridColumn[]>([
//         {
//             title: "Code",
//             slector: "CODE",
//             Wid: 270,
//             customComp:EditShippingCode,
//            Modal:ShippingConRightDrawer,
//            Drawer: ShippingConfigActivityLog,
        

//         },
//         {
//             title: "Name",
//             slector: "DESCRIPTION",
//             Wid: 270,
//             Status: "",
//             filter: "checkFilter",
//             // checkFilterOptions: ["NEW"],
//             customComp:EditShippingConName
//         },

//         {
//             title: "Ship Days From",
//             slector: "SHIPPING_TIME",
//             Wid: 150,
//             Status: "",
//             filter: "checkFilter",
//             customComp:EditShippingDaysFrom
           
//             // checkFilterOptions: ["NEW"],
//         },

//         {
//             title: "Ship Days Upto",
//             slector: "SHIPPING_DAYS",
//             Wid: 150,
//             Status: "",
//             filter: "checkFilter",
//             checkFilterOptions: ["NEW"],
//             customComp:EditShippingDayUpto
//         },
//         {
//             title: "Charge Type",
//             slector: "CHARGE_TYPE",
//             Wid: 150,
//             Status: "",
//             filter: "checkFilter",
//             checkFilterOptions: ["NEW"],
//             customComp: EditchargeType
//         },
//         {
//             title: "Status",
//             slector: "",
//             Wid: 150,
//             Status: ShippConStatus,
//             // filter: "checkFilter",
//           //  checkFilterOptions: ["NEW"],
          
//         },
//     ])

//     const filterTabs = {
//         actionBtn: {
//           // option: option,
//           // label: "New",
//           // icon: IoIosAdd,
//           // onClick: () => {
//           //   // dispatch(setNewPromoModal());
//           // },
//         },
    
//         filter: {
//           handleFilter: () => {},
//           // FilterComp: PromotionFilter,
//         },
//         // navigatorShow :  false ,
//         sortShow: false,
//         // hideShow : false ,
    
//         filterShow: false,
//         //  search :{
//         //   searchShow : false
//         //  }
//         //  filterTool : false
//       };
    
//       const tabsmains = [
//         {
//           icon: <GoHome />,
//           label: "Details",
//           Gridcontent: {
//             gridArr: gridArrP,
//             setGridArr: setGridArrP,
//             handleApi: aPIProp.PromotionApiData,
//             defColmn: head,
//             setDefColmn: setHead,
//             filterTabs: filterTabs,
//             refresh: refresh,
//             setRefresh: setRefresh,
//             // toolBar : false
//           },
//         },
//       ];


//     const ModalTabs = [
//         {
//             icon: <GoHome />,
//             label: "Details",
//         },
//     ];



    

//     //functions;
//     const handleCloseDrawer = () => {
//         dispatch(closeDrawer());
//       };


//       const handleGetPartDetList = (data: ApiResponse) => {
//         const results = data.Result?.Results || [];
//         setData(results);
//         const dataInActive = results.filter((item) => {
//           return item.ACTIVE_FLAG === "N";
//         });
//         const dataActive = results.filter((item) => {
//           return item.ACTIVE_FLAG === "Y";
//         });
    
//         setActiveData(dataActive);
//         setInactiveData(dataInActive);
//       };

//       const onRefreshHandle = () => {
//         setRefresh(true);
//       };
//       const onRefresh = {
//         onRefreshHandle: onRefreshHandle,
//       };


//       const exportProps = {
//         fileName: "",
//         fileExtension: "xls",
//         data: data,
//       };
    

//       const colapsfunc = () => {
//         if (colaps && !colapsComp) {
//           setColaps(false);
//           setColapsComp(true);
//         } else {
//           setColaps(!colaps);
//         }
//       };
//       const colapsfuncComp = () => {
//         if (!colaps && colapsComp) {
//           setColaps(true);
//           setColapsComp(false);
//         } else {
//           setColapsComp(!colapsComp);
//         }
//       };
//       const selectedRow = (index: number, data: ShippingCarrier) => {};
    
//       const handleCheckboxChange = (rowI: number, rowData: ShippingCarrier | "all") => {
//         if (rowData == "all" && checkedAll == false) {
//           setCheckedAll(true);
//           const arr =
//             data?.map((SData, i) => ({
//               rowI: i,
//               rowData: SData,
//             })) || [];
//           setCheckedItems(arr);
//         } else if (rowData == "all" && checkedAll == true) {
//           setCheckedAll(false);
//           setCheckedItems([]);
//         } else if (typeof rowData !== "string") {
//           if (checked(rowI, rowData)) {
//             setCheckedItems(checkedItems.filter((item) => item.rowI !== rowI && item.rowData !== rowData));
//           } else {
//             setCheckedItems([...checkedItems, { rowI, rowData }]);
//           }
//         }
//       };
    

    
//   const checked = (rowI: number, rowData: ShippingCarrier) => {
//     return checkedItems.some(
//       (item) => item.rowI === rowI && item.rowData === rowData
//     );
//   };        



//   //useEffect
//   useEffect(() => {
//     setRefresh(true);
//     if (refreshing && activeData) {
//       dispatch(setInputData(activeData));
//     }
//     // dispatch(setRefreshing(false));
//   }, [refreshing]);
//   // for token
//   useEffect(() => {
//     const Token =
//       typeof localStorage !== "undefined"
//         ? localStorage.getItem("tokenSession")
//         : null;
//     setAccessToken(Token);
//   }, []);


//     // useEffect(() => {
//     //     if (compRowA.length > 0) {
//     //         const container = containerRef?.current;
//     //         const handleOverflowChange = (entries) => {
//     //             setScrollChange((pre) => pre + 1);
//     //         };
//     //         const resizeObserver = new ResizeObserver(handleOverflowChange);
//     //         resizeObserver?.observe(container);

//     //         return () => {
//     //             resizeObserver?.disconnect();
//     //         };
//     //     }
//     // }, [compRowA]);


//    // for grid Array
//   useEffect(() => {
//     const gridArr: GridItem[] = [
//       {
//         colmnList: {
//           colmn: head,
//           setColmn: setHead,
//         },

//         title: {
//           GridTitle: "Active",
//           GridColor: "#4ade80",
//         },
//         data: {
//           Griddata: data,
//         },
//         colapsList: {
//           GridColaps: true,
//           colaps: colaps,
//           setColaps: setColaps,
//           colapsfunc: colapsfunc,
//         },
//         footerComp: {
//           addFooterComp: false,
//           addFooterSubComp: false,
//           //   GriddFooterAdd: NewProdCategory,
//         },
//         checkBox: {
//           selectedRow: selectedRow,
//           checked: checked,
//           handleCheckboxChange: handleCheckboxChange,
//         },

//         ref: activeGridRef,
//         fixHight: false,
//       },
//       {
//         colmnList: {
//           colmn: head,
//           setColmn: setHead,
//         },

//         title: {
//           GridTitle: "Inactive",
//           GridColor: "#F87171",
//         },
//         data: {
//           Griddata: data,
//         },
//         colapsList: {
//           GridColaps: false,
//           colaps: colaps,
//           setColaps: setColaps,
//           colapsfunc: colapsfunc,
//         },
//         footerComp: {
//           addFooterComp: true,
//           addFooterSubComp: false,
//         },
//         checkBox: {
//           selectedRow: selectedRow,
//           checked: checked,
//           handleCheckboxChange: handleCheckboxChange,
//         },

//         ref: InactiveGridRef,
//         fixHight: false,
//       },
//     ];
//     setGridArrP(gridArr);
//   }, [data, colaps, colapsComp, head]);

// //Payloads
// const payload = {
//     data: {
   
//     RNUM_FROM:1,
//       RNUM_TO:25,
//       SEARCH: "",
//       ORDER: "DESC",
//       ACTIVE_FLAG: "",
     
//     },
//     action: "AdministrationWeb",
//     method: "GetAdmShipCarrierDetailList",
//     username: "sales",
//     type: "rpc",
//     tid: "144",
//   };





//   // for api
//   useEffect(() => {
//     let apiData = {
//       PromotionApiData: [
//         {
//           api: Administration.GetAdmShipCarrierDetailList,
//           method:"POST",
//           payload: payload,
//           func: handleGetPartDetList,
//           token: accessToken,
//           title: "Active",
//         },
//       ],
//     };

//     setAPIProp(apiData);
//     console.log(apiData,"apidata");
    
//   }, [accessToken]);
//   // for multi scrollbar
//   useEffect(() => {
//     if (data && data.length > 0)  {
//       const container = containerRef?.current;
//       const handleOverflowChange = (entries: any) => {
//         setScrollChange((pre) => pre + 1);
//       };
//       const resizeObserver = new ResizeObserver(handleOverflowChange);
//       resizeObserver?.observe(container!);
//       return () => {
//         resizeObserver?.disconnect();
//       };
//     }
//   }, [data]);





//     return (


//         <div className="w-full  h-fit  flex flex-col overflow-auto pb-5">
//             {loading == true && <Loading />}
//             <div ref={containerRef}>
//                 <MainTabsGrid
//                     tabs={tabsmains}
//                     addButton={true}
//                     onRefresh={onRefresh}
//                     exportProps={exportProps}
//                     refArray={[activeGridRef, InactiveGridRef]}
//                 // scroll={scrollChange}
//                 // GriddFooterAdd={ TaxAdd}


//                 />
//             </div>
//             <RightDrawer
//         isOpen={activityDrawer}
//         onClose={handleCloseDrawer}
//         heading={formIndex?.CODE}
//         tabs={Drawertabs}
//       />
//         </div>

//     )
// }
// export default ShippingconfigBody
"use client";
import React, { useState, useRef, useEffect } from "react";
import { GrHomeRounded } from "react-icons/gr";
import { Administration } from '../../../../../../components/misc/pureComponents/constants/apiConstant';
import Loading from '../../../../../../components/misc/loader/loading';
import MainTabsGrid from '../../../../../../components/misc/bindComponent/MainTabsGrid';
import { GoHome } from 'react-icons/go';
import ActivityLog from '../../../../../../components/misc/globalComponents/activitylog/ActivityLog';
import RightDrawer from '../../../../../../components/misc/pureComponents/rightdrawer/RightDrawer';
import { useDispatch,useSelector } from 'react-redux';
import { closeDrawer,setInputData,setFormIndex,setRefreshing } from '../_redux/ShipingConfigSlice';
import ShippingConRightDrawer from "./customcomponents/ShippingConRightDrawer";
import ShippingConfigActivityLog from "./customcomponents/ShippingConfigActivityLog";
import ShippConStatus from "./customcomponents/ShippingConStatus";
import EditShippingConName from "./customcomponents/InlineEditingConName";
import EditShippingDaysFrom from "./customcomponents/InlineEditingShipFrom";
import EditShippingDayUpto from "./customcomponents/InlineEditingShipUpto";
import EditchargeType from "./customcomponents/InlineEditingCargetype";
import EditShippingCode from "./customcomponents/InlineEditingCode"

// Single shipping carrier row
export interface ShippingCarrier {
  CODE: string;
  DESCRIPTION: string;
  SHIPPING_TIME: string;
  SHIPPING_DAYS: string;
  CHARGE_TYPE: string;
  ACTIVE_FLAG: "Y" | "N";
  [key: string]: any; // for any extra fields
}

// API response structure
export interface ApiResponse {
  Result?: {
    Results?: ShippingCarrier[];
  };
  [key: string]: any;
}
interface FormIndex {
  CODE?: string;
  DESCRIPTION?: string;
  SHIPPING_TIME?: string;
  CHARGE_TYPE?: 'order_value_rate' | 'flat_rate' | string;
}

interface ShippingFormProps {
  formIndex: FormIndex;
}

// Grid column definition
export interface GridColumn {
  title: string;
  slector: string;
  Wid: number;
  Status?: any;
  filter?: string;
  checkFilterOptions?: string[];
  customComp?: React.ComponentType<any>;
  Modal?: React.ComponentType<any>;
  Drawer?: React.ComponentType<any>;
}

// Grid item definition
export interface GridItem {
  colmnList: {
    colmn: GridColumn[];
    setColmn: React.Dispatch<React.SetStateAction<GridColumn[]>>;
  };
  title: {
    GridTitle: string;
    GridColor: string;
  };
  data: {
    Griddata: ShippingCarrier[] | undefined;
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
    selectedRow: (index: number, data: ShippingCarrier) => void;
    checked: (rowI: number, rowData: ShippingCarrier) => boolean;
    handleCheckboxChange: (rowI: number, rowData: ShippingCarrier | 'all') => void;
  };
  ref: React.RefObject<any>;
  fixHight: boolean;
}

function ShippingconfigBody() {

    const [loading, setLoading] = useState<boolean>(false);
    const [compRowA, setCompRowA] = useState<ShippingCarrier[]>([]);
    // const InactiveGridRef = useRef(null);
    const [refresh, setRefresh] = useState<boolean>();
    const [gridArr, setGridArr] = useState<any>();
    const [accessToken, setAccessToken] = useState<string | null>();
    const [scrollChange, setScrollChange] = useState<number>(1)
    const [colaps, setColaps] = useState<boolean>(false);
  const [colapsComp, setColapsComp] = useState<boolean>(false);
    const [activeData, setActiveData] = useState<ShippingCarrier[]>();
    const [inactiveData, setInactiveData] = useState<ShippingCarrier[]>();
    let [aPIProp, setAPIProp] = useState<any>([]);
    let [gridArrP, setGridArrP] = useState<GridItem[]>();
    let [subData, setSubData] = useState<any[]>([]);
    const [data, setData] = useState<ShippingCarrier[]>(() => {
      if (typeof window !== "undefined") {
        const saved = localStorage.getItem('shippingGridData');
        if (saved) {
          try {
            return JSON.parse(saved) as ShippingCarrier[];
          } catch {
            return [];
          }
        }
      }
      return [];
    });    const [code, setCode] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [shippingStart, setShippingStart] = useState<string>('');
  const [shippingEnd, setShippingEnd] = useState<string>('');
  const [chargeType, setChargeType] = useState<FormIndex['CHARGE_TYPE']>('');
  const [isActive, setIsActive] = useState<boolean>(true);
  const [orderValue, setOrderValue] = useState<string>('');
  const [charges, setCharges] = useState<string>('');
  const [flatRateCharge, setFlatRateCharge] = useState<string>(''); // Flat rate charge
  const [chargeList, setChargeList] = useState<{ orderValue: string; charges: string }[]>([]);

   
    const [checkedItems, setCheckedItems] = useState<{ rowI: number; rowData: ShippingCarrier }[]>([]);
    const [checkedAll, setCheckedAll] = useState<boolean>(false);
   

    //useSelectors
  const refreshing = useSelector((state: any) => state.shippingConfigSlice.refreshing);
  const formIndex = useSelector((state: any) => state.shippingConfigSlice.formIndex)
  const activityDrawer = useSelector ((state: any) => state.shippingConfigSlice.activityDrawer) ;
    //   Refs
  const containerRef = useRef<HTMLDivElement>(null);
  const activeGridRef = useRef<any>(null);
  const InactiveGridRef = useRef<any>(null);
  const dispatch = useDispatch();
  const auditLogs = [
    { date: '', message: '', userName: '' },
    // ... more logs ...
];


useEffect(() => {
  setCode(formIndex?.CODE || '');
  setDescription(formIndex?.DESCRIPTION || '');
  const shipping = formIndex?.SHIPPING_TIME?.split('-') || ['', ''];
  setShippingStart(shipping[0]);
  setShippingEnd(shipping[1]);
  setChargeType(formIndex?.CHARGE_TYPE || '');
}, [formIndex]);

const handleAddClick = () => {
  if (orderValue && charges) {
    setChargeList((prevList) => [...prevList, { orderValue, charges }]);
    setOrderValue('');
    setCharges('');
  }
};

const handleApplyClick = () => {
  // Compose the SHIPPING_TIME string
  const shippingTime = shippingStart && shippingEnd ? `${shippingStart}-${shippingEnd}` : shippingStart || shippingEnd;
  // Compose the new row object
  const newRow: ShippingCarrier = {
    CODE: code,
    DESCRIPTION: description,
    SHIPPING_TIME: shippingTime,
    SHIPPING_DAYS: shippingEnd,
    CHARGE_TYPE: chargeType || '',
    ACTIVE_FLAG: isActive ? 'Y' : 'N',
    // Add any other fields as needed
  };
  // Add the new row to the data array
  setData(prev => [...(prev || []), newRow]);
  // Optionally clear the form fields
  setCode('');
  setDescription('');
  setShippingStart('');
  setShippingEnd('');
  setChargeType('');
  setIsActive(true);
  setOrderValue('');
  setCharges('');
  setFlatRateCharge('');
  setChargeList([]);
};

   //Arrays
   const Drawertabs = [
    {
      label: "Audit log",
      icon: <GrHomeRounded className="text-customIcon text-[14px]" />,
      content: <ActivityLog payloadid={formIndex?.SHIP_CARIER_ID} />,
    },

  {
    label: "Detail",
    content: (
<div className="p-6 max-w-xl mt-8 w-full flex flex-col rounded-lg">
   {/* Apply Button */}
   <div className="flex justify-start mb-6">
          <button
            type="button"
            onClick={handleApplyClick}
            className="bg-blue-600 text-white py-2 px-6 rounded-lg focus:outline-none hover:bg-blue-700"
          >
            Apply
          </button>
        </div>

      {/* Active toggle */}
      <div className="flex justify-end ml-60 w-full -mb-10">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-gray-700">Active</span>
          <label className="inline-flex items-end cursor-pointer">
            <input
              type="checkbox"
              className="sr-only peer"
              checked={isActive}
              onChange={() => setIsActive(!isActive)}
            />
            <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 rounded-full peer peer-checked:bg-blue-600 relative transition-all duration-300">
              <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full shadow-md transition-transform duration-300 transform peer-checked:translate-x-5"></div>
            </div>
          </label>
        </div>
      </div>

      <form className="w-full space-y-6">
        {/* Code */}
        <div className="grid grid-cols-3 gap-4 items-center">
          <label className="text-sm font-medium text-gray-700">Code</label>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="col-span-2 bg-gray-200 border border-gray-300 rounded-md px-3 py-2 w-full focus:outline-none"
          />
        </div>

        {/* Description */}
        <div className="grid grid-cols-3 gap-4 items-center">
          <label className="text-sm font-medium text-gray-700">Name</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="col-span-2 border-b border-gray-300 px-3 py-2 w-full focus:outline-none"
          />
        </div>

        {/* Shipping Time */}
        <div className="grid grid-cols-3 gap-4 items-center">
          <label className="text-sm font-medium text-gray-700">Shipping Time</label>
          <div className="col-span-2 flex items-center gap-2">
            <input
              type="text"
              value={shippingStart}
              onChange={(e) => setShippingStart(e.target.value)}
              className="w-16 border-b text-center py-1 focus:outline-none"
            />
            <span className="text-sm text-gray-700">Days</span>
            <span className="text-sm text-gray-700">Up to</span>
            <input
              type="text"
              value={shippingEnd}
              onChange={(e) => setShippingEnd(e.target.value)}
              className="w-16 border-b text-center py-1 focus:outline-none"
            />
            <span className="text-sm text-gray-700">Days</span>
          </div>
        </div>

        {/* Charge Type */}
        <div className="grid grid-cols-3 gap-4 items-center mb-4">
          <label className="text-sm font-medium text-gray-700">Charge Type</label>
          <div className="col-span-2 relative">
            <select
              value={chargeType}
              onChange={(e) => setChargeType(e.target.value)}
              className="w-full appearance-none border-b border-gray-300 px-3 py-2 bg-white text-gray-800 focus:outline-none"
            >
              <option value="" disabled hidden></option>
              <option value="order_value_rate">Order Value Rate</option>
              <option value="flat_rate">Flat Rate</option>
            </select>
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 pointer-events-none">
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Order Value Rate Inputs */}
        {chargeType === 'order_value_rate' && (
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2 relative">
                  <span className="text-sm text-gray-700 whitespace-nowrap">Order Value (CA$)</span>
                  <div className="relative w-32">
                    <div className="h-px bg-gray-400 w-full"></div>
                    <input
                      type="text"
                      value={orderValue}
                      onChange={(e) => setOrderValue(e.target.value)}
                      placeholder="0.0"
                      className="absolute -top-5 left-0 w-full text-center text-sm text-gray-800 bg-transparent outline-none placeholder-gray-400"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 relative">
                  <span className="text-sm text-gray-700 whitespace-nowrap">Charges (CA$)</span>
                  <div className="relative w-32">
                    <div className="h-px bg-gray-400 w-full"></div>
                    <input
                      type="text"
                      value={charges}
                      onChange={(e) => setCharges(e.target.value)}
                      placeholder="0.0"
                      className="absolute -top-5 left-0 w-full text-center text-sm text-gray-800 bg-transparent outline-none placeholder-gray-400"
                    />
                  </div>
                  <span
                    className="ml-2 text-sm bg-gray-200 text-gray-700 px-3 py-1 rounded cursor-pointer"
                    onClick={handleAddClick}
                  >
                    Add
                  </span>
                </div>
              </div>

              {chargeList.length > 0 && (
                <div className="mt-6 space-y-2">
                  {chargeList.map((item, index) => (
                    <div key={index} className="grid grid-cols-2 gap-4 text-sm text-gray-800">
                      <div>{`Charge value (CA$): ${item.orderValue}`}</div>
                      <div className="ml-40 inline-block">{`Charges (CA$): ${item.charges}`}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Flat Rate Input */}
        {chargeType === 'flat_rate' && (
          <div className="grid grid-cols-3 gap-4 items-center">
            <label className="text-sm font-medium text-gray-700">Flat Rate Charge (CA$)</label>
            <input
              type="text"
              value={flatRateCharge}
              onChange={(e) => setFlatRateCharge(e.target.value)}
              placeholder="0.0"
              className="col-span-2 border-b border-gray-300 px-3 py-2 w-full focus:outline-none"
            />
          </div>
        )}
      </form>
    </div>
        ),
  },
];


    //grid data
    const [head, setHead] = useState<GridColumn[]>([
        {
            title: "Code",
            slector: "CODE",
            Wid: 270,
            customComp:EditShippingCode,
           Modal:ShippingConRightDrawer,
           Drawer: ShippingConfigActivityLog,
        

        },
        {
            title: "Name",
            slector: "DESCRIPTION",
            Wid: 270,
            Status: "",
            filter: "checkFilter",
            // checkFilterOptions: ["NEW"],
            customComp:EditShippingConName
        },

        {
            title: "Ship Days From",
            slector: "SHIPPING_TIME",
            Wid: 150,
            Status: "",
            filter: "checkFilter",
            customComp:EditShippingDaysFrom
           
            // checkFilterOptions: ["NEW"],
        },

        {
            title: "Ship Days Upto",
            slector: "SHIPPING_DAYS",
            Wid: 150,
            Status: "",
            filter: "checkFilter",
            checkFilterOptions: ["NEW"],
            customComp:EditShippingDayUpto
        },
        {
            title: "Charge Type",
            slector: "CHARGE_TYPE",
            Wid: 150,
            Status: "",
            filter: "checkFilter",
            checkFilterOptions: ["NEW"],
            customComp: EditchargeType
        },
        {
            title: "Status",
            slector: "",
            Wid: 150,
            Status: ShippConStatus,
            // filter: "checkFilter",
          //  checkFilterOptions: ["NEW"],
          
        },
    ])

    const filterTabs = {
        actionBtn: {
          // option: option,
          // label: "New",
          // icon: IoIosAdd,
          // onClick: () => {
          //   // dispatch(setNewPromoModal());
          // },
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
      };
    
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
      ];


    const ModalTabs = [
        {
            icon: <GoHome />,
            label: "Details",
        },
    ];



    

    //functions;
    const handleCloseDrawer = () => {
        dispatch(closeDrawer());
      };


      const handleGetPartDetList = (data: ApiResponse) => {
        const results = data.Result?.Results || [];
        setData(prev => (prev.length === 0 ? results : prev));
        const dataInActive = results.filter((item) => {
          return item.ACTIVE_FLAG === "N";
        });
        const dataActive = results.filter((item) => {
          return item.ACTIVE_FLAG === "Y";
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
      const selectedRow = (index: number, data: ShippingCarrier) => {};
    
      const handleCheckboxChange = (rowI: number, rowData: ShippingCarrier | "all") => {
        if (rowData == "all" && checkedAll == false) {
          setCheckedAll(true);
          const arr =
            data?.map((SData, i) => ({
              rowI: i,
              rowData: SData,
            })) || [];
          setCheckedItems(arr);
        } else if (rowData == "all" && checkedAll == true) {
          setCheckedAll(false);
          setCheckedItems([]);
        } else if (typeof rowData !== "string") {
          if (checked(rowI, rowData)) {
            setCheckedItems(checkedItems.filter((item) => item.rowI !== rowI && item.rowData !== rowData));
          } else {
            setCheckedItems([...checkedItems, { rowI, rowData }]);
          }
        }
      };
    

    
  const checked = (rowI: number, rowData: ShippingCarrier) => {
    return checkedItems.some(
      (item) => item.rowI === rowI && item.rowData === rowData
    );
  };        



  //useEffect
  useEffect(() => {
    setRefresh(true);
    if (refreshing && activeData) {
      dispatch(setInputData(activeData));
    }
    // dispatch(setRefreshing(false));
  }, [refreshing]);
  // for token
  useEffect(() => {
    const Token =
      typeof localStorage !== "undefined"
        ? localStorage.getItem("tokenSession")
        : null;
    setAccessToken(Token);
  }, []);


    // useEffect(() => {
    //     if (compRowA.length > 0) {
    //         const container = containerRef?.current;
    //         const handleOverflowChange = (entries) => {
    //             setScrollChange((pre) => pre + 1);
    //         };
    //         const resizeObserver = new ResizeObserver(handleOverflowChange);
    //         resizeObserver?.observe(container);

    //         return () => {
    //             resizeObserver?.disconnect();
    //         };
    //     }
    // }, [compRowA]);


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
          Griddata: data,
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
          Griddata: data,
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
  }, [data, colaps, colapsComp, head]);

//Payloads
const payload = {
    data: {
   
    RNUM_FROM:1,
      RNUM_TO:25,
      SEARCH: "",
      ORDER: "DESC",
      ACTIVE_FLAG: "",
     
    },
    action: "AdministrationWeb",
    method: "GetAdmShipCarrierDetailList",
    username: "sales",
    type: "rpc",
    tid: "144",
  };





  // for api
  useEffect(() => {
    let apiData = {
      PromotionApiData: [
        {
          api: Administration.GetAdmShipCarrierDetailList,
          method:"POST",
          payload: payload,
          func: handleGetPartDetList,
          token: accessToken,
          title: "Active",
        },
      ],
    };

    setAPIProp(apiData);
    console.log(apiData,"apidata");
    
  }, [accessToken]);
  // for multi scrollbar
  useEffect(() => {
    if (data && data.length > 0)  {
      const container = containerRef?.current;
      const handleOverflowChange = (entries: any) => {
        setScrollChange((pre) => pre + 1);
      };
      const resizeObserver = new ResizeObserver(handleOverflowChange);
      resizeObserver?.observe(container!);
      return () => {
        resizeObserver?.disconnect();
      };
    }
  }, [data]);

// Add effect to persist data to localStorage on change
useEffect(() => {
  if (typeof window !== "undefined") {
    localStorage.setItem('shippingGridData', JSON.stringify(data));
  }
}, [data]);





    return (


        <div className="w-full  h-fit  flex flex-col overflow-auto pb-5">
            {loading == true && <Loading />}
            <div ref={containerRef}>
                <MainTabsGrid
                    tabs={tabsmains}
                    addButton={true}
                    onRefresh={onRefresh}
                    exportProps={exportProps}
                    refArray={[activeGridRef, InactiveGridRef]}
                // scroll={scrollChange}
                // GriddFooterAdd={ TaxAdd}


                />
            </div>
            <RightDrawer
        isOpen={activityDrawer}
        onClose={handleCloseDrawer}
        heading={formIndex?.CODE}
        tabs={Drawertabs}
      />
        </div>

    )
}
export default ShippingconfigBody