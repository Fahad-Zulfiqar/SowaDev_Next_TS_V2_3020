export interface ChatPost {
    id: number;
    likes: number;
    likedBy: number[];
    [key: string]: any;
}

export interface SliceShipingState {
    searchedData: any[];
    isHitApi: boolean;
    ChatData: ChatPost[];
    editorData: string;
    postLikes: any[];
    files: any[];
    pageCount: number;
    SliceShiping: boolean;
    index: number[];
    closeModall: boolean;
    count: number;
    countArray: number[];
    formIndex: any[];
    openModallForm: boolean;
    SliceShipingHead: any[];
    SliceShipingMainGrid: any[];
    isObjectEqual: boolean;
    formPayload: any[];
    Refresh: boolean;
    enabled: boolean;
    refArray: any[];
    defHead: any[];
    nextFocus: any;
    inputData: any[];
}
export interface Row {

    ACTIVE_FLAG: string;
    [key: string]: any;

}
export interface ShippingBoxActionProps {
    rowData: Row
    data: string;
}
export interface HeadType {
    title: string;
    slector: string;
    Wid: number;
    Modal?: React.FC<any>;
    customComp?: React.FC<any>;
    filter?: string
}

export interface APIPayload {
    data: {
        ACTIVE_FLAG: string;
        ORDER: string;
        RNUM_FROM: number;
        RNUM_TO: number;
        SEARCH: string;
    };
    action: string;
    method: string;
    tid: string;
    type: string;
}
export interface ShipBoxApiItem {
    api: string | ((...args: any[]) => Promise<any>)
    payload: object;
    func: (data: any) => void;
    token: string | null | undefined;
    title: string;
}

export interface APIPropType {
    ShipBoxApiData: ShipBoxApiItem[];
}
export interface ShippingBoxDataType {
    CODE: string;
    DIMENSION_L: number;
    DIMENSION_W: number;
    DIMENSION_H: number;
    WEIGHT: number;
    NOTES: string;
    ACTIVE_FLAG: "Y" | "N";
    [key: string]: any; // fallback for unexpected props
}
export interface ShipBoxApiResponse {
    CODE: any;
    Result: ShippingBoxDataType[];
}
export interface RowData {
    SHIBOX_ID: string;
    CODE?: string;
    DIMENSION_L?: string;
    DIMENSION_W?: string;
    DIMENSION_H?: string;
    WEIGHT?: string;
    NOTES?: string;
    ACTIVE_FLAG?: string;
    DIMENSIONS_UNIT?: string;
    WEIGHT_UNIT?: string;
    [key: string]: any; // For dynamic keys
}

export interface FormData {
    SHIBOX_ID: string;
    CODE?: string;
    DIMENSION_L?: string;
    DIMENSION_W?: string;
    DIMENSION_H?: string;
    WEIGHT?: string;
    NOTES?: string;
    ACTIVE_FLAG?: string;
    USE_ID: number;
    DIMENSIONS_UNIT?: string;
    WEIGHT_UNIT?: string;
    [key: string]: any; 
}

export interface InlineEditInputProps {
    data: any; // Replace with more specific type if possible
    rowData: RowData;
    index: number;
}