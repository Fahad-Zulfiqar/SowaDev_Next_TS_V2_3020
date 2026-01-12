export interface PeriodState {
    refreshing: number;
    activityDrawer: boolean;
    formIndex: { HT_CODE_ID: string } | null;
    htCodeFormData: HtCodeType[];
    updateSalePriority: boolean;
    editFormModal: boolean;
    newFormModal: boolean;
    IsModalOpen: boolean;
  }export interface FormIndexType {
    HT_CODE_ID: string
    // other properties
}
export interface PeriodActivityProps {
    rowData: any; // Replace 'any' with your specific row data type
    index: number;
}


export interface HtCodeType {
    code: string;
    // other properties
}
export interface PeriodLeftFormProps {
    fiscalYear: string;
    setfiscalYear: (value: string) => void;
    startDate: string;
    setstartDate: (value: string) => void;
    endDate: string;
    setendDate: (value: string) => void;
    closingDate: string;
    setClosingDate: (value: string) => void;
    isError: boolean;
    setIsError: (value: boolean) => void;
}
export interface PeriodRightFormProps {
    periodActive: boolean;
    setperiodActive: (value: boolean) => void;
}
export interface FiscalYear {
    NAME: string;
    FY_START_DATE: string;
    FY_END_DATE: string;
    FY_CLOSING_DATE: string;
    WORKING_DAYS: string;
    WORKING_DAYS_IN_YEAR: string;
    DESCRIPTION: string;
    ACTIVE_FLAG: 'Y' | 'N' | 'y' | 'n';
    HT_CODE_ID?: string;
}


export interface GridColumn {
    title: string;
    slector: keyof FiscalYear | string;
    Wid: number;
    filter?: string;
    customComp?: React.ComponentType<any>;
    Modal?: React.ComponentType<any>;
    Drawer?: React.ComponentType<any>;
    hidden?: boolean;
    def?: boolean;
    edit?: boolean;
}

export interface GridItem {
    colmnList: {
        colmn: GridColumn[];
        setColmn: React.Dispatch<React.SetStateAction<GridColumn[]>>;
    };
    title: {
        GridTitle: string;
        GridColor: string;
    };
    data: {
        Griddata: FiscalYear[] | undefined;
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
        selectedRow: (index: number, data: FiscalYear) => void;
        checked: (rowI: number, rowData: FiscalYear) => boolean;
        handleCheckboxChange: (rowI: number, rowData: FiscalYear | 'all') => void;
    };
    ref: React.RefObject<any>;
    fixHight: boolean;
}

export interface ApiData {
    PromotionApiData: Array<{
        api: any;
        payload: any;
        func: (data: { Result: FiscalYear[] }) => void;
        token: string | null | undefined;
        title: string;
    }>;
}