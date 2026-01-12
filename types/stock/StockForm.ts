interface StockOrder {
    INVSTO_ID: number;
    STOORD_NUMBER: string;
    STOCK_ORD_STATUS: string;
    SUPPLIER_DESCRIPTION: string;
    SUPPLIER: string;
    SUPPLIER_PHONE: string;
    SUPPLIER_EMAIL: string;
    ADDRESS_1: string;
    CITY: string;
    WAR_ID: number;
    RECEIVING_NUMBER: string;
    STO_DATE: string;
    PROVINCE: string;
    COUNTRY: string;
}

interface StockItem {
    USE_ID_ASSIGNED_TO: null;
    LOT_RELEASE_FLAG: any;
    INVSTODET_ID: number;
    PART_NUMBER: string;
    DESCRIPTION: string;
    QUANTITY: number;
    COST: number;
    WAR_ID: number;
    INVENTORY: string;
    LOCATION: string;
}

interface Warehouse {
    WAR_ID: number;
    INVENTORY: string;
    ORD_VALUE: number;
    WAREHOUSE:any
    ADDRESS_1:any
}

interface StockOrderResponse {
    Result: {
        Results: StockOrder[];
        Table1: StockItem[];
        Table2: Warehouse[];
    };
}
interface StockOrderDetailData  {
  
    INVSTODET_ID: number;
    PAR_ID: number;
    LOC_ID: number | null;
    SEQ_NUMBER: number;
    PART_NUMBER: string;
    DESCRIPTION: string;
    QUANTITY: number;
    UOM_ID_REORDERING: number;
    REORDERING_UOM: string;
    NEGOTIATED_COST: number;
    COST: number;
    STOORD_SUBTOTAL: number;
    QTY_CONVERSION: number;
    QUARANTINE_FLAG: "Y" | "N";
    INVRECDET_ID: number;
    BARCODE_NUMBER: string;
    LOT_NUMBER: string | null;
    LOT_RELEASE_FLAG: "Y" | "N";
    SKU_MANUFACTURE: string;
    UPC_MANUFACTURE: string;
    NON_STOCK_ITEM_FLAG: "Y" | "N";
    INVPARLOT_ID: number | null;
    WARSTOLOC_ID: number;
    RACK: string | null;
    SHELF: string | null;
    BIN: string | null;
    LOCATION_PDF: string;
    LOCATION: string;
    EXPIRY_DATE: string | null;
    EXPIRY_DATE_PDF: string;
    QTY_RECEIVED: number;
    QTY_RECEIVED_PDF: number;
    QTY_ONHAND: number;
    QTY_ONHAND1: number;
    WAR_ID: number;
    INVENTORY: string;
    USE_ID_ASSIGNED_TO: number | null;
    USER_ASSIGNED_TO: string | null;
    ASSIGNED_FLAG: "Y" | "N";
    ASSIGNED_COMPLETE_FLAG: "Y" | "N";
    SALEORDRETDET_ID: number | null;
    RETURNED_QUANTITY: number | null;
};

interface RowLocSelectProps {
    data?: string;
    rowData: { INVSTODET_ID: string }; // Define rowData structure
    index: number;
  }