export interface UserMHeaderProps {
    heading: string
    ptext: string
}

export interface UserSliceState {
    mainLoader: boolean,
    isModal: boolean,
    Refresh: boolean,
    userList: any[],
    CsvData: any[],
    formIndex:null,
    checkedItems:any[],
    isDrawr:boolean,
}
export interface HeadItem {
    title: string;
    slector: any;
    Wid: number;
    filter?: string;
    Modal?: React.ComponentType<{ index: any }>;
    Drawer?: React.ComponentType<{ index: any }>;
    More?: React.ComponentType<{ index: any; rowData: any }>;
    
    def: boolean;
    edit?: boolean;
    sticky?: boolean;
    checkFilterOptions?: string[];
    customComp?: React.ComponentType<any>;
    Status?: React.ComponentType<any>; // Make it more flexible
    mWid?: number;
    tottal?: string;
    date?: boolean;
    sortable?: boolean;
    resizable?: boolean;
    minWidth?: number;
    maxWidth?: number;
    renderCell?: (value: any) => React.ReactNode;
    tooltip?: string;
}

export interface UserMGridProps {
    data?: any // Replace 'any' with a more specific type if possible
    rowData: {
        QUANTITY: number
        COST: number
        [key: string]: any // For any additional properties that might exist
    }
    index: number
}
export interface ApiDataItem {
    api: string
    payload: any
    func: (data: any) => void
    token: string | null
    title?: string
    pagination?: boolean
}
export interface OptionItem {
    label: string;
    icon: React.ElementType; // Type for React components (icons)
    onClick: () => void; // Function with no parameters and no return value
}
export interface ActionButton {
    option: OptionItem[];
    label: string;
    icon: React.ElementType;
    onClick: () => void;
}
export interface SearchControls {
    handleSearch: (query: string) => void; // Adjust the type if necessary
    resetSearch: boolean; // Use boolean instead of function
    setResetSearch: (value: boolean) => void;
}
export interface FilterTabsForm {
    actionBtn: ActionButton;
    search: SearchControls;
}
export interface UserPayload {
    data: {
        SEARCH: string,
        RNUM_FROM: string,
        RNUM_TO: string,
        ORDER: ""
    };
    action: string;
    method: string;
    username: string;
    type: string;
    tid: string;
}
export interface UserRowData {
    PO_CURRENT_STATUS?: string
    PURORD_ID?: string
    PO_NUMBER?: string
    ACTIVE_FLAG:'Y'|'N'
}
export interface ExportProps {
    fileName: string;
    fileExtension: string;
    data: any[];
}
