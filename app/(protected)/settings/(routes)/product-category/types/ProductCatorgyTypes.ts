export interface ProdCategoryState {
    refreshing: boolean;
    activityDrawer: boolean;
    formIndex: any | null; // Replace 'any' with your specific type if known
    editFormModal: boolean;
    newFormModal: boolean;
    ProdCatagoryFormData: FormData | null; // Replace 'any' with your specific form data type
}
export interface FormData {
    CODE?: string;
    NAME?: string;
    DESCRIPTION?: string;
    IMAGE?: string;
    PARCAT_ID?: string;
    ACTIVE_FLAG?: 'Y' | 'N';
    [key: string]: any; // For additional properties
}

export interface CodesProps {
    codes?: CodeItem[]
}

// export interface ApiResponse {
//     CODE?: string;
//     [key: string]: any; // For additional response properties
// }
export interface CodeItem {
    CODE: string;
    DESCRIPTION?: string;
    PARCAT_ID?: string;
}

export interface ProdCatagoryLeftFormProps {
    codeValue: string;
    setcodeValue: (value: string) => void;
    nameValue: string;
    setNameValue: (value: string) => void;
    parentCatagory: string;
    setParentCatagory: (value: string) => void;
    descriptionValue: string;
    setDescriptionValue: (value: string) => void;
    isError: boolean;
    setIsError: (value: boolean) => void;
    codes?: CodeItem[] | undefined;
}

export interface ValidationResponse {
    Result: Array<{
        VALIDATION_RESULT: "TRUE" | "FALSE" | string;
        [key: string]: any;
    }>;
    [key: string]: any;
}
export interface ProdCatagoryRightFormProps {
    brandActive: boolean;
    setBrandActive: (value: boolean) => void;
    featherActive: boolean;
    setFeatherActive: (value: boolean) => void;
    image: string;
    setImage: (value: string) => void;
}

export interface DeleteAttachmentPayload {
    data: {
        SOURCEORASEQ?: string;
        ATTACH_NAME?: string;
    };
    action: string;
    method: string;
    username: string;
    type: string;
    tid: string;
}

export interface ApiResponse {
    CODE?: string;
    FileName?: string;
    Message?: string;
    [key: string]: any;
}
export interface AttachmentResponse {
    FileName: string;
    Message?: string;
    // Add other properties you expect from the API
}
export interface RowData {
    PARCAT_ID?: string;
    PARCAT_ID_PARENT?: string;
    CHILD_LEVEL?: string | number | null;
    CODE?: string;
    ACTIVE_FLAG?: 'Y' | 'N';
    USE_ID?: string;
    DESCRIPTION?: string;
    [key: string]: any; // For additional properties
}

export interface EditProdCategoryProps {
    data?: string;
    rowData?: RowData;
    index?: IndexData
}

export interface IndexData {
    PARCAT_ID?: string;
    [key: string]: any; // For additional properties
}
export interface ProdCatagoryMainFormProps {
    index?: IndexData;
}

export interface CategoryItem {
    ACTIVE_FLAG: 'Y' | 'N' | string;
    CODE?: string;
    DESCRIPTION?: string;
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
        Griddata: CategoryItem[] | undefined;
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
    rowData: CategoryItem;
}

export interface CategoryApiResponse {
    Result: CategoryItem[];
    CODE?: string;
    [key: string]: any;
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