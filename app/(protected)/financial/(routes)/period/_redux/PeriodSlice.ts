import { createSlice } from "@reduxjs/toolkit";
import { PeriodState } from "../types/periodTypes";

const initialState: PeriodState = {
    refreshing: 0,
    IsModalOpen: false,
    activityDrawer: false,
    formIndex: null,
    updateSalePriority: false,
    editFormModal: false,
    newFormModal: false,
    htCodeFormData: []
};

const periodSlice = createSlice({
    name: "periodSlice",
    initialState,
    reducers: {
        setRefreshing(state, action) {
            state.refreshing += 1;
        },
        setFormIndex(state, action) {
            state.formIndex = action.payload;
            state.activityDrawer = true;
            state.IsModalOpen = true;
        },
        closeDrawer(state, action) {
            state.formIndex = null;
            state.activityDrawer = false
        },
        setUpdate(state, action) {
            state.updateSalePriority = action.payload
        },
        // setFormIndex(state, action) {
        //     state.formIndex = action.payload;
        //     state.editFormModal = true;
        // },
        
        setNewModal(state, ation) {
            state.newFormModal = true;
        },
        closeEditModal(state, action) {
            state.formIndex = null;
            state.editFormModal = false;
            state.newFormModal = false;
            state.htCodeFormData = [];
            state.IsModalOpen = false; 
        },
    },
});

export default periodSlice;

export const {
    setRefreshing,
    setFormIndex,
    closeDrawer,
    // onDataLoad,
    // setPayableReceivable,
    setUpdate,
    setNewModal,
    closeEditModal,
} = periodSlice.actions;
