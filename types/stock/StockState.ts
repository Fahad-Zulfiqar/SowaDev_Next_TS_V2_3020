export interface StockOrderMHeadProps{
  heading: string;
  ptext:string
}


// Add these to your types/stock/StockState.ts file
export interface SplitRightDrawerProps {
  id: string;
  rowId?: string;
  product?: Product[]; // or whatever type your product data is
}

// types/stock/StockState.ts

// Warehouse type
export interface WarehouseType {
  WAREHOUSE_CODE: string;
  DESCRIPTION: string;
  // Add other warehouse properties if needed
}

// Dropdown component props
export interface DropdownExampleProps {
  data?: {
    Result: WarehouseType[];
  };
}

// TopModal component props
export interface TopModalProps {
  isOpen: boolean;
  onClose: () => void;
  heading: string;
}

// Table head type
export interface TableHeadType {
  title: string;
  Wid?: number;
  slector?: string;
  filter?: string;
  customComp?: React.ComponentType<any>;
}

// Redux state types
export interface StockSlicesState {
  checkedItems: any[]; // Replace 'any' with your actual item type
  checkedItemsTopModal: any[]; // Replace 'any' with your actual item type
  validLocation: boolean;
  validWarehouse: boolean;
  // Add other state properties as needed
}

// Root state (if not already defined elsewhere)
export interface RootState {
  stockSlices: StockSlicesState;
  // Add other slices as needed
}

export type PriorityColors = {
  [key: string]: string;
  High: string;
  Medium: string;
  Low: string;
};

export type StatusColors = {
  [key: string]: string;
  Pending: string;
  Approved: string;
  Rejected: string;
  Completed: string;
};

export const priorityColors: PriorityColors = {
  High: "bg-red-500",
  Medium: "bg-yellow-500",
  Low: "bg-green-500",
};

export const statusColors: StatusColors = {
  Pending: "bg-gray-500",
  Approved: "bg-blue-500",
  Rejected: "bg-red-500",
  Completed: "bg-green-500",
};

export interface SubGridActionProps {
  data: number;
  rowData: any; // Replace 'any' with a more specific type if possible
  index: number;
  obj?: {
    form?: any; // Replace 'any' with a more specific type if possible
  };
  id: string | number;
}

export interface StSubSlectedModalProps {
  isOpen: boolean;
  closeModal: () => void;
  checkedItems: number;
  checkedItemsData: CheckedItem[];
  orderId: string | number | undefined;
  
}
export interface WarehouseLocationItem {
  LOCATION: string;
  SECTION: string;
  ROW: string;
  BIN: string;
  // Add other properties from the location items if needed
}

export interface ProductItem {
  INVSTODET_ID: string | number;
  QUANTITY: number;
  // Add other product properties if needed
}

export interface StockGridSkuProps {
  data: string;
  rowData: {
    WAR_ID: number;
    INVSTODET_ID: string | number;
    QUANTITY: number;
    USE_ID_ASSIGNED_TO: string | null;
    // Other rowData properties
  };
  index: number;
  id: string | number;
  obj: {
    form: any; // Replace with specific form type
    product: ProductItem[];
    // Other obj properties
  };
}
export interface SplitBinLocSelectProps {
  data: string;
  rowData: any; // Replace 'any' with proper type if you know the shape
  index: number;
}
// If adding to your types file (StockState.ts):
export interface AssignDrawerProps {
  id: string | number;
  rowId: string | number;
}

export interface AssignDrawerPropsCheckedItem {
  rowI: number;
  rowData: StockOrderDetailData;
}

export interface StockOrderDetailData {
  INVSTODET_ID?: string | number;
  SHELF?: string;
  RACK?: string;
  BIN?: string;
  LOT_NUMBER?: string;
  EXPIRY_DATE?: string;
  QUANTITY?: number;
  WAR_ID?: string | number;
  // Add any other properties your product data might have
}

export interface StockOrderSelectedModalProps {
  isOpen: boolean;
  closeModal: () => void;
  checkedItems: number; // or whatever type checkedItems should be
}

// In ../../../../../../../types/stock/StockState.ts
export interface StockOrderActionProps {
  data: string;
  rowData: any; // Replace 'any' with the actual type of rowData
  obj: any;     // Replace 'any' with the actual type of obj
}

// In ../../../../../../../types/stock/StockState.ts
export interface StockOrderFormModalProps {
  index: {
    INVSTO_ID: number | string;
    STOORD_NUMBER?: string;
    // Add other properties of index that you use
  };
}

export interface EditScreenSessionResponse {
  Result: Array<{
    SOURCE_NO: string;
    // Add other properties from the response you use
  }>; // Based on your usage where Result can be array or string
}


// types/stock/StockState.ts
export interface StockItem {
  SKU_MANUFACTURE: string;
  DESCRIPTION: string;
  LOCATION: string;
  LOT_NUMBER: string;
  EXPIRY_DATE: string;
  QTY_ONHAND: number;
  QTY_RECEIVED: number;
  QUANTITY: number;
  WAR_ID: number;
  INVENTORY: string;
  USE_ID_ASSIGNED_TO: number | null;
  LOT_RELEASE_FLAG: 'Y' | 'N';
  // Add other properties as needed
}

export interface StockOrderResponse {
  Result: {
    Results: Array<{
      INVSTO_ID: string;
      // Add other properties as needed
    }>;
    Table1: StockItem[];
  };
}

export interface ApiResponse {
  // Define the structure of your API response
  // This might be similar to StockOrderResponse or different
  // Adjust according to your actual API response
  data?: any;
  status?: number;
  // etc.
}

export interface OtherStockFormProps {
  warehouseId: number;
}

export interface DataResponse {
  Result: Product[];
  // Add other properties from your API response if needed
}

export interface Product  {
  WAR_ID: number;
  SKU_MANUFACTURE?: string;
  DESCRIPTION?: string;
  LOCATION?: string;
  LOT_NUMBER?: string;
  EXPIRY_DATE?: string;
  QTY_ONHAND?: number;
  QTY_RECEIVED?: number;
  QUANTITY?: number;
  // Add other product properties as needed
}

export interface CheckedItem {
  rowI: number;
  rowData: Product;
  SKU_MANUFACTURE?: string;
}

export interface FilterState {
  sku?: string;
  Po?: string;
  St?: string;
  Sp?: string;
}

export interface FormStockGridSkuProps {
  data: string; // The SKU data being displayed
  rowData: {
    WAR_ID: number;
    INVSTODET_ID: number;
    USE_ID_ASSIGNED_TO: number | null;
    QUANTITY: number;
    // Add other properties from rowData that you use
  };
  index: number; // The index of the row
}

export interface ReceivingDrawerProps {
  suplier?: any; 
  btnText: string;
}

export interface ApiData {
  api: string;
  payload: any;
  func: (data: any) => void;
  token: string | null;
  title: string;
  STOCK_ORD_STATUS: string;
  pagination?: boolean;
}

export interface ApiDataItem {
  STOORD_NUMBER: string;
  STOORD_DATE: string;
  RECEIVING_NUMBER: string;
  RECEIVING_DATE: string;
  STOCK_ORD_STATUS: string;
  INVENTORY: string;
  INVSTO_ID: number;
  TOTAL_PRODUCTS: number;
  // Add other properties as needed
}

export interface GetData {
  INVSTO_ID: number;
  STOORD_NUMBER: string;
  PURORD_ID?: number;
  PO_NUMBER?: string;
  // Add other properties as needed
}

export interface GridConfig {
  colmnList: {
    colmn: any[];
    setColmn: React.Dispatch<React.SetStateAction<any[]>>;
  };
  subColumnList: {
    subComln?: any[];
    setSubColmn?: React.Dispatch<React.SetStateAction<any[]>>;
    subColmn?: any[];
  };
  title: {
    GridTitle: string;
    GridColor: string;
  };
  data: {
    Griddata: any[];
    subGridData?: any[];
  };
  colapsList: {
    GridColaps: boolean;
    colaps: boolean;
    setColaps: React.Dispatch<React.SetStateAction<boolean>>;
    colapsfunc: () => void;
  };
  footerComp: {
    addButton?: boolean;
    addFooterComp: boolean;
    addFooterSubComp?: boolean;
    subAddButton?: boolean;
    GriddFooterAdd?: any;
    SubGriddFooterAdd?: any;
  };
  checkBox: {
    selectedRow: (index: any, data: any) => void;
    checked?: (rowI: number, rowData: any) => boolean;
    handleCheckboxChange?: (rowI: number, rowData: any) => void;
    handleSubCheckboxChange?: (rowI: number, rowData: any) => void;
    isSubChecked?: (rowI: number, rowData: any) => boolean;
  };
  subGridActive: {
    setHActive?: React.Dispatch<React.SetStateAction<{}>>;
    hActive?: any;
    subActiveKey: string;
    subInActiveVal: number;
    subGridOpen: (getData: GetData, perform: string) => void;
    idKey: string;
  };
  MoreOption?: any;
  paginationList?: {
    fixHight: string;
    pagination: boolean;
  };
  ref: React.RefObject<any>;
  fixHight?: boolean | string;
}

export interface AuditLogItem {
  DateTime: string;
  Message: string;
  User: string;
}

export interface AuditLogApiResponse {
  success: boolean;
  message?: string;
  data: AuditLogItem[];
}




export interface StockOrderDetail {
  [x: string]: any;

  INVSTODET_ID: string;
  INVSTO_ID: string;
  PAR_ID: string;
  DESCRIPTION: string;
  QUANTITY: number;
  COST: number;
  WORORD_ID?: string;
  QTY_CONVERSION?: number;
  USE_ID?: string;
  INVRECDET_ID?: string;
  INVPARLOT_ID?: string;
  RACK?: string;
  SHELF?: string;
  BIN?: string;
  WARSTOLOC_ID?: string;
  WAR_ID?: number;
  USE_ID_ASSIGNED_TO?: string;
  DELETED_FLAG?: string;
}

interface StockOrderForm {
  [x: string]: any;

  INVSTO_ID: string;
  WAR_ID: number;
  VEN_ID: number;
  STOORD_NUMBER: string;
  STOORD_DATE: string;
  REFERENCE_NUMBER: string;
  INVREC_ID: string;
  SALEORDRET_ID?: string;
  NOTES?: string;
  SUPPLIER_INVOICE_NUMBER?: string;
  USE_ID_PREPARED_BY?: string;
  PREPARED_DATE?: string;
  VOID_FLAG?: string;
  VOID_NOTES?: string;
  FINZ_USE_ID?: string;
  FINAL_DATE?: string;
  SUP_INVOICE_DATE?: string;
  SUP_INVOICE_DUE_DATE?: string;
  TERMS_CONDITION?: string;
  RACK?: string;
  SHELF?: string;
  BIN?: string;
  USE_ID_ASSIGNED_TO?: string;
  ASSIGNED_FLAG?: string;
}
export interface StockStatusProps {
  data: string;
}
export const statusColorMap: Record<string, string> = {
  "Full Transferred |Full Assigned": "bg-green-400",
  "NEW": "bg-cyan-400",
  "Not Assigned": "bg-zinc-400",
  "Initiated": "bg-gray-400",
  "Full Transferred | Partial Assigned": "bg-zinc-400",
  "Full Transferred |Not Assigned": "bg-indigo-500",
  "Partial Transferred |Not Assigned": "bg-sky-400",
  "Partial Transferred | Partial Assigned": "bg-orange-400",
};
interface Location {
  WARSTOLOC_ID: string;
  SECTION: string;
  ROW: string;
  BIN: string;
}



interface Vendor {
  VEN_ID: number;
  NAME: string;
  SUPPLIER?: string;
  ADDRESS_1?: string;  // Optional property
  PHONE_1?: string;    // Optional property
  EMAIL?: string;
}

interface User {
  USE_ID: number;
  NAME: string;
}


export interface SubCheckedItem {
  rowI: number;
  rowData: RowData;
}

export interface QtyChange {
  QUANTITY: number;
  INVSTO_ID: string;
}

export interface CommonStockData {
  LOT_RELEASE_FLAG: any;
  INVSTODET_ID: any;
  INVPARLOT_ID: any;
  SKU_MANUFACTURE?: string;
  DESCRIPTION?: string;
  LOCATION?: string;
  LOT_NUMBER?: string;
  EXPIRY_DATE?: string;
  QTY_ONHAND?: number;
  QTY_RECEIVED?: number;
  QUANTITY?: number;
  WAR_ID: number;
}
export interface Product extends CommonStockData {
  id: any;
  [key: string]: any;
  form: any;

}
export interface StockTooltipProps {
  content: string;
  children: any;
}
export interface CheckedItem {
  rowI: number;
  // rowData: CommonStockData;
  SKU_MANUFACTURE?: string | undefined;

}
export interface StockState {
  pageState: number;
  formIndex: { INVSTO_ID: string } | null;
  checkedItems: CheckedItem[];
  checkedItemsTopModal: CheckedItem[];
  validLocation: boolean;
  validWarehouse: boolean;
  isDrawr: boolean;
  isModal: boolean;
  colaps: boolean;
  Refresh: boolean;
  subPayload: {
    detailPayload: any;
    formPayload: any;
  } | null;
  subData: Product[]; // Consider refining based on actual expected data
  CsvData: any[];
  wareHouse: Warehouse[];
  stockOrderList: any[];
  mainLoader: boolean;
  stockOrderFormData: StockOrderForm[];
  stockOrderDetailData: StockOrderDetail[];
  stockOrderFormDataId: number | null;
  stockOrderDetailDataId: number | null;
  transferDrawer: boolean;
  multiTransferDrawer: boolean;
  assignDrawer: boolean;
  multiAssignDrawer: boolean;
  splitDrawer: boolean;
  SelectedWarid: Record<string, any>; // Consider defining a structure
  LocationsSet: Location[];
  userList: User[];
  LocationSecOptions: any[];
  LocationRowOptions: any[];
  LocationBinOptions: any[];
  splitRowQuantity: number;
  availableQuantity: number;
  VenderList: Vendor[];
  sessionId: string;
  selectTransferDrawer: boolean;
}

export interface RowData {
  WAR_ID: any;
  QUANTITY(QUANTITY: any): { payload: any; type: "stockSlice/setSplitRowQuantity"; };
  INVSTODET_ID: string; // or number, depending on the type in your API
  USE_ID_ASSIGNED_TO: string | null; // assuming it's a string or null
  LOT_RELEASE_FLAG: "N" | "Y"; // assuming it's a string with values "N" or "Y"
  INVPARLOT_ID: string; // or number, depending on the type in your API
}
export interface FormGridActionProps {
  data: number; // data can be 3909, 3024, or any other number
  rowData: RowData; // the type for rowData
}
export interface FormBtnDropdownProps {
  onApply: () => void;
}