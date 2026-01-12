import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import {FileType, SupplierState} from '../types/supplier.types'




// Initial state with types
const initialState: SupplierState = {
  formIndex: null,
  venEditModal: false,
  venEditDetForm: [],
  newFormModal: false,
  files:[]
};

const supplierSlice = createSlice({
  name: "supplierSlice",
  initialState,
  reducers: {
    VenEditForm(state, action: PayloadAction<number | string>) {
      state.formIndex = action.payload;
      state.venEditModal = true;
    },
    setNewModal(state) {
      state.newFormModal = true;
    },
    closeModal(state) {
      state.newFormModal = false;
      state.venEditModal = false;
      state.formIndex = null;
      state.venEditDetForm = [];
    },
    setVenEditDetForm(state, action: PayloadAction<any[]>) {
      state.venEditDetForm = action.payload[0];
    },
    addFile(state, action: PayloadAction<FileType>) {
      state.files.push(action.payload);
    },
  },
});

export const {
  closeModal,
  VenEditForm,
  setVenEditDetForm,
  setNewModal,
  addFile
} = supplierSlice.actions;

export default supplierSlice;


// import { createSlice } from "@reduxjs/toolkit";

// let supplierSlice = createSlice({
//   name: "superlierSlice",
//   initialState: {
//     formIndex:null,
//     venEditModal:false,
//     venEditDetForm: [],
//    newFormModal:false,
   
//   },
//   reducers: {
//     VenEditForm(state, action) {
//       state.formIndex = action.payload;
//       state.venEditModal = true;
//     },
//     setNewModal (state, ation){
//       state.newFormModal = true
//     },
//     closeModal(state, action) {
 
//       state.newFormModal = false
//       state.venEditModal = false;
//       state.formIndex = null;
//       state.venEditDetForm = [];
//     },
//     setVenEditDetForm (state,action){
//       state.venEditDetForm = action.payload[0]
//     }
//   },
// });

// export const {
//   closeModal,
//   VenEditForm,
//   setVenEditDetForm,
//   setNewModal
// } = supplierSlice.actions;

// export default supplierSlice;
