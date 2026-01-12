import { PurchaseDetails } from "./PurchaseDetails";

export interface PayloadPdf {
    data: {
      PURORD_ID: PurchaseDetails['PURORD_ID'];
    };
    action: string;
    method: string;
    username: string;
    type: string;
    tid: string;
  }