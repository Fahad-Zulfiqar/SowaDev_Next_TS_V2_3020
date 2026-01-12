// customer.types.ts

export interface FilterState {
    Cn: string;
    Ca: string;
    City: string;
    Pg: string;
    PgId: string;
    Ct: string;
  }
  
  export interface CustomerFilterProps {
    filterState: FilterState;
    setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
    reset: boolean;
    setReset: React.Dispatch<React.SetStateAction<boolean>>;
  }
  
  export interface PurchaseGroup {
    CODE: string;
    PURGRO_ID: string;
  }
 export interface CustomerStatusProps {
    rowData: {
      ACTIVE_FLAG?: string;
      [key: string]: any;
    };
  }

  export interface CustomerRowData {
    MASS_CUSTOMER_FLAG?: string;
  }

  export interface CustomerRowData {
    ADDRESS_1?: string;
    CITY?: string;
    PROVINCE?: string;
    POSTAL_CODE?: string;
    MASS_CUSTOMER_FLAG?: string;
    ACTIVE_FLAG?: string;
    // ... extend with more fields if needed
  }

  // interface Column {
  //   title: string;
  //   slector: string;
  //   Wid: number;
  //   filter?: string;
  //   Modal?: React.FC;
  //   Drawer?: React.FC<{ index: any }>;
  //   customComp?: React.FC<any>;
  //   date?: boolean;
  //   Status?: React.FC<any>;
  // }
  
 export interface GridConfig {
    colmnList: {
      colmn: any;
      setColmn: any;
    };
    subColumnList?: {
      subComln: any;
      setSubColmn: any;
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
      addFooterComp: boolean;
      addFooterSubComp: boolean;
    };
    checkBox: {
      selectedRow: (index: any, data: any) => void;
      checked: (rowI: number, rowData: any) => boolean;
      handleCheckboxChange: (rowI: number, rowData: any) => void;
    };
    subGridActive?: {
      subActiveKey: string;
      subInActiveVal: number;
      subGridOpen: (data: any) => void;
      idKey: string;
    };
    MoreOpt?: React.FC<any>;
    paginationList?: {
      fixHight: string;
      pagination: boolean;
    };
    ref: React.RefObject<any>;
    fixHight?: boolean;
  }

  export interface CustomerIndex {
    CUS_ID: number | string;
  }

  
  export interface CustomerMoreOptionProps {
    index: number;
    rowData: {
      CUSARTAX_ID?: string;
      TAX_ID?: string;
      TAX_PERCENTAGE_RATE?: number;
      [key: string]: any;
    };
  }

  // customer.types.ts

// Represents a single part price override item
export interface PartPriceOverrideItem {
  PAR_ID: string;
  SKU: string;
  SKU_DESCRIPTION: string;
  MSRP: number;
  LIST_PRICE: number;
  BOLTON_FLAG: string;
  [key: string]: any; // In case there are additional fields
}

// Represents a checked row item in GridTable
export interface CheckedItem {
  rowI: number;
  rowData: PartPriceOverrideItem;
}

export interface CustListPriceProps {
  rowData: PartPriceOverrideItem;
  id?: string | number;
  index?: number;
  data: number;
}

export interface AccessFlag {
  ALLOW_ADMIN_OVERRIDE?: boolean;
  // Add other properties if needed
}



  