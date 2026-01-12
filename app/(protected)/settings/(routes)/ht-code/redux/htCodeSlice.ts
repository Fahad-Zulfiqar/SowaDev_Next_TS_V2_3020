// import { createSlice } from "@reduxjs/toolkit";

// const htCodeSlice = createSlice({
//   name: "htCodeSlice",
//   initialState: {
//     // refreshing: false,
//     editFormModal: false,
//     newFormModal: false,
//     nextFocus: null,
//     htCodeFormData: [],
//     // formIndex: null,
//     inputData: [],
//     searchedData: [],
//         isHitApi: false,
//         refreshing: false,
//         ChatData: [],
//         editorData: "",
//         postLikes: [],
//         files: [],
//         pageCount: 25,
//         activityDrawer: false,
//         uow: false,
//         index: [],
//         closeModall: false,
//         count: 0,
//         countArray: [],
//         formIndex: [],
//         openModallForm: false,
//         uowHead: [],
//         uowMainGrid: [],
//         isObjectEqual: true,
//         formPayload: [],
//         Refresh: false,
//         enabled: true,
//         refArray: [],
//         defHead: [],
        
//   },
//   reducers: {
//     setRefreshing(state, action) {
//             state.refreshing = action.payload;
//             // console.log("refreshing redux", action.payload);
//           },
          
//           setFormPayload(state, action) {
//             state.formPayload = action.payload;
//           },
//           setObjectEqual(state, action) {
//             state.isObjectEqual = action.payload;
//           },
//           setIsHitApi(state, action) {
//             state.isHitApi = action.payload;
//             state.searchedData = [];
//           },
//           setSearchData(state, action) {
//             state.searchedData[0] = action.payload;
//           },
//           closeDrawer(state, action) {
//             state.formIndex = null;
//             state.activityDrawer = false;
//           },
//           //rightDrawer actions
//           setChatData(state, action) {
//             state.ChatData.push(action.payload);
//           },
//           setEditorData(state, action) {
//             state.editorData = action.payload;
//           },
//           setPostLikes(state, action) {
//             const { postId, userId } = action.payload;
      
//             const postIndex = state.ChatData.findIndex((post) => post.id === postId);
//             console.log(postIndex);
//             if (postIndex !== -1) {
//               const post = state.ChatData[postIndex];
      
//               if (!post.likedBy.includes(userId)) {
//                 state.ChatData[postIndex] = {
//                   ...post,
//                   likes: post.likes + 1,
//                   likedBy: [...post.likedBy, userId],
//                 };
//               } else {
//                 console.log("user already included");
//               }
//             } else {
//               console.log("not");
//             }
//           },
//           addFile(state, action) {
//             state.files.push(action.payload);
//           },
      
//           setHeadRedux(state, action) {
//             state.uowHead = action.payload;
//             state.defHead = action.payload;
//           },
//           setEditHead(state, action) {
//             if (state.uowHead[action.payload].hidden == false) {
//               state.uowHead[action.payload].hidden = true;
//             } else if (state.uowHead[action.payload].hidden == true) {
//               state.uowHead[action.payload].hidden = false;
//             }
//           },
      
          
//           setuow(state, action) {
//             state.uow = action.payload;
//           },
//           setIndex(state, action) {
//             state.count += 1;
//             state.countArray.push(state.count);
//             if (!state.index.includes(action.payload)) {
//               state.index.push(action.payload); // Add the unique index to the state
//             }
//           },
//           setcloseModall(state, action) {
//             state.closeModall = action.payload;
//           },
//           // setFormIndex(state, action) {
//           //   state.formIndex = action.payload;
//           //   state.activityDrawer = true;
//           //   // console.log("modall open redux", action.payload);
//           // },
//           openForm(state, action) {
//             state.formIndex = action.payload;
//             (state.openModallForm = true), (state.enabled = true);
//             // console.log("modall open redux", action.payload);
//           },
//           setHeadReduxT(state, action) {
//             if (action.payload.cat == true) {
//               state.uowHead[action.payload.index].def = true;
//               state.uowHead[action.payload.index].title = action.payload.hData;
//             } else if (action.payload.cat == false) {
//               state.uowHead[action.payload.index].def = false;
//               state.uowHead[action.payload.index].title =
//                 state.defHead[action.payload.index].title;
//             }
//           },
//           setRefresh(state, action) {
//             state.Refresh = action.payload;
//           },
//           setMainuowList(state, action) {
//             state.uowMainGrid = action.payload;
//           },
//           closeModallForm(state, action) {
//             state.openModallForm = false;
      
//             // console.log('set reset chulling ' , state.openModallForm  );
//           },
//           OpenNewModalForm(state, action) {
//             state.openModallForm = true;
//             state.enabled = false;
//           },
      
//           addRef(state, action) {
//             state.refArray.push(action.payload);
//           },
//           setNextIndex(state, action) {
//             state.nextFocus = action.payload;
//           },
//           setPageCount(state, action) {
//             state.pageCount = action.payload;
//           },
//     setInputData(state, action) {
//         state.inputData = action.payload;
//           },
    
//     setFormIndex(state, action) {
//       state.formIndex = action.payload;
//       state.editFormModal = true;
//     },
//     setNewModal(state, ation) {
//       state.newFormModal = true;
//     },
//     closeEditModal(state, action) {
//       state.formIndex = null;
//       state.editFormModal = false;
//       state.newFormModal = false;
//       state.htCodeFormData = [];
//     },
    
//     setHtCodeFormData(state, action) {
//       state.htCodeFormData = action.payload[0];
//     },
//   },
// });

// export default htCodeSlice;

// export const {
//   setInputData,
//   setRefreshing,
//   setFormIndex,
//   closeEditModal,
//   setHtCodeFormData,
//   setNextIndex,
//   setNewModal,
//   setPageCount,
//     addRef,
//     closeModallForm,
//     setuow,
//     setIndex,
//     setcloseModall,
//     openForm,
//     addFile,
//     setIsHitApi,
//     setSearchData,
//     setChatData,
//     setEditorData,
//     setPostLikes,
//     setEditHead,
//     setHeadRedux,
//     setHeadReduxT,
//     setRefresh,
//     setFormPayload,
//     setObjectEqual,
//     OpenNewModalForm,
//     setMainuowList,
//     closeDrawer,
// } = htCodeSlice.actions;


// import { createSlice } from "@reduxjs/toolkit";

// let  htCodeSlice = createSlice({
//   name: " htCodeSlice",
//   initialState: {
//     searchedData: [],
//     isHitApi: false,
//     refreshing: false,
//     ChatData: [],
//     editorData: "",
//     postLikes: [],
//     files: [],
//     pageCount: 25,
//     activityDrawer: false,
//     uow: false,
//     index: [],
//     closeModall: false,
//     count: 0,
//     countArray: [],
//     formIndex: [],
//     openModallForm: false,
//     uowHead: [],
//     uowMainGrid: [],
//     isObjectEqual: true,
//     formPayload: [],
//     Refresh: false,
//     enabled: true,
//     refArray: [],
//     defHead: [],
//     nextFocus: null,
//     inputData: [],
//     formIndex: [],
//   },
//   reducers: {
//     setRefreshing(state, action) {
//       state.refreshing = action.payload;
//       // console.log("refreshing redux", action.payload);
//     },
//     setInputData(state, action) {
//       state.inputData = action.payload;
//     },
//     setFormPayload(state, action) {
//       state.formPayload = action.payload;
//     },
//     setObjectEqual(state, action) {
//       state.isObjectEqual = action.payload;
//     },
//     setIsHitApi(state, action) {
//       state.isHitApi = action.payload;
//       state.searchedData = [];
//     },
//     setSearchData(state, action) {
//       state.searchedData[0] = action.payload;
//     },
//     closeDrawer(state, action) {
//       state.formIndex = null;
//       state.activityDrawer = false;
//     },
//     //rightDrawer actions
//     setChatData(state, action) {
//       state.ChatData.push(action.payload);
//     },
//     setEditorData(state, action) {
//       state.editorData = action.payload;
//     },
//     setPostLikes(state, action) {
//       const { postId, userId } = action.payload;

//       const postIndex = state.ChatData.findIndex((post) => post.id === postId);
//       console.log(postIndex);
//       if (postIndex !== -1) {
//         const post = state.ChatData[postIndex];

//         if (!post.likedBy.includes(userId)) {
//           state.ChatData[postIndex] = {
//             ...post,
//             likes: post.likes + 1,
//             likedBy: [...post.likedBy, userId],
//           };
//         } else {
//           console.log("user already included");
//         }
//       } else {
//         console.log("not");
//       }
//     },
//     addFile(state, action) {
//       state.files.push(action.payload);
//     },

//     setHeadRedux(state, action) {
//       state.uowHead = action.payload;
//       state.defHead = action.payload;
//     },
//     setEditHead(state, action) {
//       if (state.uowHead[action.payload].hidden == false) {
//         state.uowHead[action.payload].hidden = true;
//       } else if (state.uowHead[action.payload].hidden == true) {
//         state.uowHead[action.payload].hidden = false;
//       }
//     },

//     setFormIndex(state, action) {
//       state.formIndex = action.payload;
//       state.activityDrawer = true;
//       // console.log("modall open redux", action.payload);
//     },
//     setuow(state, action) {
//       state.uow = action.payload;
//     },
//     setIndex(state, action) {
//       state.count += 1;
//       state.countArray.push(state.count);
//       if (!state.index.includes(action.payload)) {
//         state.index.push(action.payload); // Add the unique index to the state
//       }
//     },
//     setcloseModall(state, action) {
//       state.closeModall = action.payload;
//     },
//     setFormIndex(state, action) {
//       state.formIndex = action.payload;
//       state.activityDrawer = true;
//       // console.log("modall open redux", action.payload);
//     },
//     openForm(state, action) {
//       state.formIndex = action.payload;
//       (state.openModallForm = true), (state.enabled = true);
//       // console.log("modall open redux", action.payload);
//     },
//     setHeadReduxT(state, action) {
//       if (action.payload.cat == true) {
//         state.uowHead[action.payload.index].def = true;
//         state.uowHead[action.payload.index].title = action.payload.hData;
//       } else if (action.payload.cat == false) {
//         state.uowHead[action.payload.index].def = false;
//         state.uowHead[action.payload.index].title =
//           state.defHead[action.payload.index].title;
//       }
//     },
//     setRefresh(state, action) {
//       state.Refresh = action.payload;
//     },
//     setMainuowList(state, action) {
//       state.uowMainGrid = action.payload;
//     },
//     closeModallForm(state, action) {
//       state.openModallForm = false;

//       // console.log('set reset chulling ' , state.openModallForm  );
//     },
//     OpenNewModalForm(state, action) {
//       state.openModallForm = true;
//       state.enabled = false;
//     },

//     addRef(state, action) {
//       state.refArray.push(action.payload);
//     },
//     setNextIndex(state, action) {
//       state.nextFocus = action.payload;
//     },
//     setPageCount(state, action) {
//       state.pageCount = action.payload;
//     },
//   },
// });

// export const {
//   setPageCount,
//   addRef,
//   setNextIndex,
//   closeModallForm,
//   setuow,
//   setIndex,
//   setcloseModall,
//   openForm,
//   addFile,
//   setIsHitApi,
//   setSearchData,
//   setChatData,
//   setEditorData,
//   setPostLikes,
//   setEditHead,
//   setHeadRedux,
//   setHeadReduxT,
//   setRefresh,
//   setFormPayload,
//   setObjectEqual,
//   OpenNewModalForm,
//   setMainuowList,
//   setInputData,
//   closeDrawer,
//   setFormIndex,
//   setRefreshing,
// } =  htCodeSlice.actions;

// export default  htCodeSlice;

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ChatPost {
  id: string;
  likes: number;
  likedBy: string[];
  // Add other post properties as needed
}

interface UowHeadItem {
  hidden?: boolean;
  def?: boolean;
  title?: string;
  // Add other header properties as needed
}

interface FormPayload {
  // Define the structure of your form payload
  [key: string]: any;
}

interface HtCodeState {
  editFormModal: boolean;
  newFormModal: boolean;
  nextFocus: any | null;
  htCodeFormData: any[];
  inputData: any[];
  searchedData: any[];
  isHitApi: boolean;
  refreshing: boolean;
  ChatData: ChatPost[];
  editorData: string;
  postLikes: any[];
  files: any[];
  pageCount: number;
  activityDrawer: boolean;
  uow: boolean;
  index: any[];
  closeModall: boolean;
  count: number;
  countArray: number[];
  formIndex: any[] | null;
  openModallForm: boolean;
  uowHead: UowHeadItem[];
  uowMainGrid: any[];
  isObjectEqual: boolean;
  formPayload: FormPayload[];
  Refresh: boolean;
  enabled: boolean;
  refArray: any[];
  defHead: UowHeadItem[];
}

const initialState: HtCodeState = {
  editFormModal: false,
  newFormModal: false,
  nextFocus: null,
  htCodeFormData: [],
  inputData: [],
  searchedData: [],
  isHitApi: false,
  refreshing: false,
  ChatData: [],
  editorData: "",
  postLikes: [],
  files: [],
  pageCount: 25,
  activityDrawer: false,
  uow: false,
  index: [],
  closeModall: false,
  count: 0,
  countArray: [],
  formIndex: [],
  openModallForm: false,
  uowHead: [],
  uowMainGrid: [],
  isObjectEqual: true,
  formPayload: [],
  Refresh: false,
  enabled: true,
  refArray: [],
  defHead: [],
};

const htCodeSlice = createSlice({
  name: "htCodeSlice",
  initialState,
  reducers: {
    setRefreshing(state, action: PayloadAction<boolean>) {
      state.refreshing = action.payload;
    },
    
    setFormPayload(state, action: PayloadAction<FormPayload[]>) {
      state.formPayload = action.payload;
    },
    
    setObjectEqual(state, action: PayloadAction<boolean>) {
      state.isObjectEqual = action.payload;
    },
    
    setIsHitApi(state, action: PayloadAction<boolean>) {
      state.isHitApi = action.payload;
      state.searchedData = [];
    },
    
    setSearchData(state, action: PayloadAction<any>) {
      state.searchedData[0] = action.payload;
    },
    
    closeDrawer(state) {
      state.formIndex = null;
      state.activityDrawer = false;
    },
    
    setChatData(state, action: PayloadAction<ChatPost>) {
      state.ChatData.push(action.payload);
    },
    
    setEditorData(state, action: PayloadAction<string>) {
      state.editorData = action.payload;
    },
    
    setPostLikes(state, action: PayloadAction<{ postId: string; userId: string }>) {
      const { postId, userId } = action.payload;
      const postIndex = state.ChatData.findIndex((post) => post.id === postId);
      
      if (postIndex !== -1) {
        const post = state.ChatData[postIndex];
        if (!post.likedBy.includes(userId)) {
          state.ChatData[postIndex] = {
            ...post,
            likes: post.likes + 1,
            likedBy: [...post.likedBy, userId],
          };
        }
      }
    },
    
    addFile(state, action: PayloadAction<any>) {
      state.files.push(action.payload);
    },
    
    setHeadRedux(state, action: PayloadAction<UowHeadItem[]>) {
      state.uowHead = action.payload;
      state.defHead = action.payload;
    },
    
    setEditHead(state, action: PayloadAction<number>) {
      const index = action.payload;
      if (state.uowHead[index].hidden === false) {
        state.uowHead[index].hidden = true;
      } else if (state.uowHead[index].hidden === true) {
        state.uowHead[index].hidden = false;
      }
    },
    
    setuow(state, action: PayloadAction<boolean>) {
      state.uow = action.payload;
    },
    
    setIndex(state, action: PayloadAction<any>) {
      state.count += 1;
      state.countArray.push(state.count);
      if (!state.index.includes(action.payload)) {
        state.index.push(action.payload);
      }
    },
    
    setcloseModall(state, action: PayloadAction<boolean>) {
      state.closeModall = action.payload;
    },
    
    openForm(state, action: PayloadAction<any>) {
      state.formIndex = action.payload;
      state.openModallForm = true;
      state.enabled = true;
    },
    
    setHeadReduxT(state, action: PayloadAction<{ cat: boolean; index: number; hData: string }>) {
      const { cat, index, hData } = action.payload;
      if (cat === true) {
        state.uowHead[index].def = true;
        state.uowHead[index].title = hData;
      } else if (cat === false) {
        state.uowHead[index].def = false;
        state.uowHead[index].title = state.defHead[index].title;
      }
    },
    
    setRefresh(state, action: PayloadAction<boolean>) {
      state.Refresh = action.payload;
    },
    
    setMainuowList(state, action: PayloadAction<any[]>) {
      state.uowMainGrid = action.payload;
    },
    
    closeModallForm(state) {
      state.openModallForm = false;
    },
    
    OpenNewModalForm(state) {
      state.openModallForm = true;
      state.enabled = false;
    },
    
    addRef(state, action: PayloadAction<any>) {
      state.refArray.push(action.payload);
    },
    
    setNextIndex(state, action: PayloadAction<any>) {
      state.nextFocus = action.payload;
    },
    
    setPageCount(state, action: PayloadAction<number>) {
      state.pageCount = action.payload;
    },
    
    setInputData(state, action: PayloadAction<any[]>) {
      state.inputData = action.payload;
    },
    
    setFormIndex(state, action: PayloadAction<any>) {
      state.formIndex = action.payload;
      state.editFormModal = true;
    },
    
    setNewModal(state) {
      state.newFormModal = true;
    },
    
    closeEditModal(state) {
      state.formIndex = null;
      state.editFormModal = false;
      state.newFormModal = false;
      state.htCodeFormData = [];
    },
    
    setHtCodeFormData(state, action: PayloadAction<any[]>) {
      state.htCodeFormData = action.payload[0];
    },
  },
});

export default htCodeSlice;

export const {
  setInputData,
  setRefreshing,
  setFormIndex,
  closeEditModal,
  setHtCodeFormData,
  setNextIndex,
  setNewModal,
  setPageCount,
  addRef,
  closeModallForm,
  setuow,
  setIndex,
  setcloseModall,
  openForm,
  addFile,
  setIsHitApi,
  setSearchData,
  setChatData,
  setEditorData,
  setPostLikes,
  setEditHead,
  setHeadRedux,
  setHeadReduxT,
  setRefresh,
  setFormPayload,
  setObjectEqual,
  OpenNewModalForm,
  setMainuowList,
  closeDrawer,
} = htCodeSlice.actions;