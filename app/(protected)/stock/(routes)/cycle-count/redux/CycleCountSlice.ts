import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import moment from "moment";

// Define interfaces for the state
interface Location {
  SECTION?: string;
  ROW?: string;
  BIN?: string;
  WARSTOLOC_ID?: string;
}


interface CycleCountFormItem {
  APPROVED_FLAG: string;
  ASOF_DATE: string;
  CYCLE_COUNT_FLAG: string;
  DESCRIPTION: string;
  EXCLUDE_EMPTY: string;
  FINILIZE_TYPE: string;
  FINZ_FLAG: string;
  FINZ_USE_ID: string;
  INCLUDE_EXPIRED_FLAG: string;
  LOCATION_BLANK_FLAG: string;
  NON_STOCK_ITMES_FLAG: string;
  NOTES: string;
  ONHAND_BLANK_FLAG: string;
  PC_DATE: string;
  PHYCOU_ID: string;
  USE_ID_APPROVED_BY: string;
  USE_ID_ASSIGNED_TO: string;
  USE_ID_PREPARED_BY: string;
  VOID_FLAG: string;
  VOID_NOTES: string;
  WAR_ID: string;
  FINALIZED_FLAG?: string;
}

interface PhysicalCountDetail {
  PHYCOUDET_ID?: string;
  COUNT_QTY?: string | number;
  DELETE_FLAG?: string;
  INVPARLOT_ID?: string;
  MAX_QTY?: string | number;
  MIN_QTY?: string | number;
  PAR_ID?: string;
  PHYCOU_ID?: string;
  ROW_NUMBER?: string;
  ROW_NUMBER_2?: string;
  SECTION?: string;
  SECTION_2?: string;
  SHELF?: string;
  SHELF_2?: string;
  USE_ID?: string;
  WARSTOLOC_ID?: string;
  WAR_ID?: string;
  BIN_NUMBER?: string;
  PART_NUMBER?: string;
  SKU_MANUFACTURE?: string;
  ONHAND_QTY?: number;
  LOT_NUMBER?: string;
  EXPIRY_DATE?: string;
  ADJUSTMENT?: number;
}

interface SubData {
  id: string | number;
  product: PhysicalCountDetail[];
  form: CycleCountFormItem[];
}

interface SubPayload {
  detailPayload?: {
    data: PhysicalCountDetail[];
    action: string;
    method: string;
    tid: string;
    type: string;
    username: string;
  };
  formPayload?: {
    data: CycleCountFormItem;
    method: string;
    password: string;
    action: string;
    tid: string;
    type: string;
    username: string;
  };
}

interface CycleCountState {
  newModal: boolean;
  PCIndex: number | null;
  PCModal: boolean;
  PCList: any[];
  LocationsSet: Location[];
  LocationSecOptions: string[];
  LocationRowOptions: string[];
  LocationBinOptions: string[];
  SelectedWarid: Record<string, any>;
  wareHouse: any[];
  CycleCountForm: CycleCountFormItem[];
  physicalCountDetails: PhysicalCountDetail[];
  mainLoader: boolean;
  refresh: boolean;
  userList: any[];
  subPayload: SubPayload;
  newFormPayload: Record<string, any>;
  newDetailPayload: Record<string, any>;
  isModalOpen: boolean;
  verifyCodeModal: boolean;
  partList: any[];
  LotList: any[];
  CsvData: any[];
  sessionId: string;
  subData: SubData[];
  assignDrawer: boolean;
  transferList: any[];
  ohHide: boolean;
}

const initialState: CycleCountState = {
  newModal: false,
  PCIndex: null,
  PCModal: false,
  PCList: [],
  LocationsSet: [],
  LocationSecOptions: [],
  LocationRowOptions: [],
  LocationBinOptions: [],
  SelectedWarid: {},
  wareHouse: [],
  CycleCountForm: [],
  physicalCountDetails: [],
  mainLoader: false,
  refresh: false,
  userList: [],
  subPayload: {},
  newFormPayload: {},
  newDetailPayload: {},
  isModalOpen: false,
  verifyCodeModal: false,
  partList: [],
  LotList: [],
  CsvData: [],
  sessionId: "",
  subData: [],
  assignDrawer: false,
  transferList: [],
  ohHide: false,
};

const CycleCountSlice = createSlice({
  name: "CycleCountSlice",
  initialState,
  reducers: {
    setTransferList(state, action: PayloadAction<any[]>) {
      state.transferList = action.payload;
    },
    setCSvData(state, action: PayloadAction<any[]>) {
      state.CsvData = action.payload;
    },
    setAssignDrawer(state, action: PayloadAction<boolean>) {
      state.assignDrawer = action.payload;
    },
    orderProductUpdate(state, action: PayloadAction<{ id: string | number; product: PhysicalCountDetail }>) {
      const orderData: SubData = {
        id: action.payload.id,
        product: [action.payload.product],
        form: state.CycleCountForm,
      };
      state.subData.push(orderData);
    },
    setSessionId(state, action: PayloadAction<string>) {
      state.sessionId = action.payload;
    },
    setPCList(state, action: PayloadAction<any[]>) {
      state.PCList = action.payload;
    },
    setLotList(state, action: PayloadAction<any[]>) {
      state.LotList = action.payload;
    },
    setPartList(state, action: PayloadAction<any[]>) {
      state.partList = action.payload;
    },
    setVerifyCodeModal(state, action: PayloadAction<boolean>) {
      state.verifyCodeModal = action.payload;
    },
    setIsModalOpen(state, action: PayloadAction<boolean>) {
      state.isModalOpen = action.payload;
    },
    setNewModal(state, action: PayloadAction<boolean>) {
      state.newModal = action.payload;
    },
    setPCIndex(state, action: PayloadAction<number | null>) {
      state.PCIndex = action.payload;
    },
    setPCModal(state, action: PayloadAction<boolean>) {
      state.PCModal = action.payload;
    },
    setLocations(state, action: PayloadAction<{
      loc: Location[];
      sec: string[];
      row: string[];
      bin: string[];
    }>) {
      state.LocationsSet = action.payload.loc;
      state.LocationSecOptions = action.payload.sec;
      state.LocationRowOptions = action.payload.row;
      state.LocationBinOptions = action.payload.bin;
    },
    setSelectedWarid(state, action: PayloadAction<Record<string, any>>) {
      state.SelectedWarid = action.payload;
    },
    setWareHouse(state, action: PayloadAction<any[]>) {
      state.wareHouse = action.payload;
    },
    setPhysicalCountForm(state, action: PayloadAction<CycleCountFormItem[]>) {
      state.CycleCountForm = action.payload;
    },
    setPhysicalCountDetails(state, action: PayloadAction<PhysicalCountDetail[]>) {
      state.physicalCountDetails = action.payload;
    },
    addCycleCountDetails(state, action: PayloadAction<PhysicalCountDetail[]>) {
      state.physicalCountDetails = [...state.physicalCountDetails, ...action.payload];
    },
    onDeleteRow(state, action: PayloadAction<{ index: number }>) {
      state.physicalCountDetails.splice(action.payload.index, 1);
    },
    setLoader(state, action: PayloadAction<boolean>) {
      state.mainLoader = action.payload;
    },
    setRefresh(state, action: PayloadAction<boolean>) {
      state.refresh = action.payload;
      state.subData = [];
      state.assignDrawer = false;
      state.subPayload = {};
    },
    setUsers(state, action: PayloadAction<any[]>) {
      state.userList = action.payload;
    },
    updateVoid(state, action: PayloadAction<string>) {
      state.CycleCountForm = state.CycleCountForm.map((item) => ({
        ...item,
        VOID_FLAG: "Y",
        VOID_NOTES: action.payload,
      }));
    },
    readySubGridPayLoad(state, action) {
      const physicalForm = state.CycleCountForm.map((items) => {
        const {
          APPROVED_FLAG,
          CYCLE_COUNT_FLAG,
          FINILIZE_TYPE,
          INCLUDE_EXPIRED_FLAG,
          LOCATION_BLANK_FLAG,
          NON_STOCK_ITMES_FLAG,
          NOTES,
          ONHAND_BLANK_FLAG,
          PC_DATE,
          PHYCOU_ID,
          USE_ID_ASSIGNED_TO,
          VOID_FLAG,
          VOID_NOTES,
          WAR_ID,
          FINALIZED_FLAG,
        } = items;

        return {
          APPROVED_FLAG,
          ASOF_DATE: "22/11/2021",
          CYCLE_COUNT_FLAG: "Y",
          DESCRIPTION: NOTES,
          EXCLUDE_EMPTY: "Y",
          FINILIZE_TYPE: "EXCLUDE_BLANKS",
          FINZ_FLAG: FINALIZED_FLAG,
          FINZ_USE_ID: "2694",
          INCLUDE_EXPIRED_FLAG,
          LOCATION_BLANK_FLAG,
          NON_STOCK_ITMES_FLAG: "N",
          NOTES,
          ONHAND_BLANK_FLAG,
          PC_DATE: moment(PC_DATE).format("DD / MM / YYYY"),
          PHYCOU_ID,
          USE_ID_APPROVED_BY: "2694",
          USE_ID_ASSIGNED_TO: USE_ID_ASSIGNED_TO ? USE_ID_ASSIGNED_TO : "",
          USE_ID_PREPARED_BY: "2694",
          VOID_FLAG,
          VOID_NOTES: VOID_NOTES ? VOID_NOTES : "",
          WAR_ID,
        };
      });

      const PCForm = physicalForm.map((obj) => {
        // Iterate through each property of the object
        const newObj: { [key: string]: any } = {};
        for (let key in obj) {
          newObj[key] =newObj[key] === undefined ? "" : newObj[key];
          //newObj.DELETED_FLAG = state.onDeleteRows == false ? "N" : "";
        }
        return newObj;
      });
      const payloadOrder = {
        data: PCForm[0],
        method: "PostPhysicalCount",
        password: "1234",
        action: "InventoryWeb",
        tid: "144",
        type: "rpc",
        username: "admin",
      };

      const physicalDetail = state.physicalCountDetails.map((items) => {
        const {
          COUNT_QTY,
          DELETE_FLAG,
          INVPARLOT_ID,
          MAX_QTY,
          MIN_QTY,
          PAR_ID,
          PHYCOU_ID,
          PHYCOUDET_ID,
          ROW_NUMBER,
          ROW_NUMBER_2,
          // SECTIIN,
          SECTION_2,
          SHELF,
          SHELF_2,
          USE_ID,
          WARSTOLOC_ID,
          WAR_ID,
          BIN_NUMBER,
          SECTION,
        } = items;

        return {
          BIN: BIN_NUMBER,
          BIN_2: "",
          COUNT_QTY,
          DELETE_FLAG: "N",
          INVPARLOT_ID,
          MAX_QTY: "100",
          MIN_QTY: "1",
          PAR_ID,
          PHYCOU_ID,
          PHYCUODET_ID: PHYCOUDET_ID,
          ROW_NUMBER,
          ROW_NUMBER_2: "",
          SECTIIN: SECTION,
          SECTION_2: "",
          SHELF: SECTION,
          SHELF_2: "",
          USE_ID: "2694",
          WARSTOLOC_ID,
          WAR_ID: state.CycleCountForm[0].WAR_ID,
        };
      });

      const PCDetail = physicalDetail.map((obj: any) => {
        // Iterate through each property of the object
        const newObj: { [key: string]: any } = {};
        for (let key in obj) {
          newObj[key] = obj[key] === undefined ? "" : obj[key];
        }
        return newObj;
      });
      const payloadDetail = {
        data: PCDetail,
        action: "InventoryWeb",
        method: "PostPhysicalCountDetail",
        tid: "144",
        type: "rpc",
        username: "admin",
      };

      state.subPayload = {
        detailPayload: payloadDetail,
        formPayload: payloadOrder as any,
      };
      // }
    },
    setNewForm(state, action) {
      state.CycleCountForm = [
        {
          APPROVED_FLAG: "N",
          ASOF_DATE: "22/11/2021",
          CYCLE_COUNT_FLAG: "Y",
          DESCRIPTION: "",
          EXCLUDE_EMPTY: "Y",
          FINILIZE_TYPE: "EXCLUDE_BLANKS",
          FINZ_FLAG: "N",
          FINZ_USE_ID: "2694",
          INCLUDE_EXPIRED_FLAG: "N",
          LOCATION_BLANK_FLAG: "N",
          NON_STOCK_ITMES_FLAG: "N",
          NOTES: "",
          ONHAND_BLANK_FLAG: "N",
          PC_DATE: moment(new Date()).format("DD / MM / YYYY"),
          PHYCOU_ID: "",
          USE_ID_APPROVED_BY: "2694",
          USE_ID_ASSIGNED_TO: "",
          USE_ID_PREPARED_BY: "2694",
          VOID_FLAG: "",
          VOID_NOTES: "",
          WAR_ID: "",
        },
      ];
    },
    newFormPayload(state, action) {
      const physicalForm = state.CycleCountForm.map((items) => {
        const {
          APPROVED_FLAG,
          ASOF_DATE,
          CYCLE_COUNT_FLAG,
          DESCRIPTION,
          EXCLUDE_EMPTY,
          FINILIZE_TYPE,
          FINZ_FLAG,
          FINZ_USE_ID,
          INCLUDE_EXPIRED_FLAG,
          LOCATION_BLANK_FLAG,
          NON_STOCK_ITMES_FLAG,
          NOTES,
          ONHAND_BLANK_FLAG,
          PC_DATE,
          PHYCOU_ID,
          USE_ID_APPROVED_BY,
          USE_ID_ASSIGNED_TO,
          USE_ID_PREPARED_BY,
          VOID_FLAG,
          VOID_NOTES,
        } = items;

        return {
          APPROVED_FLAG,
          ASOF_DATE,
          CYCLE_COUNT_FLAG,
          DESCRIPTION,
          EXCLUDE_EMPTY,
          FINILIZE_TYPE,
          FINZ_FLAG,
          FINZ_USE_ID,
          INCLUDE_EXPIRED_FLAG,
          LOCATION_BLANK_FLAG,
          NON_STOCK_ITMES_FLAG,
          NOTES,
          ONHAND_BLANK_FLAG,
          PC_DATE,
          PHYCOU_ID,
          USE_ID_APPROVED_BY,
          USE_ID_ASSIGNED_TO,
          USE_ID_PREPARED_BY,
          VOID_FLAG,
          VOID_NOTES,
          WAR_ID: state.SelectedWarid.WAR_ID,
        };
      });

      const PCForm = physicalForm.map((obj) => {
        // Iterate through each property of the object
        const newObj: CycleCountFormItem = Object.assign({
          APPROVED_FLAG: "",
          ASOF_DATE: "",
          CYCLE_COUNT_FLAG: "",
          DESCRIPTION: "",
          // ... add the remaining properties
        }, obj);
        return newObj;
      });
      const payloadOrder = {
        data: PCForm[0],
        method: "PostPhysicalCount",
        password: "1234",
        action: "InventoryWeb",
        tid: "144",
        type: "rpc",
        username: "admin",
      };
      state.newFormPayload = payloadOrder;
    },
    newDetailPayload(state, action) {
      const physicalDetail = state.physicalCountDetails.map((items) => {
        const {
          COUNT_QTY,
          INVPARLOT_ID,
          PAR_ID,
          PHYCOU_ID,
          WARSTOLOC_ID,
          BIN_NUMBER,
          SECTION,
          SHELF,
        } = items;

        return {
          BIN: BIN_NUMBER,
          BIN_2: "",
          COUNT_QTY: null,
          DELETE_FLAG: "N",
          INVPARLOT_ID,
          MAX_QTY: "100",
          MIN_QTY: "1",
          PAR_ID,
          PHYCOU_ID: action.payload,
          PHYCUODET_ID: "",
          ROW_NUMBER: SHELF,
          ROW_NUMBER_2: "",
          SECTIIN: SECTION,
          SECTION_2: "",
          SHELF: SECTION,
          SHELF_2: "",
          USE_ID: "2694",
          WARSTOLOC_ID,
          WAR_ID: state.SelectedWarid.WAR_ID,
        };
      });

      const PCDetail = physicalDetail.map((obj) => {
        // Iterate through each property of the object
        const newObj: { [key: string]: any } = {};
        for (let key in obj) {
          newObj[key] = newObj[key] === undefined ? "" : newObj[key];
        }
        return newObj;
      });
      const payloadDetail = {
        data: PCDetail,
        action: "InventoryWeb",
        method: "PostPhysicalCountDetail",
        tid: "144",
        type: "rpc",
        username: "admin",
      };

      state.newDetailPayload = payloadDetail;
    },
    setSubPayload(state, action) {
      state.subPayload = {};
      state.CycleCountForm = [];
      state.physicalCountDetails = [];
    },
    UpdateUserId(state, action) {
      state.CycleCountForm = state.CycleCountForm.map((item) => {
        item.USE_ID_ASSIGNED_TO = action.payload;
        item.APPROVED_FLAG = "Y";
        return item;
      }).filter((filteredItem) => filteredItem);
    },
    updateNotes(state, action) {
      state.CycleCountForm = state.CycleCountForm.map((item) => {
        item.NOTES = action.payload;
        return item;
      }).filter((filteredItem) => filteredItem);
    },
    updatePCId(state, action) {
      state.CycleCountForm = state.CycleCountForm.map((item) => {
        item.PHYCOU_ID = action.payload;
        return item;
      }).filter((filteredItem) => filteredItem);
    },
    updatePCEmpty(state, action) {
      state.CycleCountForm = state.CycleCountForm.map((item) => {
        item.ONHAND_BLANK_FLAG = action.payload.oh;
        item.EXCLUDE_EMPTY = action.payload.ee;
        return item;
      }).filter((filteredItem) => filteredItem);
    },
    UpdateQty(state, action) {
      state.physicalCountDetails = state.physicalCountDetails
        .map((item, index) => {
          if (index == action.payload.ind) {
            item.COUNT_QTY = action.payload.qty;
            if (item.ONHAND_QTY !== undefined && item.ONHAND_QTY < action.payload.qty) {
              item.ADJUSTMENT = action.payload.qty - item.ONHAND_QTY;
            }
          }
          return item;
        })
            .filter((filteredItem) => filteredItem);
    },
    UpdateBin(state, action) {
      state.physicalCountDetails = state.physicalCountDetails
        .map((item, index) => {
          if (index == action.payload.ind) {
            let currLocation = state.LocationsSet.find(
              (item1) =>
                item1?.SECTION == item.SECTION &&
                item1?.ROW == item.ROW_NUMBER &&
                item1?.BIN == item.BIN_NUMBER
            );
            let locId = currLocation?.WARSTOLOC_ID;
            item.BIN_NUMBER = action.payload.bin;
            item.WARSTOLOC_ID = locId;
          }
          return item;
        })
        .filter((filteredItem) => filteredItem);
    },
    UpdateSec(state, action) {
      state.physicalCountDetails = state.physicalCountDetails
        .map((item, index) => {
          if (index == action.payload.ind) {
            let currLocation = state.LocationsSet.find(
              (item1) =>
                item1?.SECTION == item.SECTION &&
                item1?.ROW == item.ROW_NUMBER &&
                item1?.BIN == item.BIN_NUMBER
            );
            let locId = currLocation?.WARSTOLOC_ID;
            item.SECTION = action.payload.bin;
            item.WARSTOLOC_ID = locId;
          }
          return item;
        })
        .filter((filteredItem) => filteredItem);
    },
    UpdateRow(state, action) {
      state.physicalCountDetails = state.physicalCountDetails
        .map((item, index) => {
          if (index == action.payload.ind) {
            let currLocation = state.LocationsSet.find(
              (item1) =>
                item1?.SECTION == item.SECTION &&
                item1?.ROW == item.ROW_NUMBER &&
                item1?.BIN == item.BIN_NUMBER
            );
            let locId = currLocation?.WARSTOLOC_ID;
            item.ROW_NUMBER = action.payload.bin;
            item.WARSTOLOC_ID = locId;
          }
          return item;
        })
        .filter((filteredItem) => filteredItem);
    },
    UpdateSku(state, action) {
      state.physicalCountDetails = state.physicalCountDetails
        .map((item, index) => {
          if (index == action.payload.ind) {
            item.PART_NUMBER = action.payload.PC;
            item.SKU_MANUFACTURE = action.payload.SM;
            item.PAR_ID = action.payload.PI;
          }
          return item;
        })
        .filter((filteredItem) => filteredItem);
    },
    UpdateLot(state, action) {
      state.physicalCountDetails = state.physicalCountDetails
        .map((item, index) => {
          if (index == action.payload.ind) {
            item.LOT_NUMBER = action.payload.LN;
            item.EXPIRY_DATE = action.payload.ED;
            item.INVPARLOT_ID = action.payload.LI;
            item.ONHAND_QTY = action.payload.OH;
          }
          return item;
        })
        .filter((filteredItem) => filteredItem);
    },
    splitRow(state, action) {
      const index = state.physicalCountDetails.findIndex(
        (item) => item.PHYCOUDET_ID === action.payload
      );

      if (index !== -1) {
        const newItem = {
          ...state.physicalCountDetails[index],
          PHYCOUDET_ID: "",
          PART_NUMBER: "",
          SKU_MANUFACTURE: "",
          ONHAND_QTY: "",
          LOT_NUMBER: "",
          EXPIRY_DATE: "",
          COUNT_QTY: "",
          ADJUSTMENT: "",
        };
        state.physicalCountDetails.splice(index + 1, 0, newItem as any);      }
    },
    readyGridPayLoad(state, action) {
      const findSubOrder = state.subData?.find(
        (data) => data.id == action.payload.id
      );

      if (findSubOrder) {
        const physicalForm = findSubOrder.form.map((items) => {
          const {
            APPROVED_FLAG,
            INCLUDE_EXPIRED_FLAG,
            LOCATION_BLANK_FLAG,
            NOTES,
            ONHAND_BLANK_FLAG,
            PC_DATE,
            PHYCOU_ID,
            USE_ID_ASSIGNED_TO,
            VOID_FLAG,
            VOID_NOTES,
            WAR_ID,
            FINALIZED_FLAG,
          } = items;

          return {
            APPROVED_FLAG,
            ASOF_DATE: "22/11/2021",
            CYCLE_COUNT_FLAG: "Y",
            DESCRIPTION: NOTES ? NOTES : "",
            EXCLUDE_EMPTY: "Y",
            FINILIZE_TYPE: "EXCLUDE_BLANKS",
            FINZ_FLAG: FINALIZED_FLAG,
            FINZ_USE_ID: "2694",
            LOCATION_BLANK_FLAG,
            NON_STOCK_ITMES_FLAG: "N",
            NOTES: NOTES ? NOTES : "",
            ONHAND_BLANK_FLAG,
            PC_DATE: moment(PC_DATE).format("DD / MM / YYYY"),
            PHYCOU_ID,
            USE_ID_APPROVED_BY: "2694",
            USE_ID_ASSIGNED_TO: USE_ID_ASSIGNED_TO ? USE_ID_ASSIGNED_TO : "",
            USE_ID_PREPARED_BY: "2694",
            VOID_FLAG: "",
            WAR_ID,
          };
        });

        const PCForm = physicalForm.map((obj) => {
          const newObj: { [key: string]: any } = {};
          for (let key in obj) {
            newObj[key] =  newObj[key]  === undefined ? "" : newObj[key];
          }
          return newObj;
        });
        const payloadOrder = {
          data: PCForm[0],
          method: "PostPhysicalCount",
          password: "1234",
          action: "InventoryWeb",
          tid: "144",
          type: "rpc",
          username: "admin",
        };

        const physicalDetail = findSubOrder.product.map((items) => {
          const {
            COUNT_QTY,
            INVPARLOT_ID,
            PAR_ID,
            PHYCOU_ID,
            PHYCOUDET_ID,
            ROW_NUMBER,
            WARSTOLOC_ID,
            BIN_NUMBER,
            SECTION,
          } = items;

          return {
            BIN: BIN_NUMBER,
            BIN_2: "",
            COUNT_QTY,
            DELETE_FLAG: "N",
            INVPARLOT_ID,
            MAX_QTY: "100",
            MIN_QTY: "1",
            PAR_ID,
            PHYCOU_ID,
            PHYCUODET_ID: PHYCOUDET_ID,
            ROW_NUMBER,
            ROW_NUMBER_2: "",
            SECTIIN: SECTION,
            SECTION_2: "",
            SHELF: SECTION,
            SHELF_2: "",
            USE_ID: "2694",
            WARSTOLOC_ID,
            WAR_ID: findSubOrder.form[0].WAR_ID,
          };
        });

        const PCDetail = physicalDetail.map((obj) => {
          const newObj: { [key: string]: any } = {};
          for (let key in obj) {
            newObj[key] = newObj[key] === undefined ? "" :newObj[key];
          }
          return newObj;
        });
        const payloadDetail = {
          data: PCDetail,
          action: "InventoryWeb",
          method: "PostPhysicalCountDetail",
          tid: "144",
          type: "rpc",
          username: "admin",
        };

        state.subPayload = {
          detailPayload: payloadDetail,
          formPayload: payloadOrder as any,
        };
      }
    },
    UpdateSubBin(state, action) {
      state.subData = state.subData.map((pOrder) => {
        if (pOrder.id === action.payload.PId) {
          pOrder.product = pOrder.product
            .map((item, index) => {
              if (index == action.payload.ind) {
                let currLocation = state.LocationsSet.find(
                  (item1) =>
                    item1?.SECTION == item.SECTION &&
                    item1?.ROW == item.ROW_NUMBER &&
                    item1?.BIN == item.BIN_NUMBER
                );
                let locId = currLocation?.WARSTOLOC_ID;
                item.BIN_NUMBER = action.payload.bin;
                item.WARSTOLOC_ID = locId;
              }
              return item;
            })
            .filter((filteredItem) => filteredItem);
        }
        return pOrder;
      });
    },
    UpdateSubSec(state, action) {
      state.subData = state.subData.map((pOrder) => {
        if (pOrder.id === action.payload.PId) {
          pOrder.product = pOrder.product
            .map((item, index) => {
              if (index == action.payload.ind) {
                let currLocation = state.LocationsSet.find(
                  (item1) =>
                    item1?.SECTION == item.SECTION &&
                    item1?.ROW == item.ROW_NUMBER &&
                    item1?.BIN == item.BIN_NUMBER
                );
                let locId = currLocation?.WARSTOLOC_ID;
                item.SECTION = action.payload.bin;
                item.WARSTOLOC_ID = locId;
              }
              return item;
            })
            .filter((filteredItem) => filteredItem);
        }
        return pOrder;
      });
    },
    UpdateSubRow(state, action) {
      state.subData = state.subData.map((pOrder) => {
        if (pOrder.id === action.payload.PId) {
          pOrder.product = pOrder.product
            .map((item, index) => {
              if (index == action.payload.ind) {
                let currLocation = state.LocationsSet.find(
                  (item1) =>
                    item1?.SECTION == item.SECTION &&
                    item1?.ROW == item.ROW_NUMBER &&
                    item1?.BIN == item.BIN_NUMBER
                );
                let locId = currLocation?.WARSTOLOC_ID;
                item.ROW_NUMBER = action.payload.bin;
                item.WARSTOLOC_ID = locId;
              }
              return item;
            })
            .filter((filteredItem) => filteredItem);
        }
        return pOrder;
      });
    },
    UpdateSubQty(state, action) {
      console.log(action.payload, "check");
      state.subData = state.subData.map((pOrder) => {
        if (pOrder.id === action.payload.PId) {
          pOrder.product = pOrder.product
            .map((item, index) => {
              if (index == action.payload.ind) {
                item.COUNT_QTY = action.payload.bin;
                if (item.ONHAND_QTY !== undefined && item.ONHAND_QTY < action.payload.bin) {
                  item.ADJUSTMENT = action.payload.bin - item.ONHAND_QTY;
                }
              }
              return item;
            })
            .filter((filteredItem) => filteredItem);
        }
        return pOrder;
      });
    },
        UpdateSubSku(state, action) {
      state.subData = state.subData.map((pOrder) => {
        if (pOrder.id === action.payload.PId) {
          pOrder.product = pOrder.product
            .map((item, index) => {
              if (index == action.payload.ind) {
                item.PART_NUMBER = action.payload.PC;
                item.SKU_MANUFACTURE = action.payload.SM;
                item.PAR_ID = action.payload.PI;
              }
              return item;
            })
            .filter((filteredItem) => filteredItem);
        }
        return pOrder;
      });
    },
    UpdateSubLot(state, action) {
      state.subData = state.subData.map((pOrder) => {
        if (pOrder.id === action.payload.PId) {
          pOrder.product = pOrder.product
            .map((item, index) => {
              if (index == action.payload.ind) {
                item.LOT_NUMBER = action.payload.LN;
                item.EXPIRY_DATE = action.payload.ED;
                item.INVPARLOT_ID = action.payload.LI;
                item.ONHAND_QTY = action.payload.OH;
              }
              return item;
            })
            .filter((filteredItem) => filteredItem);
        }
        return pOrder;
      });
    },
    UpdateSubSplit(state, action) {
      state.subData = state.subData.map((pOrder) => {
        if (pOrder.id === action.payload.PID) {
          const index = pOrder.product.findIndex(
            (item) => item.PHYCOUDET_ID === action.payload.RID
          );
          if (index !== -1) {
            const newItem = {
              ...pOrder.product[index],
              PHYCOUDET_ID: "",
              PART_NUMBER: "",
              SKU_MANUFACTURE: "",
              ONHAND_QTY: "",
              LOT_NUMBER: "",
              EXPIRY_DATE: "",
              COUNT_QTY: "",
              ADJUSTMENT: "",
            };
            pOrder.product.splice(index + 1, 0, newItem as any);
          }
        }
        return pOrder;
      });
    },
  },
});

export default CycleCountSlice;
export const {
  setNewModal,
  setPCIndex,
  setPCModal,
  setLocations,
  setSelectedWarid,
  setWareHouse,
  setPhysicalCountForm,
  setPhysicalCountDetails,
  setLoader,
  setRefresh,
  setUsers,
  UpdateUserId,
  UpdateQty,
  updateNotes,
  readySubGridPayLoad,
  setSubPayload,
  UpdateBin,
  UpdateSec,
  UpdateRow,
  newDetailPayload,
  newFormPayload,
  updatePCId,
  setNewForm,
  setIsModalOpen,
  setVerifyCodeModal,
  updatePCEmpty,
  splitRow,
  setPartList,
  UpdateSku,
  setLotList,
  UpdateLot,
  setPCList,
  setCSvData,
  setSessionId,
  orderProductUpdate,
  readyGridPayLoad,
  UpdateSubBin,
  UpdateSubSec,
  UpdateSubRow,
  UpdateSubQty,
  UpdateSubSplit,
  UpdateSubSku,
  UpdateSubLot,
  setAssignDrawer,
  setTransferList,
  addCycleCountDetails,
  onDeleteRow,
  updateVoid,
} = CycleCountSlice.actions;