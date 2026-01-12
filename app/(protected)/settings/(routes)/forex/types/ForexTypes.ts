export type ChatItem = {
    id: number | string;
    likes: number;
    likedBy: (number | string)[];
    [key: string]: any;
};

export type UowHeadItem = {
    hidden?: boolean;
    def?: boolean;
    title?: string;
    [key: string]: any;
};

export interface ForexState {
    editFormModal: boolean;
    newFormModal: boolean;
    forexFormData: any[];
    searchedData: any[];
    isHitApi: boolean;
    refreshing: boolean;
    ChatData: ChatItem[];
    editorData: string;
    postLikes: any[];
    files: any[];
    pageCount: number;
    activityDrawer: boolean;
    uow: boolean;
    index: any[];
    count: number;
    countArray: number[];
    uowHead: UowHeadItem[];
    uowMainGrid: any[];
    isObjectEqual: boolean;
    formPayload: any[];
    Refresh: boolean;
    enabled: boolean;
    refArray: any[];
    defHead: UowHeadItem[];
    nextFocus: number | string | null;
    inputData: any[];
    formIndex: FormIndex | null;
    closeModall: boolean;
    openModallForm: boolean;
    htCodeFormData: any[]
}
export interface HtCodeLeftProps {
    code: string;
    setCode: (value: string) => void;
    name: string;
    setName: (value: string) => void;
    desc: string;
    setDesc: (value: string) => void;
    notes: string;
    setNotes: (value: string) => void;
}
export interface HtCodeRightProps {
    active: boolean;
    setActive: (value: boolean) => void;
    forex: string;
    setForex: (value: string) => void;
    overheads: string;
    setOverheads: (value: string) => void;
    lcCode: string;
    setLcCode: (value: string) => void;
    transportFee: string;
    setTransportFee: (value: string) => void;
}
export type ForexInlineEditingProps = {
    data: any;
    rowData: Record<string, any>;
    index: number;
};

export type FormDataType = {
    CONVERSION_VALUE: string;
    CURRENCY: string;
    CURRENCY_CODE: string;
    DEFAULT_CHANNEL: string;
    DEFAULT_CURRENC: string;
    DESCRIPTION: string;
    EFFECTIVE_DATE: string;
    FOREXDET_ID: string;
    FOREX_CODE: string;
    FOREX_NAME: string;
    USE_ID: string;
    ACTIVE_FLAG: string;
    [key: string]: string;
};

export interface ForexStatusProps {
    rowData: FormDataType;
    data?: unknown; // Define more specific type if needed
}

export interface ForexRowData {
    ACTIVE_FLAG: "Y" | "N";
    [key: string]: any;
}

export interface ApiProps {
    PromotionApiData: Array<{
        api: Function;
        payload: Record<string, unknown>;
        func: Function;
        token: string | null;
        title: string;
    }>;
}

export interface ForexItem {
    ACTIVE_FLAG: "Y" | "N";
    [key: string]: any; // Add more specific fields if known
}


export interface ForexApiResponse {
    Result?: ForexItem[];
    Results?: ForexItem[];
}
export type CheckedItem = {
    rowI: number;
    rowData: ForexItem;
};
export type FormIndex = {
    HT_CODE_ID: number;
    // add other fields as needed
};