export interface FormIndexType {

    [key: string]: any;
}

export interface InputDataType {
    [key: string]: any;
}

export interface ProductTypeState {
    refreshing: boolean;
    activityDrawer: boolean;
    formIndex: FormIndexType | null;
    inputData: InputDataType[];
}

export interface RowData {
    PROD_TYPE_ID?: string;
    CODE?: string;
    NAME?: string;
    DESCRIPTION?: string;
    NOTES?: string;
    ACTIVE_FLAG?: 'Y' | 'N';
    [key: string]: any; // For additional properties
}

export interface EditProdTypeNotesProps {
    data?: string;
    rowData?: RowData;
}


export interface ApiResponse {
    CODE?: string;
    [key: string]: any;
    Result: ProductType[]; // For additional response properties
}
export interface ProductTypeData {
    PROD_TYPE_ID?: string;
    CODE?: string;
    NAME?: string;
    DESCRIPTION?: string;
    NOTES?: string;
    ACTIVE_FLAG?: 'Y' | 'N';
    [key: string]: any; // For additional properties
}

export interface EditProductTypeProps {
    data?: string;
    rowData?: ProductTypeData;
}


export interface NewProductTypeProps {
    rowData?: ProductTypeData;
}
export interface NewProductPropsIndex {
    index?: IndexData;
}
export interface IndexData {
    PARCAT_ID?: string;
    [key: string]: any; // For additional properties
}
export interface NewProductProps {
    data?: string;
    rowData?: RowData;
    index?: IndexData
}
export interface ProductType {
    PROD_TYPE_ID?: string;
    CODE?: string;
    NAME?: string;
    DESCRIPTION?: string;
    NOTES?: string;
    ACTIVE_FLAG?: 'Y' | 'N';
    [key: string]: any;
}

export interface ColumnDef {
    title: string;
    slector: string;
    Wid: number;
    filter?: string;
    Modal?: React.ComponentType<any>;
    Drawer?: React.ComponentType<any>;
    customComp?: React.ComponentType<any>;
    hidden?: boolean;
    def?: boolean;
    edit?: boolean;
    Status?: React.ComponentType<any>;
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
        Griddata: ProductType[] | undefined;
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

export interface CheckedItem {
    rowI: number;
    rowData: ProductType;
}



export interface ApiConfig {
    api: string;
    payload: any;
    func: (data: ApiResponse) => void;
    token: string | null;
    title: string;
}

export interface ApiProps {
    PromotionApiData?: ApiConfig[];
}