export interface PurchaseOrder {
    PO_CURRENT_STATUS?: string
    PURORD_ID?: string
    PO_NUMBER?: string
  }
  
  export interface CheckedItem {
    rowI: number
    rowData: any
  }
  
  export interface ApiDataItem {
    api: string
    payload: any
    func: (data: any) => void
    token: string | null
    title?: string
    pagination?: boolean
  }
  
  export interface ApiDataItem {
    api: string
    payload: any
    func: (data: any) => void
    token: string | null
    title?: string
    pagination?: boolean
  }