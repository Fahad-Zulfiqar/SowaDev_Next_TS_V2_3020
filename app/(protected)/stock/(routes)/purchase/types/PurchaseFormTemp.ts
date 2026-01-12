export interface PurchaseOrderItem {
    APPROVED_FLAG: "Y" | "N" | null
    COMPLETE_FLAG: "Y" | "N" | null
    ETA_DATE: string | null
    FNZ_FLAG: string | null
    FNZ_USE_ID: number | null
    NOTES: string | null
    PO_DATE: string | null
    PREPARED_DATE: string | null
    PURORD_ID: number
    REFERENCE_NUMBER: string | null
    TERMS_CONDITION: string | null
    USE_ID_APRVD_BY: number | null
    USE_ID_COMPT_BY: number | null
    USE_ID_PREPARED_BY: number | null
    VEN_ID: number | null
    VOID_FLAG: "Y" | "N" | null
    VOID_NOTES: string | null
    WAR_ID: number | null
    PO_NUMBER?: string
    PHONE_1?: string
    EMAIL?: string
    SUPPLIER?: string
  }
  
  export interface Payload {
    data: {
      PURORD_ID?: number | null
    }
    action: string
    method: string
    type: string
    tid: string
    username?: string
  }
  
  export interface PayloadLot {
    data: {
      PURORD_ID?: number | null
      // For other payloads, add additional properties here
    }
    action: string
    method: string
    type: string
    tid: string
    username?: string
  }