export interface HeadItem {
    title: string;
    slector: string;
    Wid: number;
    filter?: string;
    Modal?: React.ComponentType<{ index: any }>;
    Drawer?: React.ComponentType<{ index: any }>;
    More?: React.ComponentType<{ index: any; rowData: any }>;
    hidden: boolean;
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