export interface PurchaseFormHeaderProps {
    suplier: string
    setIsDrawer?: (value: boolean) => void
    isDrawer?: boolean
    setIsErrorMessage: (value: boolean) => void
    setEMessage: (value: string) => void
    pdfModal: boolean
    setPdfModal: (value: boolean) => void
    pdf: string
    setPdf: (value: string) => void
  }

  export interface PurchaseDetailsType {
    SUPPLIER?: string
    ADDRESS_1?: string
    PHONE_1?: string
    EMAIL?: string
    WAREHOUSE?: string
    PREPARED_BY?: string
    WAREHOUSE_ADDRESS?: string
  }

  export interface PurchaseOrderItem {
    NOTES?: string
    REFERENCE_NUMBER?: string
    // Add other properties if they exist
  }
  
  export interface AuditLogDateAndTimeProps {
    rowData: {
      DATES?: string // Made optional with '?' in case rowData might not have this property
    }
  }

export interface AuditLogMessageProps {
    rowData: {
      MESSAGE?: string // Optional in case rowData might not have this property
    }
  }

export interface AuditLogUserProps {
    rowData: {
      USERNAME?: string // Optional in case rowData might not have this property
    }
  }

  export interface DropdownRefType {
    focus: () => void
    // other methods if needed
  }
  
  export interface LotItem {
    LOT_NUMBER: string
    EXPIRY_DATE?: string
    PURCHASE_GROUP_COLOR?: string
    INVPARLOT_ID?: string
  }
  
  export interface RowData {
    LOT_NUMBER?: string
    NON_STOCK_ITEM_FLAG?: "Y" | "N"
    PAR_ID?: string
    PURORD_ID: string
    PART_NUMBER: string
  }
  
  export interface CustomLotcellProps {
    data?: any
    rowData: RowData
    index: number
  }
  
  export interface LotChangeEvent {
    PURCHASE_GROUP_COLOR: string
    LOT_NUMBER: string
  }
  
  export interface LotData {
    data: LotItem[]
    newLot: string
  }

  export interface DiscGridProps {
    data: number
    rowData: {
      DISCOUNT: number
      PAR_ID: number
    }
    index: number
  }
  
  export interface GridCountProps {
    index: number
  }

  export interface NetCostGridProps {
    data?: number
    rowData: {
      NET_COST?: number
      COST: number
      PAR_ID: number
    }
    index: number
  }

  export interface PurchaseaddSubgridProps {
    title: string
    id: string | number
  }
  
  export interface SkuItem {
    PAR_ID: string | number
    PAR_CODE: string
    DESCRIPTION: string
    OH_QUANTITY: number
    WAR_ID?: string | number
    // Add other properties as needed
  }
  
  export interface RowDataItem {
    QUANTITY: string | number
    PART_NUMBER: string
    // Add other properties as needed
  }
  
  export interface Option {
    value: string
    label: string
  }

  export interface PurchaseDellProps {
    data?: any // Replace 'any' with a more specific type if possible
    index: number
    rowData: any // Replace 'any' with a more specific type if possible
  }

