export interface NewPurchaseFormHeaderProps {
    suplier?: any
    postNewIssue?: () => void
    postNewOrder?: () => void
    updatePostNew?: () => void
    setIsDrawer?: (value: boolean) => void
    setEMessage?: (message: string) => void
    setIsErrorMessage?: (value: boolean) => void
    isDrawer?: boolean
    isEMessage?: boolean
    eMessage?: string
  }

  export interface NewPurchaseLeftFormProps {
    phone: string
    email?: string
    address?: string
    waraddress?: string
    setAddress: (address: string) => void
    setEmail: (email: string) => void
    setPhone: (phone: string) => void
    setWarAddress: (warAddress: string) => void
  }
  
  export interface VenderListData {
    email?: string
    address?: string
    phone?: string
  }
  
  export interface DropdownOption {
    WAREHOUSE: string
    WAR_ID: string
    [key: string]: any
  }

 export  interface VendorOption {
    VEN_ID?: string
    SUPPLIER: string
    [key: string]: any // For any additional properties
  }
  
  export interface VendorData {
    ven_id: string
    po_date: string
    prepared_date: string
  }

  export interface Warehouse {
    WAREHOUSE: string
    WAR_ID: string
    // Add other properties if they exist in your warehouse objects
  }

  export interface RpcPayload<T> {
    data: T
    action: string
    method: string
    username: string
    type: "rpc"
    tid: string
  }
  
  
  export interface PurchaseOrderData {
    APPROVED_FLAG?: string
    // Add other properties from postPurchaseOrder here
    [key: string]: any
  }
  
  
  export interface PurchaseDetail {
    QUANTITY: number
    COST: number
    NET_COST: number
    DESCRIPTION?: string
    LOT_NUMBER?: string | null
    PURORD_ID?: string
  }
  
  export interface FormData {
    PO_DATE?: string
    SUPPLIER?: string
    PHONE_1?: string
    EMAIL?: string
    NOTES?: string
  }
  
  export interface PurchaseDetail {
    QUANTITY: number
    COST: number
    NET_COST: number
    DESCRIPTION?: string
    LOT_NUMBER?: string | null
    PURORD_ID?: string
  }
  
  export interface WareHouseItem {
    WAR_ID: string
    ADDRESS_1?: string
    SALES_PRIORITY?: number | string // From your priority reducer
    // Add other properties that exist in your warehouse items
    [key: string]: any // Keep this if there are other dynamic properties
  }

  export interface RowData {
    PART_NUMBER: string // SKU/Product number
    DESCRIPTION?: string // Product description
    PAR_ID: string // Vendor Part/Product ID
    QUANTITY: number // Ordered quantity
    QTY_ONHAND: number // Quantity on hand
    COST: number // Item cost
    DISCOUNT: number // Discount percentage
    NET_COST?: number // Net cost (calculated)
    LAST_COST: number // Last cost
    CONVERSION_INTO_STOCKING_UOM: number // Conversion factor for UOM
    // The following are likely present but less certain:
    BARCODE_NUMBER?: string // Barcode (commented out in code)
    EXPIRY_DATE?: string // Expiry date (commented out in code)
    CaseQty?: number // Case quantity (used in column definitions)
    // These might be calculated fields:
    NET?: number // Net value (used in column definitions)
    Split?: any // Split information (commented out)
    Batch?: any // Batch information (commented out)
  }
  
  export interface Column {
    title: string
    slector: string
    Wid: number
    customComp?: React.ComponentType<any>
    b?: boolean
    tottal?: boolean
    TComp?: React.ComponentType<any>
    date?: boolean
  }
  
  export interface CheckedItem {
    rowI: number
    rowData: any
  }
  
  export interface DataCost {
    LCost: number
    NetCT: number
    AvDis: number
    CostT: number
    OhQnt: number
    OqT: number
    CaseV: number
  }