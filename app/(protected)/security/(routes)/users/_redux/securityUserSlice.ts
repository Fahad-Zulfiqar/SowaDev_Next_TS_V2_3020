import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { UserSliceState } from "../types/userTypes";


const initialState: UserSliceState = {
    mainLoader: false,

    Refresh: false,
    userList: [],
    CsvData: [],
    isModal: false,
    formIndex: null,
    checkedItems: [],
    isDrawr: false,
}

const UserSlice = createSlice({
    name: 'UserSlice',
    initialState,
    reducers: {
        loaderToggle(state, action: PayloadAction<boolean>) {
            state.mainLoader = action.payload;
        },
        userList(state, action: PayloadAction<any[]>) {
            state.userList = action.payload;

            // const option = action.payload.map((data) => ({
            //     value: data.PAR_ID,  // directly assign values to the object
            //     label: data.PAR_CODE,
            // }));
        },
        setCSvData(state, action: PayloadAction<any>) {
            // console.log('setCsvData', action.payload);
            state.CsvData = action.payload;
        },
        openForm(state, action) {
            state.formIndex = action.payload;
            state.isModal = true;
        },
        cleanCheckItems(state, action) {
            state.checkedItems = [];
            state.isModal = false;
        },
        setRefresh(state, action) {
            state.Refresh = action.payload;

        },
        openDrawr(state, action) {
            state.isDrawr = action.payload;
        },
    }
})

export default UserSlice

export const { loaderToggle, userList, setCSvData, openForm, cleanCheckItems, setRefresh,openDrawr } = UserSlice.actions