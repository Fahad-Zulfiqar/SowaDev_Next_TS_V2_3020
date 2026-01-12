export interface PurchaseState {
  username: any;
  user_ID: any;
  searchQuery: string;
  availableQuantity: number;
  splitVailableQuantity: number;
  searchedData: any[]; // Replace `any` with proper type
  checkItemsForR: any[]; // Replace `any` with proper type
  isHitApi: boolean;
  isRemoveLot: boolean;
  serchState: string;
  postIssueZeroState: boolean;
  newPostIssueZeroState: boolean;
  postPurchasePayload: any | null; // Replace `any` with a specific type

  ChatData: any[]; // Replace `any` with proper type
  editorData: string;
  postLikes: any[]; // Replace `any` with proper type
  files: any[]; // Replace `any` with proper type

  subGridState: any[]; // Replace `any` with proper type
  pageState: number;
  formIndex: number | null;
  skuList: any[];
  valSkuList: any[];
  lotList: any[];
  updatePayload: { PAR_ID: string };

  purchaseOrderDetails: Record<string, any>; // Use proper type instead of `any`

  postPurchaseDetail: any[];
  splitPostPurcahseDetail: any[];
  splitpurchaseOrderDetails: any[];
  postPurchaseOrder: any[];

  NewpostPurchaseOrder: {
    APPROVED_FLAG: string;
    ETA_DATE: string;
    FNZ_USE_ID: string;
    PO_DATE: string;
    NOTES: string;
    REFERENCE_NUMBER: string;
    PREPARED_DATE: string;
    PURORD_ID: string;
    TERMS_CONDITION: string;
    USE_ID_APRVD_BY: string;
    USE_ID_COMPT_BY: string;
    USE_ID_PREPARED_BY: string;
    VEN_ID: string;
    VOID_FLAG: string;
    VOID_NOTES: string;
    WAR_ID: string;
  };

  FormStatus: any | null; // Replace `any` with proper type
  subGridStatus: any | null; // Replace `any` with proper type
  VenderList: any[];
  venderListData: {
    phone: string;
    email: string;
    address: string;
  };
  newPurchaseOrder: any; // Add this to state if it doesn't exist
  setRefresh: boolean;    // Add this to state if it doesn't exist
  setcloseModall: boolean;
  VenderOption: any[];
  Refresh: boolean;
  closeModall: boolean;
  ActiveAddItems: boolean;
  ReceavingPO: Record<string, any>; // Use proper type instead of `any`
  slectedSku: any[];
  focusFooter: string;

  newPurchaseForm: {
    data: {
      ETA_DATE: string;
      FNZ_USE_ID: string;
      PO_DATE: string;
      NOTES: string;
      REFERENCE_NUMBER: string;
      PREPARED_DATE: string;
      PURORD_ID: string;
      TERMS_CONDITION: string;
      USE_ID_APRVD_BY: string;
      USE_ID_COMPT_BY: string;
      USE_ID_PREPARED_BY: string;
      VEN_ID: string;
      VOID_FLAG: string;
      VOID_NOTES: string;
      WAR_ID: string;
    };
    action: string;
    method: string;
    username: string;
    type: string;
    tid: string;
  };

  OpenNewModall: boolean;
  openModallForm: boolean;
  purchseSubGridActF: Record<string, any>;
  headVis: boolean;
  subGridTotal: number;
  subGridActiveNewitems: boolean;
  SubGridDisAv: number;
  SubGridLCost: number;
  SubGridCostT: number;
  SubGridCaseValue: number;
  SubGridOhT: number;
  SubGridQuntT: number;
  SubGridNetCostT: number;
  PurchaseHead: any[];
  defHead: any[];
  purchaseMainGrid: any[];
  GridFilterState: Record<string, any>;
  GridFilterStateA: boolean;
  pageCount: number;
  FTTo: Record<string, any>;
  WareHouse: any[];
  selectedVid: number | null;
  SelectedWarid: Record<string, any>;
  PScreenS: Record<string, any>;
  CsvData: any[];
  // CsvData: CsvData
  subData: any[];
  subPayload: any | null;
  splitRowQuantity: number;
  splitPurchaseRowQuantity: number;
  splitDrawer: boolean;
  lotCreate: boolean;
  splitLotCreate: boolean;
  formSplitLotCreate: boolean;
  formOnSplitLotCreate: boolean;
  selectedSubOrderId: number | null;
  addNewRowFlag: boolean;
  onDeleteRows: boolean;
  mainLoader: boolean;
}