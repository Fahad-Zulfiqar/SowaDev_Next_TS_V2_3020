export interface SessionData {
    Result: any[]; // Define more specific type based on your actual data structure
}

// Define the type for the grid's column
export interface Column {
    title: string;
    slector: string;
    Wid: number;
    filter?: string;
    date?: boolean;
    customComp?: React.ComponentType<any>;
    Modal?: React.ComponentType<any>;
}

// Define the shape for the props of filterTabs
export interface FilterTabs {
    actionBtn: object;
    filter: {
        handleFilter: () => void;
    };
    filterShow: boolean;
    sortShow: boolean;
}
export interface SessionApiItem {
    api: (...args: any[]) => Promise<any>; // or more specific function type
    payload: any;
    func: (data: { Result: SessionData[] }) => void;
    token: string | null;
    title: string;

}

export interface APIProp {
    SessionApiData: SessionApiItem[];
}
export interface RowData {
    EDISCRSES_ID: number;
    [key: string]: any;
}

export interface ActionColumnProps {
    data?: any; // if not used, you can remove it
    rowData: RowData;
}