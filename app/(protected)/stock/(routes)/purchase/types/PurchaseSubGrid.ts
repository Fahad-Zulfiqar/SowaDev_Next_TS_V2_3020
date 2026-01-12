export interface ProductData {
  PURORDDET_ID: string
  COST: number
}

export interface PurchaseSubData {
  id: string
  product: ProductData[]
}

export interface RowData {
  [x: string]: any
  rowData: {
    PURORD_ID: string
    PART_NUMBER: string
    PART_DESCRIPTION: string
    id?: string
    QUANTITY?: number
    PAR_ID: number
    COST?: number
    PURORDDET_ID?: string
  }
}

export interface PurchaseGridProps extends RowData {
  data: any
  index: number
  id: string
  obj: any
}


export interface TabData {
  title: string
  hidden?: boolean
  def?: boolean
  [key: string]: any
}

export interface StatusOption {
  option: string
}

export interface FilterState {
  sku?: string
  Po?: string
  St?: string
  Sp?: string
  Df?: string
  Dt?: string
  [key: string]: any
}

export interface DropdownOption {
  PAR_CODE?: string
  PAR_ID?: string
  PO_NUMBER?: string
  SUPPLIER?: string
  VEN_ID?: string
  [key: string]: any
  option?: string
}
