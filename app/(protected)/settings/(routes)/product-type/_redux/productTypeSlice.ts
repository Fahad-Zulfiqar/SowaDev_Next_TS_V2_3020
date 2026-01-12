import { createSlice } from "@reduxjs/toolkit";
import { ProductTypeState } from "../types/productTypes";

const initialState: ProductTypeState = {
  refreshing: false,
  activityDrawer: false,
  formIndex: null,
  inputData: [],
};

const productTypeSlice = createSlice({
  name: "productTypeSlice",
  initialState,
  reducers: {
    setRefreshing(state, action) {
      state.refreshing = action.payload;
    },
    setInputData(state, action) {
      state.inputData = action.payload;
    },
    setFormIndex(state, action) {
      state.formIndex = action.payload;
      state.activityDrawer = true;
    },
    closeDrawer(state, action) {
      state.formIndex = null;
      state.activityDrawer = false;
    },
  },
});

export default productTypeSlice;

export const { setRefreshing, setFormIndex, setInputData, closeDrawer } =
  productTypeSlice.actions;
