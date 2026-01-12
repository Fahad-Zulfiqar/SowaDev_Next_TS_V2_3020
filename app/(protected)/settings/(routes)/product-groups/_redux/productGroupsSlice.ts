import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ProductGroupsState {
  refreshing: boolean;
  activityDrawer: boolean;
  formIndex: number | string | null;
  inputData: any[]; // You can replace `any` with a proper type/interface for your input data
}

const initialState: ProductGroupsState = {
  refreshing: false,
  activityDrawer: false,
  formIndex: null,
  inputData: [],
};

const productGroupsSlice = createSlice({
  name: "productGroupsSlice",
  initialState,
  reducers: {
    setRefreshing(state, action: PayloadAction<boolean>) {
      state.refreshing = action.payload;
    },
    setInputData(state, action: PayloadAction<any[]>) {
      state.inputData = action.payload;
    },
    setFormIndex(state, action: PayloadAction<number | string>) {
      state.formIndex = action.payload;
      state.activityDrawer = true;
    },
    closeDrawer(state) {
      state.formIndex = null;
      state.activityDrawer = false;
    },
  },
});

export default productGroupsSlice;

export const { setRefreshing, setFormIndex, setInputData, closeDrawer } =
  productGroupsSlice.actions;






// import { createSlice } from "@reduxjs/toolkit";

// const productGroupsSlice = createSlice({
//   name: "productGroupsSlice",
//   initialState: {
//     refreshing: false,
//     activityDrawer: false,
//     formIndex: null,
//     inputData: [],
//   },
//   reducers: {
//     setRefreshing(state, action) {
//       state.refreshing = action.payload;
//     },
//     setInputData(state, action) {
//       state.inputData = action.payload;
//     },
//     setFormIndex(state, action) {
//       state.formIndex = action.payload;
//       state.activityDrawer = true;
//     },
//     closeDrawer(state, action) {
//       state.formIndex = null;
//       state.activityDrawer = false;
//     },
//   },
// });

// export default productGroupsSlice;

// export const { setRefreshing, setFormIndex, setInputData, closeDrawer } =
//   productGroupsSlice.actions;
