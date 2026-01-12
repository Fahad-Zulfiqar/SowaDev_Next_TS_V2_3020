


export interface BranchState {
    formIndex:{ LOC_ID: string } | null;
    locEditModal: boolean;
    locEditDetForm: LocationEditFormData | null;
    organization: any[];
    warehouse: any[];
    newFormModal: boolean;
}


export interface Organization {
    TEN_ID: string;
    CORPORATE_NAME: string;

}

export interface BranchLeftProps {
    locCode: string;
    setLocCode: (value: string) => void;
    branchName: string;
    setBranchName: (value: string) => void;
    branchManager: string;
    setBranchManager: (value: string) => void;
    tenId: string;
    setTenId: (value: string) => void;
    phone: string;
    setPhone: (value: string) => void;
    email: string;
    setEmail: (value: string) => void;
    notes: string;
    setNotes: (value: string) => void;
    isError: boolean;
    setIsError: (value: boolean) => void;
}
export interface CountryOption {
    id: string;
    label: string;
}

export interface ProvinceState {
    STATE_PROVINCE: string;
    // Add other properties if they exist in the API response
}

export interface BranchRightProps {
    country: string;
    setCountry: (value: string) => void;
    setCountryName: (value: string) => void;
    address1: string;
    setAddress1: (value: string) => void;
    address2: string;
    setAddress2: (value: string) => void;
    active: boolean;
    setActive: (value: boolean) => void;
    postal: string;
    setPostal: (value: string) => void;
    city: string;
    setCity: (value: string) => void;
    province: string;
    setProvince: (value: string) => void;
    isError: boolean;
    setIsError: (value: boolean) => void;
}
export interface LocationEditFormData {
    LOC_ID?: string;
    CODE?: string;
    BRANCH_NAME?: string;
    BRANCH_MANAGER_NAME?: string;
    EMAIL?: string;
    PHONE?: string;
    TEN_ID?: string;
    ADDRESS_1?: string;
    ADDRESS_2?: string;
    CITY?: string;
    PROVINCE?: string;
    COUNTRY?: string;
    NOTES?: string;
    POSTAL_CODE?: string;
    ACTIVE_FLAG?: 'Y' | 'N';
}

export interface ApiResponse {
    CODE?: string;
    Result?: any;
}
export interface PayloadType {
    LOC_ID: string;
    TEN_ID: string;
    CODE: string;
    BRANCH_NAME: string;
    ADDRESS: string;
    EMAIL: string;
    PHONE: string;
    ACTIVE_FLAG: "Y" | "N";
    PROSTA_ID: string;
    POSTAL_CODE: string;
    ADDRESS_2: string;
    CITY: string;
    COUNTRY: string;
    PROVINCE: string;
    NOTES: string;
    BRANCH_MANAGER_NAME: string;
}

export interface PayloadPostLocationType {
    data: PayloadType;
    action: string;
    method: string;
    username: string;
    type: string;
    tid: string;
}
export interface AdministrationType {
    GetFiscalYearList: string;
    PostFiscalYear: string;
    PostLocations: (payload: PayloadPostLocationType) => Promise<any>;

}

export interface BranchFormModalProps {
    index: {
        LOC_ID: number | string;
        // Add other properties of index if they exist
    };
}

export interface LocationDetailsResponse {
    CODE: string;
    Result: any; // Replace 'any' with a more specific type if possible
}
export interface BranchStatusProps {
    rowData: {
        ACTIVE_FLAG: 'Y' | 'N' | string; // Assuming ACTIVE_FLAG can be 'Y', 'N' or other strings
        // Add other properties of rowData if they exist
    };
    data?: string; // Optional based on your commented-out code
}
export interface WarehouseItem {
    WAREHOUSE_CODE: string;
    DESCRIPTION: string;
    ADDRESS_1: string;
    CITY: string;
    // Add other properties if they exist
}

export interface HeadItem {
    title: string;
    slector: string;
    Wid: number;
     // Optional status component
    // Add other custom component types if needed
}

export interface CheckedItem {
    rowI: number;
    rowData: any; // Replace 'any' with a more specific type if possible
}
export interface WarehouseStatusProps {
    rowData: {
        ACTIVE_FLAG?: 'Y' | 'N' | string;
    };
}
export interface BranchItem {
    ACTIVE_FLAG: 'Y' | 'N';
    CODE: string;
    BRANCH_NAME: string;
    EMAIL: string;
    ADDRESS_1: string;
    CITY: string;
    LOC_ID?: string;
    
    // Add other properties as needed
}

export interface HeadItem {
    title: string;
    slector: string;
    Wid: number;
    filter?: string;
    Modal?: React.ComponentType<any>;
    Drawer?: React.ComponentType<any>;
    customComp?: React.ComponentType<any>;
    Status?: React.ComponentType<any>;
    // Add other custom component types if needed
}



export interface ApiPayload {
    data: {
        [key: string]: any;
    };
    action: string;
    method: string;
    username?: string;
    password?: string;
    type: string;
    tid: string;
}

export interface TabItem {
    icon?: React.ReactNode;
    label: string;
    content: React.ReactNode;
}