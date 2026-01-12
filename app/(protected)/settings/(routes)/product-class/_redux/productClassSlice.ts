import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ProductClassState {
  refreshing: boolean;
  activityDrawer: boolean;
  formIndex: any; // Replace `any` with a proper type like `ProductClass` if available
  inputData: any[]; // Replace `any[]` with a more specific type if known
}

const initialState: ProductClassState = {
  refreshing: false,
  activityDrawer: false,
  formIndex: null,
  inputData: [],
};

const productClassSlice = createSlice({
  name: "productClassSlice",
  initialState,
  reducers: {
    setRefreshing(state, action: PayloadAction<boolean>) {
      state.refreshing = action.payload;
    },
    setInputData(state, action: PayloadAction<any[]>) {
      state.inputData = action.payload;
    },
    setFormIndex(state, action: PayloadAction<any>) {
      state.formIndex = action.payload;
      state.activityDrawer = true;
    },
    closeDrawer(state) {
      state.formIndex = null;
      state.activityDrawer = false;
    },
  },
});

// export const { setRefreshing, setFormIndex, setInputData, closeDrawer } =
//   productClassSlice.actions;

// export default productClassSlice.reducer;

export default productClassSlice;

export const { setRefreshing, setFormIndex, setInputData, closeDrawer } =
  productClassSlice.actions;




// import { createSlice } from "@reduxjs/toolkit";

// const productClassSlice = createSlice({
//   name: "productClassSlice",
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

// export default productClassSlice;

// export const { setRefreshing, setFormIndex, setInputData, closeDrawer } =
//   productClassSlice.actions;
