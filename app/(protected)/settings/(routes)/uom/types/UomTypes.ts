export interface UomState {
    user_ID: any;
    refresh: any;
    searchedData: any[];
    isHitApi: boolean;
    refreshing: boolean;
    ChatData: any[];
    editorData: string;
    postLikes: any[];
    files: any[];
    pageCount: number;
    activityDrawer: boolean;
    uow: boolean;
    index: any[];
    closeModall: boolean;
    count: number;
    countArray: number[];
    formIndex: { UOM_ID: number, CODE: string } | undefined;
    openModallForm: boolean;
    uowHead: any[];
    uowMainGrid: any[];
    isObjectEqual: boolean;
    formPayload: any[];
    Refresh: boolean;
    enabled: boolean;
    refArray: any[];
    defHead: any[];
    nextFocus: any;
    inputData: any[];
    username: string
}
export interface ApiPayload {
    data: {
        UOM_ID?: string;
        CUS_ID?: string;
        CODE?: string;
        DESCRIPTION?: string;
        ACTIVE_FLAG?: string;
        TYPE?: string;
    };
    action: string;
    method: string;
    username: string;
    type: string;
    user_ID?: string;
    tid:string
}
export interface ValidationResult {
    VALIDATION_RESULT: string;
}

export interface CodeValidationResponse {
    Result: ValidationResult[];
    // Add other response properties if needed
}
export interface RowData {
    UOM_ID: string;
    CODE: string;
    DESCRIPTION: string;
    ACTIVE_FLAG: string;
    CUS_ID?: string;
    [key: string]: any; // For additional dynamic properties
}

export interface UomFormData {
    UOM_ID: string;
    CODE: string;
    DESCRIPTION: string;
    ACTIVE_FLAG: string;
    USE_ID: string;
    CUS_ID?: string | null;
    [key: string]: any;
}

export interface InlineEditApiPayload {
    data: FormData;
    action: string;
    method: string;
    username: string;
    type: string;
    tid: string;
}

export interface ApiResponse {
    CODE?: string;
    [key: string]: any; // For additional response properties
}

export interface InlineEditInputProps {
    data: any;
    rowData: RowData;
    index: number;
}
export interface TaxActivityProps {
    rowData: RowData;
    index: number;
}


export interface UomStatusProps {
    rowData: RowData;
    data?: any; // Replace with proper type if needed
}
export interface ColumnDefinition {
    title: string;
    slector: string;
    Wid: number;
    Modal?: React.ComponentType<any>;
    Drawer?: React.ComponentType<any>;
    Status?: React.ComponentType<any> | string;
    filter?: string;
    checkFilterOptions?: string[];
    customComp?: React.ComponentType<any>;
}

export interface GridItem {
    colmnList: {
        colmn: ColumnDefinition[];
        setColmn: React.Dispatch<React.SetStateAction<ColumnDefinition[]>>;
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
        GriddFooterAdd?: React.ComponentType<any>;
    };
    checkBox: {
        selectedRow: (index: number, data: any) => void;
        checked: (rowI: number, rowData: any) => boolean;
        handleCheckboxChange: (rowI: number, rowData: any | 'all') => void;
    };
    ref: React.RefObject<any>;
    fixHight: boolean;
}

export interface TabItem {
    icon: React.ReactNode;
    label: string;
    Gridcontent: {
        gridArr: GridItem[] | [];
        setGridArr: React.Dispatch<React.SetStateAction<GridItem[] | undefined>>;
        handleApi: any;
        defColmn: ColumnDefinition[];
        setDefColmn: React.Dispatch<React.SetStateAction<ColumnDefinition[]>>;
        filterTabs: any;
        refresh: boolean;
        setRefresh: React.Dispatch<React.SetStateAction<boolean>>;
    };
}

export interface DrawerTab {
    label: string;
    icon: React.ReactNode;
    content: React.ReactNode;
}


export type CheckedItemsState = {
    Result: RowData[];
};