import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// Define the type for the slice state
interface GlGroupState {
  refreshing: number;
  activityDrawer: boolean;
  formIndex: number | null;
  updateSalePriority: boolean;
}

// Initial state typed
const initialState: GlGroupState = {
  refreshing: 0,
  activityDrawer: false,
  formIndex: null,
  updateSalePriority: false,
};

const glGroupSlice = createSlice({
  name: "glGroupSlice",
  initialState,
  reducers: {
    setRefreshing(state) {
      state.refreshing += 1;
    },
    setFormIndex(state, action: PayloadAction<number | null>) {
      state.formIndex = action.payload;
      state.activityDrawer = true;
    },
    closeDrawer(state) {
      state.formIndex = null;
      state.activityDrawer = false;
    },
    setUpdate(state, action: PayloadAction<boolean>) {
      state.updateSalePriority = action.payload;
    },
  },
});

export default glGroupSlice;

// Export actions
export const {
  setRefreshing,
  setFormIndex,
  closeDrawer,
  setUpdate,
} = glGroupSlice.actions;
