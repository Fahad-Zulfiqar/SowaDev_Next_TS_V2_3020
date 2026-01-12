export interface PurchaseOrderPayload {
  data: {
    SEARCH: string;
    VOID_FLAG: string;
    FINZ_FLAG: string;
    OFFSET: string;
    ORDER: string;
    RNUM_FROM: string;
    RNUM_TO: string;
    ACTIVE_FLAG: string;
  };
  action: string;
  method: string;
  type: string;
  tid: string;
}
