import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface FormIndexType {
  [key: string]: any; // Replace with specific structure if known
}

interface ShippingConfigState {
  refreshing: boolean;
  activityDrawer: boolean;
  formIndex: FormIndexType | null;
  inputData: any[]; // Replace `any[]` with specific type if available
}

const initialState: ShippingConfigState = {
  refreshing: false,
  activityDrawer: false,
  formIndex: null,
  inputData: [],
};

const shippingConfigSlice = createSlice({
  name: "shippingConfigSlice",
  initialState,
  reducers: {
    setRefreshing(state, action: PayloadAction<boolean>) {
      state.refreshing = action.payload;
    },
    setInputData(state, action: PayloadAction<any[]>) {
      state.inputData = action.payload;
    },
    setFormIndex(state, action: PayloadAction<FormIndexType>) {
      state.formIndex = action.payload;
      state.activityDrawer = true;
    },
    closeDrawer(state) {
      state.formIndex = null;
      state.activityDrawer = false;
    },
  },
});

export default shippingConfigSlice;
export const { setFormIndex, setInputData, setRefreshing, closeDrawer } = shippingConfigSlice.actions;




// import { createSlice } from "@reduxjs/toolkit";

// const shippinfConfigSlice = createSlice({
//     name : "shippingConfigSlice",
//     initialState : {
//         refreshing: false,
//     activityDrawer: false,
//     formIndex: null,
//     inputData: [],

//     },
//     reducers:{
//         setRefreshing ( state,action){
//         state.refreshing = action.payload
//         },

//         setInputData(state,action){
//          state.inputData = action.payload
//         },
//         setFormIndex(state,action){
//             state.formIndex = action.payload
//             state.activityDrawer = true;
//         },
//         closeDrawer(state,action){
//             state.formIndex = null
//             state.activityDrawer = false
//         }

        
        
//     }
// })
// export default shippinfConfigSlice;

// export const {setFormIndex,setInputData,setRefreshing,closeDrawer} =shippinfConfigSlice.actions