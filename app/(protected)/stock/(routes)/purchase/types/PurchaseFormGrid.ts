export interface GridColumn {
    title: string
    slector?: string
    Wid?: number
    customComp?: React.ComponentType<any>
    b?: boolean
    tottal?: boolean
    TComp?: React.ComponentType<any>
    date?: boolean
    hidden?: boolean
    def?: boolean
  }
  
  export interface RowData {
    QUANTITY: number
    COST: number
    PART_NUMBER?: string
    PART_DESCRIPTION?: string
    PAR_ID?: string
    QTY_ONHAND?: number
    DISCOUNT?: number
    NET?: number
    LAST_COST?: number
    CONVERSION_INTO_STOCKING_UOM?: number
    CaseQty?: number
    READY_FOR_RECEIVING_FLAG?: string
    NET_COST?: number
    [key: string]: any
  }
  
  export interface CheckedItem {
    rowI: number
    rowData: RowData
  }

  export interface PurchaseGridCaseProps {
    data: any // Replace with specific type if possible
    rowData: {
      QUANTITY: number
      CONVERSION_INTO_STOCKING_UOM: number
    }
  }
  
  
export interface PurchaseGridCostProps {
  data?: number | null
  index: number
  rowData: {
    PAR_ID: number
    // Add other properties from rowData as needed
  }
}

export interface PurchaseGridLCostProps {
  data?: number | null
  index: number
  rowData: {
    // Define your rowData properties here if needed
  }
}

export interface UpdateCostData {
  cost: number
  indexR: number
}

export interface PurchaseGridOrdQntProps {
  data: number
  index: number
  rowData: {
    PAR_ID: number
    QUANTITY?: number
    [key: string]: any // For any additional properties
  }
}

export interface SkuItem {
  PAR_ID: string
  PAR_CODE: string
}

export interface DropdownOption {
  value: string
  label: string
}

export interface PurchaseGridSkuProps {
  data: string
  rowData: any
  index: number
}

export interface PurchaseGridUomProps {
  rowData?: {
    REORDERING_UOM?: string | null
  }
}

export interface SplitLotProps {
  data: any
  rowData: {
    PURORD_ID: string
    LOT_NUMBER?: string
    id?: string
  }
  index: number
}
export interface LotData {
  data: LotOption[]
  newLot: string
}
export interface LotOption {
  LOT_NUMBER: string
  PAR_ID: string
  EXPIRY_DATE?: string
  INVPARLOT_ID?: string
}

export interface UpdatedData {
  id: string
  inv: string
  indexR: number
  exp: string
}

export interface ArrItem {
  id: string
  inv: string
  indexR: number
  exp: string
}

export interface SkuModallProps {
  isOpen: boolean
  onClose: () => void
  heading: string
  setOpen?: React.Dispatch<React.SetStateAction<boolean>>;
  cancelButtonRef: React.RefObject<HTMLButtonElement | null>;

}

export interface TableHeader {
  title: string
  slector?: string
  Wid?: number
  customComp?: React.ComponentType<any>
}

export interface SplitItem {
  QUANTITY: number
  LOT_NUMBER?: string
  // Add other properties as needed
}

export interface CheckedItem {
  rowI: number
  rowData: RowData
}

// More complete version based on usage patterns:
export interface PurchaseOrderDetail {
  QUANTITY: number
  LOT_NUMBER?: string
  PAR_ID: string | number
  PAR_CODE?: string
  PURORD_ID: string | number
  PURORDDET_ID: string | number
  COST: number
  DESCRIPTION?: string
  WAR_ID?: string | number
  UOM?: string
  STATUS?: string
  CREATED_DATE?: string
  // Add any other fields that exist in your actual data
}

// For the checked items state
export interface CheckedRow {
  rowI: number
  rowData: PurchaseOrderDetail
}

// For the table headers configuration
export interface GridColumn {
  title: string
  selector?: string
  Wid?: number
  customComp?: React.ComponentType<any>
  sortable?: boolean
  format?: (value: any) => React.ReactNode
}

export interface PurchaseFGridTotalProps {
  data?: any 
  rowData: {
    QUANTITY: number
    COST: number
    [key: string]: any 
  }
}