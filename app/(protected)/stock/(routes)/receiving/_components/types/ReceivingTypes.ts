export interface SubGridItem {
  BOt: number;
  CaseQty: number;
  OhT: number;
  Oqty: number;
  QtyR: number;
}

export interface ReceivingDetailData {
  FINAL_DATE: string;
  PREPARED_DATE: string;
  ADDRESS_1: string;
  BIN: null | string;
  COMPLETED_FLAG: 'Y' | 'N' | string;
  COUNTRY: string;
  EXCHANGE_RATE: number;
  INVENTORY: string;
  INVREC_ID: number;
  PO_DATE: string; // ISO date string
  PO_DATE_PDF: string;
  PO_NUMBER: string;
  PROVINCE: string;
  PURCHASE_NOTES: null | string;
  PURCHASE_REFERENCE_NUMBER: null | string;
  PURORD_ID: number;
  QUARANTINE_FLAG: string;
  RACK: null | string;
  RECEIVING_NUMBER: string;
  RECEIVING_STATUS: string;
  RECIEVING_NOTES: null | string;
  RECIEVING_REFERENCE_NUMBER: null | string;
  REC_COMPLETE_DATE: string; // ISO date string
  REC_DATE: string; // ISO date string
  REC_DATE_PDF: string;
  RELEASED_DATE: string; // ISO date string
  RELEASED_FLAG: 'Y' | 'N' | string;
  RFP_DATE: null | string;
  SHELF: null | string;
  SUPPLIER: string;
  SUPPLIER_DESCRIPTION: string;
  SUPPLIER_EMAIL: string;
  SUPPLIER_INVOICE_DATE: null | string;
  SUPPLIER_INVOICE_DUE_DATE: null | string;
  SUPPLIER_INVOICE_NUMBER: null | string;
  SUPPLIER_PHONE: string;
  TERMS_CONDITION: null | string;
  VEN_ID: number;
  VOID: 'Y' | 'N' | string;
  VOID_NOTES: null | string;
  WAREHOUSE_CODE: null | string;
  WAR_ID: null | number;
  city: string;
}

export interface AuditRowDataType {
  DATES: string;
  LOG_LEVEL: number;
  MESSAGE: string;
  PI_OFFSET_CONV_DATES: string | null;
  RNUM: number;
  SOURCE_ORASEQ: number;
  TOTALROW: number;
  USERNAME: string;
  USER_ID: number;
}

export interface ReceivingDetailDataTypes {
  ADDRESS_1: string;
  BIN: string | null;
  COMPLETED_FLAG: string;
  COUNTRY: string;
  EXCHANGE_RATE: number;
  INVENTORY: string;
  INVREC_ID: number;
  PO_DATE: string; // ISO date string
  PO_DATE_PDF: string; // ISO date string
  PO_NUMBER: string;
  PROVINCE: string;
  PURCHASE_NOTES: string | null;
  PURCHASE_REFERENCE_NUMBER: string | null;
  PURORD_ID: number;
  QUARANTINE_FLAG: string;
  RACK: string | null;
  RECEIVING_NUMBER: string;
  RECEIVING_STATUS: string;
  RECIEVING_NOTES: string | null;
  RECIEVING_REFERENCE_NUMBER: string | null;
  REC_COMPLETE_DATE: string; // ISO date string
  REC_DATE: string; // ISO date string
  REC_DATE_PDF: string; // ISO date string
  RELEASED_DATE: string; // ISO date string
  RELEASED_FLAG: "Y" | "N";
  RFP_DATE: string | null;
  SHELF: string | null;
  SUPPLIER: string;
  SUPPLIER_DESCRIPTION: string;
  SUPPLIER_EMAIL: string;
  SUPPLIER_INVOICE_DATE: string | null;
  SUPPLIER_INVOICE_DUE_DATE: string | null;
  SUPPLIER_INVOICE_NUMBER: string | null;
  SUPPLIER_PHONE: string;
  TERMS_CONDITION: string | null;
  VEN_ID: number;
  VOID: "Y" | "N";
  VOID_NOTES: string | null;
  WAREHOUSE_CODE: string | null;
  WAR_ID: number | null;
  city: string;
}
export interface InputValues {
  note: string;
  ref: string;
  date: string;
}

export interface ReceivingDetailItem {
  QTY_CONVERSION: any;
  INVRECDET_ID: any;
  INVREC_ID: any;
  PAR_ID: any;
  DESCRIPTION: string;
  QUANTITY: number;
  DELETED_FLAG: string;
  COST: number;
  WORORD_ID: any;
  CONVERT_QTY: number;
  USE_ID: string;
  INVPARLOT_ID: any;
  PURORDDET_ID: any;
  SHELF: string;
  RACK: string | null;
  BIN: string | null;
  QUARANTINE_FLAG: any;
  WAR_ID: any;
  READY_FOR_RESTOCK_FLAG: string;
  BACK_ORDER_FLAG: string;
  QTY_ORDERED: number;
  BO_QUANTITY: number;
}

export interface ReceivingItem {
  QTY_ONHAND: number;
  QTY_ORDERED: number;
  FINAL_DATE: string;
  FINZ_USE_ID: string;
  INVREC_ID: number;
  PREPARED_DATE: string;
  PURORD_ID: number;
  RECEIVING_DATE: string;
  RECEIVING_NUMBER: string;
  RELEASED_FLAG: string;
  SUPPLIER_INVOICE_NUMBER: string;
  SUP_INVOICE_DATE: string;
  SUP_INVOICE_DUE_DATE: string;
  TERMS_CONDITION: string;
  USE_ID_PREPARED_BY: string;
  USE_ID_RELEASED_BY: string;
  VEN_ID: number;
  VOID_FLAG: string;
  VOID_NOTES: string;
  WAR_ID: number;
  REFERENCE_NUMBER: string;
  NOTES: string;
  RECIEVING_REFERENCE_NUMBER?: string;
  RECIEVING_NOTES?: string;
  SUPPLIER_PHONE?: string;
  SUPPLIER_EMAIL?: string;
  REC_DATE?: string;
  BACK_ORDER_FLAG: string;
  BIN: null;
  CONVERT_QTY: any;
  COST: number;
  DELETED_FLAG: string;
  DESCRIPTION: string;
  INVPARLOT_ID: any;
  INVRECDET_ID: any;
  PAR_ID: any;
  PURORDDET_ID: null;
  QUANTITY: number;
  QUARANTINE_FLAG: string;
  RACK: null;
  READY_FOR_RESTOCK_FLAG: string;
  SHELF: null;
  USE_ID: string;
  BO_QUANTITY: number;
  WORORD_ID: null;
  SUPPLIER: string;
}


export interface ReceivingState {
  subGridState: any[];
  receivingDetails: Record<string, any>;
  formIndex: any;
  FormStatus: any;
  postReceiving: ReceivingItem[];
  postReceivingDetail: ReceivingDetailItem[];
  wareHouse: Warehouse[];
  postFinalize: Record<string, any>;
  receivingOrderList: any[];
  postSales: any[];
  postRByPO: Record<string, any>;
  Refresh: boolean;
  closeModal: boolean;
  openModallForm: boolean;
  isDrawr: boolean;
  colaps: boolean;
  mGSubDataDet: ReceivingDetailItem[];
  mGPRData: any[];
  mGDetils: {
    INVREC_ID?: string;
    PURORD_ID?: string;
    [key: string]: any;
  };
  warId: { WAR_ID: string };
  mGWarId: Record<string, any>;
  mGSubGridData: any[];
  subGridCellTData: any;
  isCheckedFItem: any[];
  inputValues: InputValues;
}
export interface AuditLogEntry {
  DateTime: string;
  Message: string;
  User: string;
  [key: string]: any;
}

export interface HeadItem {
  title: string;
  slector?: string;
  Wid: number;
}

export interface CheckedItem {
  rowI: number;
  rowData: AuditLogEntry;
}
export interface ReceivingApiResponse {

  Result: {
    Results: ReceivingItem[];
    Table1: ReceivingDetailItem[];
    Table2: any[]; // replace `any` with a specific type if you have the shape of Table2
  };
}

export interface ApiResponse {
  Result: {
    Table1: AuditLogEntry[];
    [key: string]: any;
  };
}
export interface ReceivingFormProps {
  setPdf?: React.Dispatch<React.SetStateAction<any>>;
  pdf?: any;
  setPdfModal: React.Dispatch<React.SetStateAction<boolean>>;
  pdfModal: boolean;
}
export interface ReceivingData {
  SUPPLIER?: string;
  [key: string]: any;
}

export interface ReceivingFormHeaderProps {
  supplier: any;
  index: number;
  // setPdf?: React.Dispatch<React.SetStateAction<boolean>>;
  setPdf?: React.Dispatch<React.SetStateAction<PdfData>>;
  // pdf?: boolean | undefined;
  pdf?: PdfData;
  setPdfModal: React.Dispatch<React.SetStateAction<boolean>>;
  pdfModal: boolean;
}
export interface ModifiedPayload {
  BACK_ORDER_FLAG: string;
  BIN: string | null;
  CONVERT_QTY: number;
  COST: number;
  DELETED_FLAG: string;
  DESCRIPTION: string;
  INVPARLOT_ID: string | null;
  INVRECDET_ID: string | null;
  INVREC_ID: number;
  PAR_ID: string | null;
  PURORDDET_ID: string | null;
  QUANTITY: number;
  QUARANTINE_FLAG: string;
  RACK: string | null;
  READY_FOR_RESTOCK_FLAG: string | null;
  SHELF: string | null;
  USE_ID: string;
  WAR_ID: string | null;
  BO_QUANTITY: number;
  WORORD_ID: string | null;
}
export interface RowData {
  INVRECDET_ID: number; // Or string, depending on your data
  BO_QUANTITY: number;
  BACK_ORDER_FLAG?: string;
}

export interface ReceivingQtyInputProps {
  data: number;
  id: string | number; // Depending on your needs
  rowData: RowData;
}
export interface ReceivingTooltipProps {
  content: "High" | "Medium" | "Low" | "RE-STOCK" | "In Process" | "New" | "Reverse" | string;
  children: React.ReactNode;
}
export interface PdfData {
  title: string;
  pdfUrl: string;
}

// Define the props interface for FormBtnDropdown
// export interface FormBtnDropdownProps {
//   pdfModal: boolean;
//   setPdfModal: React.Dispatch<React.SetStateAction<boolean>>;
//   pdf: boolean | undefined;
//   setPdf: React.Dispatch<React.SetStateAction<boolean>> | undefined;
//   handleApplyQty: () => void;
//   handleRestock: () => void;
//   eMessage: string;
//   setIsErrorMessage: React.Dispatch<React.SetStateAction<boolean>>;
//   isEMessage: boolean;
// }

export interface FormBtnDropdownProps {
  pdfModal: boolean;
  setPdfModal: React.Dispatch<React.SetStateAction<boolean>>;
  pdf: PdfData;
  setPdf: React.Dispatch<React.SetStateAction<PdfData>>;
  handleApplyQty: () => void;
  handleRestock: () => void;
  eMessage: string;
  setIsErrorMessage: React.Dispatch<React.SetStateAction<boolean>>;
  isEMessage: boolean;
}

export type RecStatus =
  | "IN PROCESS"
  | "NEW"
  | "Void"
  | "RE-STOCKED"
  | "Reversed"
  | "READY FOR RELEASE"
  | string; // fallback to allow any string

export interface RecStatusCellProps {
  data: RecStatus;
}
export type RecActiveStatus = "RE-STOCKED" | string;
export interface RecActiveGridStatusProps {
  data: RecActiveStatus;
}
export interface ReceivingActionProps {
  data: string; // The status, e.g. "IN PROCESS", "NEW", etc.
  rowData?: {
    PURORD_ID?: string;
    [key: string]: any;

  };
}
export interface ApiRequestConfig {
  api: string;
  payload: any;
  func: (data: any) => void;  // Adjust the callback function signature as needed
  token: string | null;
  title: string;
  pagination?: boolean; // Optional if pagination logic is involved
}
export interface ReceivingDrawerProps {
  suplier: string; // Adjust this type based on the actual data
  btnText: string;
}
export interface FilterState {
  Stn: string;
  Rn: string;
  St: string;
  Wn: string;
  Df: string;
  Dt: string;
  WnI: string;
}

// Define types for stock order and warehouse lists
export interface StockOrder {
  PO_NUMBER: string;
}

export interface Warehouse {
  WAREHOUSE: string;
  WAR_ID: string;
  [key: string]: string
}

// Define the props for the ReceivingFiltration component
export interface ReceivingFiltrationProps {
  filterState: FilterState;
  setFilterState: (state: FilterState) => void;
  reset: boolean;
  setReset: (state: boolean) => void;
}
export interface ReceivingResult {
  REC_DATE: string;
  FINAL_DATE: string;
  FINZ_USE_ID: string;
  INVREC_ID: number;
  PREPARED_DATE: string;
  PURORD_ID: number;
  RECEIVING_DATE: string;
  RECEIVING_NUMBER: string;
  RELEASED_FLAG: string;
  SUPPLIER_INVOICE_NUMBER: string;
  SUP_INVOICE_DATE: string;
  SUP_INVOICE_DUE_DATE: string;
  TERMS_CONDITION: string;
  USE_ID_PREPARED_BY: string;
  USE_ID_RELEASED_BY: string;
  VEN_ID: number;
  VOID_FLAG: string;
  VOID_NOTES: string;
  WAR_ID: number;
  REFERENCE_NUMBER: string;
  NOTES: string;
  RECIEVING_REFERENCE_NUMBER?: string;
  RECIEVING_NOTES?: string;
  SUPPLIER_PHONE?: string;
  SUPPLIER_EMAIL?: string;
  PO_DATE?: string;
  PO_NUMBER?: string;
  SUPPLIER?: string
}

export interface ReceivingTable {
  QTY_CONVERSION: any;
  BACK_ORDER_FLAG: string;
  BIN: string | null;
  CONVERT_QTY: number;
  COST: number;
  DELETED_FLAG: string;
  DESCRIPTION: string;
  INVPARLOT_ID: string | null;
  INVRECDET_ID: string | null;
  INVREC_ID: number;
  PAR_ID: string | null;
  PURORDDET_ID: string | null;
  QUANTITY: number;
  QUARANTINE_FLAG: string;
  RACK: string | null;
  READY_FOR_RESTOCK_FLAG: string;
  SHELF: string | null;
  USE_ID: string;
  WAR_ID: number;
  WORORD_ID: string | null;
}

export interface GetDataResponse {

  Result: {
    Results: ReceivingResult[];
    Table1: ReceivingTable[];
  };
}
export interface GridHead {
  title: string;
  slector: string;
  Wid: number;
  filter?: string;
  Modal?: React.FC<any>;
  Drawer?: React.FC<any>;
  More?: React.FC<any>;
  Status?: React.FC<any>;
  date?: boolean;
  customComp?: React.FC<any>;

}

export interface SubRowData {
  LOT_NUMBER: string;
  EXPIRY_DATE: string;
  SKU_MANUFACTURE: string;
  DESCRIPTION: string;
  QTY_ONHAND: number;
  QTY_ORDERED: number;
  REORDERING_UOM: string;
  QUANTITY: number;
  BO_QUANTITY: number;
}

export interface GridDataItem {
  RECEIVING_STATUS: string;
  INVREC_ID: string;
  [key: string]: any;
  Result: {
    Table1: SubData[];
  };
}

export interface SubData {
  id: string;
  product: any[];
  form: any[];


}

export interface ReceivingQtyInputProps {
  data: number;
  id: string | number;
  rowData: RowData
}
export type ReceivingSelectedModalProps = {
  isOpen: boolean;
  closeModal: () => void;
  checkedItems: number;
};
export type ReceivingStatusProps = {
  data: string;
};