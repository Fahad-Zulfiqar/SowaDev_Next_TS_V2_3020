import { ReactNode } from "react";

export interface PromoEditDetFormType {
    PROMO_CODE: string;
    NAME: string;
    ALL_MASS_CUSTOMERS_FLAG?: "Y" | "N";
    ALL_CUSTOMERS_FLAG?: "Y" | "N";
    ACTIVE_FLAG?: "Y" | "N";
    PROMO_ID: string;
    MINIMUM_QUANTITY: number;
    MAXIMUM_QUANTITY: string;
    PROMO_VALUE: string;
    PROMO_PERCENTAGE: string;
    PROMO_PRIORITY: number;
    ASSIGNED_CUS_IDS: string;
    ASSIGNED_CUSTOMERS: string;
    PAR_ID: string;
    PURGRO_ID: string;
    DESCRIPTION: string;
    PROMO_START_DATE: string;
    PROMO_END_DATE: string;
    PROMO_BASED_ON: string;
}

export interface PromotionState {
    formIndex: any | null;
    promoEditModal: boolean;
    promoEditDetForm: PromoEditDetFormType | null;
    newFormModal: boolean;
    customer: Customer[];
    partList: Part[];
    partLotList: any[];
    purchaseGroup: any[];
    promoEditDetFormLot: any[];
}
export interface Customer {
    CUS_ID: string;
    CUSTOMER_NAME: string;
    [key: string]: any;
}

export interface Part {

    PAR_ID: string | number;
    PAR_CODE: string;
    [key: string]: any;
    // other part properties
}

export interface Option {
    id: string;
    label: string;
}

export interface PromotionLeftProps {
    active: boolean;
    setActive: (value: boolean) => void;
    promoCode: string;
    setPromoCode: (value: string) => void;
    promoName: string;
    setPromoName: (value: string) => void;
    desc: string;
    setDesc: (value: string) => void;
    promoPriority: number;
    setPromoPriority: (value: number) => void;
    promoType: string;
    setPromoType: (value: string) => void;
    sku: string;
    setSku: (value: string) => void;
    promoPercent: string;
    setPromoPercent: (value: string) => void;
    promoAmount: string;
    setPromoAmount: (value: string) => void;
    isError: boolean;
    setIsError: (value: boolean) => void;
}



export interface PurchaseGroup {
    PURGRO_ID: string;
    CODE: string;
    [key: string]: any;
}

export interface LotItem {
    INVPARLOT_ID: string;
    LOT_NUMBER: string;
    [key: string]: any;
}

export interface PromotionRightProps {
    custType: string;
    setCustType: (value: string) => void;
    allCust: string;
    setAllCust: (value: string) => void;
    assignCust: string;
    setAssignCust: (value: string) => void;
    purgroId: string;
    setPurgroId: (value: string) => void;
    lot: string;
    setLot: (value: string) => void;
    minQty: number;
    setMinQty: (value: number) => void;
    maxQty: string;
    setMaxQty: (value: string) => void;
    dateTo: string | null;
    setDateTo: React.Dispatch<React.SetStateAction<string>>;
    dateFrom: string | null;
    setDateFrom: React.Dispatch<React.SetStateAction<string>>;
    assignCustName?: string;
    sku: string;
}
export interface PromotionPayload {
    PROMO_ID: string;
    PAR_ID: string;
    NAME: string;
    ACTIVE_FLAG: 'Y' | 'N';
    CODE: string;
    DESCRIPTION: string;
    PURGRO_ID: string;
    PROMO_START_DATE: string;
    PROMO_END_DATE: string;
    MINIMUM_QUANTITY: number;
    MAXIMUM_QUANTITY: string;
    PROMO_BASED_ON: string;
    PROMO_PERCENTAGE: string;
    PROMO_VALUE: string;
    PROMO_PRIORITY: number;
    PARTIAL_FLAG: 'Y';
    MASS_CUSTOMER_FLAG: 'Y' | 'N' | null;
    INVPARLOT_ID: string;
    CUSTOMER_BASED_FLAG: 'Y' | 'N' | null;
    CUS_ID: string;
    UNLIMITED_TIME_FLAG: 'N';
    USE_ID: string;
}


export interface PromotionIndex {
    PROMO_ID: string;
    // Add other properties that exist in your index object
}

export interface ApiResponse {
    Result: {
        Results: any[]; // Replace with proper interface for Results
        Table1: any[];  // Replace with proper interface for Table1
    };
}

export interface PromotionFormModalProps {
    index: PromotionIndex;
}
export interface PromotionStatusProps {
    rowData: {
        ACTIVE_FLAG: 'Y' | 'N' | string; // Assuming it's typically 'Y' or 'N'
    };
    data?: string; // Optional if not used in the uncommented popover
}
export interface PromotionData {
    NAME?: string;
    DESCRIPTION?: string;
    PROMO_START_DATE?: string;
    PROMO_END_DATE?: string;
    MINIMUM_QUANTITY?: number | string;
    MAXIMUM_QUANTITY?: number | string;
    PROMO_BASED_ON?: string;
    PROMO_VALUE?: string | number;
    ACTIVE_FLAG?: 'Y' | 'N';
    PROMO_ID?: string | number;
    [key: string]: any; // For additional properties
}

export interface ColumnDef {
    title: string;
    slector: string;
    Wid: number;
    filter?: string;
    Modal?: React.ComponentType<any>;
    Drawer?: React.ComponentType<any>;
    date?: boolean;
    customComp?: React.ComponentType<any>;
}

export interface GridConfig {
    colmnList: {
        colmn: ColumnDef[];
        setColmn: React.Dispatch<React.SetStateAction<ColumnDef[]>>;
    };
    title: {
        GridTitle: string;
        GridColor: string;
    };
    data: {
        Griddata: PromotionData[] | undefined;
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
        handleCheckboxChange: (rowI: number, rowData: any | 'all') => void;
    };
    ref: React.RefObject<any>;
    fixHight: boolean;
}

export interface Tab {
    icon: ReactNode;
    label: string;
    Gridcontent: {
        gridArr: GridConfig[] | undefined;
        setGridArr: React.Dispatch<React.SetStateAction<GridConfig[] | undefined>>;
        handleApi: any; // Replace with proper API type if available
        defColmn: ColumnDef[];
        setDefColmn: React.Dispatch<React.SetStateAction<ColumnDef[]>>;
        filterTabs: any; // Replace with proper type if available
        refresh: boolean;
        setRefresh: React.Dispatch<React.SetStateAction<boolean>>;
    };
}

export interface CheckedItem {
    rowI: number;
    rowData: PromotionData;
}
export interface ApiCallConfig {
    api: string; // Or more specific type if you have one
    payload: {
        data: {
            SEARCH: string;
            ORDER: string;
            RNUM_FROM: string;
            RNUM_TO: string;
            ACTIVE_FLAG: null | string;
        };
        action: string;
        method: string;
        username?: string;
        type: string;
        tid: string;
    };
    func: (data: { Result: PromotionData[] }) => void;
    token: string | null;
    title: string;
}

export interface APIProps {
    PromotionApiData?: ApiCallConfig[];
    // Add other API properties if needed
}