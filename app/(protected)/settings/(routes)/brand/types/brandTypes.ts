export interface BrandState {
    refreshing: boolean;
    activityDrawer: boolean;
    formIndex: { PARBRA_ID: number ,CODE?:string} | null; // Or a more specific type if needed
    inputData: any[]; // Replace 'any' with a proper type for your input data
}
export interface BrandActivityProps {
    rowData: any;
    index: number | { id: string }; // Adjust based on what setFormIndex expects
}
export interface BrandData {
    PARBRA_ID?: string | number;
    CODE?: string;
    NAME?: string;
    DESCRIPTION?: string;
    ACTIVE_FLAG?: 'Y' | 'N' | string;
    // Add other properties if they exist
}

export interface BrandEditDescProps {
    data: string;
    rowData: BrandData;
}

export interface ApiResponse {
    CODE: string;
    // Add other response properties if needed
}

export interface ApiPayload {
    data: {
        PARBRA_ID?: string | number;
        CODE?: string;
        NAME: string;
        DESCRIPTION: string;
        ACTIVE_FLAG?: 'Y' | 'N' | string;
    };
    action: string;
    method: string;
    username: string;
    type: string;
    tid: string;
}
export interface BrandIndex {
    PARBRA_ID?: string | number;
    // Add other properties of index if they exist
}

export interface BrandData {
    PARBRA_ID?: string | number;
    CODE?: string;
    NAME?: string;
    DESCRIPTION?: string;
    // ACTIVE_FLAG: 'Y' | 'N' | string;
    // Add other properties if they exist
}

export interface BrandStatusProps {
    rowData: BrandData;
    data?: any; // Replace with proper type if needed
}


export interface BrandItem {
    PARBRA_ID?: string | number;
    CODE: string;
    DESCRIPTION?: string;
    ACTIVE_FLAG: 'Y' | 'N';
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

export interface CheckedItem {
    rowI: number;
    rowData: BrandItem;
}



interface TabItem {
    label: string;
    icon?: React.ReactNode;
    content: React.ReactNode;
}


