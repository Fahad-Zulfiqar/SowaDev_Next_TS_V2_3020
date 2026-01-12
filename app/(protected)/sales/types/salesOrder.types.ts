export interface SalesOrderState {
    loading: boolean;
    dataList: Record<string, any>;
    ncWebOrder: Record<string, any>;
    boltonWebOrder: Record<string, any>;
    partList: any[];
    customerList: any[];
  }
  
  export interface SetSalesStatePayload {
    title: keyof SalesOrderState;
    value: any;
  }
  

  export interface SalesOrderApiPayload {
    [key: string]: any;
  }
  
  export interface SalesOrderApiCall {
    post: (request: SalesOrderApiRequest) => Promise<any>;
  }
  
  export interface SalesOrderApiRequest {
    ENDPOINT: string;
    PAYLOAD: {
      action: string;
      method: string;
      data: {
        BOLTON_ORDER_FLAG: string;
        CUS_ID: string;
        EUT_ORDER_FLAG: string;
        FINZ_FLAG: null;
        INVALID_ORDER_FLAG: string;
        LOC_ID: string;
        OFFSET: string;
        ORDER: string;
        RNUM_FROM: number;
        RNUM_TO: number;
        SEARCH: string;
        SO_STATUS: string;
        SPS_ORDER_FLAG: string;
        VOID_FLAG: null;
        WEB_ORDER_FLAG: string;
      };
    };
  }

export interface FilterState {
    SkuN: string;
    Sku: string;
    SoSt: string;
    Cus: string;
    CusI: string;
    Ch: string;
    Df: string;
    Dt: string;
  }
  
  export interface Option {
    option: string;
  }
  
 export interface Customer {
    CUSTOMER_NAME: string;
    CUS_ID: string;
  }
  
  export interface SalesOrderFilterProps {
    filterState: FilterState;
    setFilterState: (state: FilterState) => void;
    reset: boolean;
    setReset: (val: boolean) => void;
  }

 export interface SalesOrderCustTypeProps {
    rowData: {
      MASS_CUSTOMER_FLAG?: "Y" | "N" | string;
    };
  }

  // salesOrder.types.ts

export interface GridHead {
    title: string;
    slector: string;
    Wid?: number;
    customComp?: React.FC<any>;
  }
  
  export interface RowItem {
    [key: string]: any; // or define exact fields if known
  }
  
  export interface CheckedItem {
    rowI: number;
    rowData: RowItem;
  }
  

  export interface GridConfig {
    colmnList: {
      colmn: any[];
      setColmn: React.Dispatch<React.SetStateAction<any[]>>;
    };
    title: {
      GridTitle: string;
      GridColor: string;
    };
    data: {
      Griddata: any[] | undefined;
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
      selectedRow: (index: number, data: any) => void;
      checked: (rowI: number, rowData: any) => boolean;
      handleCheckboxChange: (rowI: number, rowData: any) => void;
    };
    paginationList: {
      fixHight: string;
      pagination: boolean;
    };
    ref: React.RefObject<HTMLDivElement | null>; // ✅ <-- this is the key fix
    fixHight: boolean;
  }
  

  export interface SalesApiPayload {
    data: Record<string, string>;
    action: string;
    method: string;
    type: string;
    tid: string;
  }
  
  export interface PromotionApiDataItem {
    api: string;
    payload: SalesApiPayload;
    func: (data: any) => void;
    token: string | null;
    title: string;
  }
  
  export interface SalesApiProps {
    PromotionApiData: PromotionApiDataItem[];
  }
  
  
  
  