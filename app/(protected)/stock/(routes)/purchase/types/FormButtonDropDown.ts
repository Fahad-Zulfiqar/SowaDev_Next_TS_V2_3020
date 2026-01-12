export interface PdfData {
    title: string
    pdfUrl: string
  }
  
  export interface FormBtnDropdownProps {
    postNewIssue: () => void
    postNewOrder: () => void
    updatePostNew: () => void
    setIsDrawer: (value: boolean) => void
    setEMessage: (message: string) => void
    setIsErrorMessage: (isError: boolean) => void
    isEMessage: boolean
    eMessage: string
    pdfModal: boolean
    setPdfModal: (value: boolean) => void
    pdf: PdfData
    setPdf: (value: PdfData) => void
  }
  
  export interface BaseRpcPayload {
    action: "InventoryWeb" // Fixed value in all payloads
    method: string // Varies per endpoint
    username: string // Usually "admin" or from PurchaseDetails
    type: "rpc" // Fixed value
    tid: "144" // Fixed value
    data: unknown // Varies per endpoint
  }
  
  export interface PurchaseOrderData {
    // Status Flags
    APPROVED_FLAG: "Y" | "N"
    COMPLETE_FLAG: "Y" | "N"
    VOID_FLAG: "Y" | "N"
  
    // Identifiers
    PURORD_ID: string
    VEN_ID: string
    PREPARED_BY: string
  
    // Dates
    ORDER_DATE?: string
    APPROVAL_DATE?: string
    COMPLETION_DATE?: string
  
    // Financials
    TOTAL_AMOUNT?: number
    TAX_AMOUNT?: number
    DISCOUNT_AMOUNT?: number
  
    // Vendor Information
    VENDOR_NAME?: string
    VENDOR_CODE?: string
  
    // System Fields
    CREATED_BY?: string
    CREATED_DATE?: string
    MODIFIED_BY?: string
    MODIFIED_DATE?: string
  
    // Additional Metadata
    CURRENCY?: string
    PAYMENT_TERMS?: string
    SHIPPING_METHOD?: string
    NOTES?: string
  
    // Flags for special cases
    IS_URGENT?: "Y" | "N"
    IS_RUSH_ORDER?: "Y" | "N"
  }
  
  export interface BaseRpcPayload {
    action: "InventoryWeb"
    method: string
    username: string
    type: "rpc"
    tid: "144"
  }
  
  export interface OrderPayload extends BaseRpcPayload {
    data: PurchaseOrderData
  }
  