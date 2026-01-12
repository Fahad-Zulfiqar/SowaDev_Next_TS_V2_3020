import { createSlice } from "@reduxjs/toolkit";

const productGroupsSlice = createSlice({
  name: "productGroupsSlice",
  initialState: {
    refreshing: false,
    activityDrawer: false,
    formIndex: null,
    inputData: [],
  },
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

export default productGroupsSlice;

export const { setRefreshing, setFormIndex, setInputData, closeDrawer } =
  productGroupsSlice.actions;
