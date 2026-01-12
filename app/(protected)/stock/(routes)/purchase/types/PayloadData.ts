export interface PayloadData {
    data: {
      SEARCH: string;
      VOID_FLAG: string;
      ORDER: string;
      LOC_ID: string;
      OFFSET: string;
      RNUM_FROM: string;
      RNUM_TO: string;
      PO_NUMBER: string;
      PART_DETAILS: string;
      LOT_NUMBER: string;
      PO_STATUS: string;
      PO_DATE_FROM: string;
      PO_DATE_TO: string;
      LOT_EXPIRY_DATE: string;
      VEN_ID: string;
      FINZ_FLAG: string;
      GRID_STATUS: string;
    };
    action: string;
    method: string;
    username: string;
    type: string;
    tid: string;
  }