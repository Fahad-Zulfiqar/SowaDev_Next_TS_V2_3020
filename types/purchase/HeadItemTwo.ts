export interface HeadItemTwo {
    title: string;
    slector: string;
    Wid: number;
    filter?: string;
    Modal?: React.ComponentType<{ index: any }>;
    Drawer?: React.ComponentType<{ index: any }>;
    More?: React.ComponentType<{ index: any; rowData: any }>;
    hidden: boolean;
    def: boolean;
    customComp?: React.ComponentType<any>;
    checkFilterOptions?: string[];
    tottal?: string;
    mWid?: number;
    date?: boolean;
    Status?: React.ComponentType<any>;
  }