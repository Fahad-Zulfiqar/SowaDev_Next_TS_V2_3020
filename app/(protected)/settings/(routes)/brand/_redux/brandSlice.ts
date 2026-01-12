import { createSlice } from "@reduxjs/toolkit";
import { BrandState } from "../types/brandTypes";

const initialState:BrandState= {
  refreshing: false,
  activityDrawer: false,
  formIndex: null,
  inputData: [],
}
const brandSlice = createSlice({
  name: "brandSlice",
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

export default brandSlice;

export const { setRefreshing, setFormIndex, setInputData, closeDrawer } =
  brandSlice.actions;
