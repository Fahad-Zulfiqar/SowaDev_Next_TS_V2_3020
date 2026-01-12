export interface PayloadSku {
  data: {
    SEARCH: string;
    ORDER: string;
    ACTIVE_FLAG: string;
    RNUM_FROM: string;
    RNUM_TO: string;
    BOLTON_FLAG: string;
    SPECIAL_FLAG: string;
    NON_STOCK_FLAG: string;
  };
  action: string;
  method: string;
  username: string;
  type: string;
  tid: string;
}
