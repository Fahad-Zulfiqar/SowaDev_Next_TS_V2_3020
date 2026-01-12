export interface SalesOrderReturnPayload {
    data: {
      FINZ_FLAG: string;
      LOC_ID: string;
      OFFSET: string;
      ORDER: string;
      RNUM_FROM: string;
      RNUM_TO: string;
      SEARCH: string;
      VOID_FLAG: string;
    };
    method: string;
    tid: string;
    type: string;
    action: string;
  }