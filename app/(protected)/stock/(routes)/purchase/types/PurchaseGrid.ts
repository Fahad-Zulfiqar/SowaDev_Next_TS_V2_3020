
export interface PurchaseGridAddProps {
    title: string
  }
  
  
  export interface PayloadData {
    ETA_DATE: string;
    FNZ_USE_ID: string;
    PO_DATE: string;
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
  }
  
  export interface Payload {
      data: PayloadData
      action: string;
      method: string;
      username: string;
      type: string;
      tid: string;
  }
  
  export interface IssueItem {
    APPROVED_FLAG: 'Y' | 'N';
    ETA_DATE: null | string;
    FNZ_FLAG: 'Y' | 'N';
    FNZ_USE_ID: string;
    NOTES: null | string;
    PO_DATE: string;
    PREPARED_DATE: string;
    PURORD_ID: string;
    REFERENCE_NUMBER: null | string;
    USE_ID_APRVD_BY: string;
    USE_ID_COMPT_BY: string;
    USE_ID_PREPARED_BY: string;
    VEN_ID: string;
    VOID_FLAG: string;
    VOID_NOTES: null | string;
    WAR_ID: string;
  }
  
  export type IssuePayload = IssueItem[];
  
  export  interface SelectOption {
      value: string;
      label: string;
    }