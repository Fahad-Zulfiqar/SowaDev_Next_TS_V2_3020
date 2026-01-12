import { PurchaseDetails } from "./PurchaseDetails";

export interface PayloadPO {
    data: {
      PURORD_ID: PurchaseDetails['PURORD_ID'];
      REVERSE_FLAG: string;
    };
    action: string;
    method: string;
    type: string;
    tid: string;
    username: string;
  }