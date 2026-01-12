import { createSlice } from "@reduxjs/toolkit";


const dashboardSlice = createSlice({
  name: "dashboardSlice",
  initialState: {
    dashboardPurgroTotal: [],
    purchaseList:[],
    saleList:[],
    saleReturn:[],
  },
  reducers: {
    setDashboardPurgroTotal : (state,action)=>{
        state.dashboardPurgroTotal = action.payload
       
    },
    setPurchaseList : (state,action)=>{
        state.purchaseList = action.payload
       
    },
    setSalesList : (state,action)=>{
        state.saleList = action.payload
       
    },
    setSalesReturnList : (state,action)=>{
        state.saleReturn = action.payload
    },
  },
});

export default dashboardSlice;

export const {setDashboardPurgroTotal,setPurchaseList,setSalesList,setSalesReturnList} =
  dashboardSlice.actions;

// import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// type DashboardState = {
//   dashboardPurgroTotal: any[]; // Replace 'any' with a more specific type if possible
//   purchaseList: any[];
//   saleList: any[];
//   saleReturn: any[];
// };

// const initialState: DashboardState = {
//   dashboardPurgroTotal: [],
//   purchaseList: [],
//   saleList: [],
//   saleReturn: [],
// };

// const dashboardSlice = createSlice({
//   name: "dashboardSlice",
//   initialState,
//   reducers: {
//     setDashboardPurgroTotal: (state, action: PayloadAction<any[]>) => {
//       state.dashboardPurgroTotal = action.payload;
//     },
//     setPurchaseList: (state, action: PayloadAction<any[]>) => {
//       state.purchaseList = action.payload;
//     },
//     setSalesList: (state, action: PayloadAction<any[]>) => {
//       state.saleList = action.payload;
//     },
//     setSalesReturnList: (state, action: PayloadAction<any[]>) => {
//       state.saleReturn = action.payload;
//     },
//   },
// });

// export default dashboardSlice.reducer;

// export const {
//   setDashboardPurgroTotal,
//   setPurchaseList,
//   setSalesList,
//   setSalesReturnList,
// } = dashboardSlice.actions;
