// export interface ApiResponse {
//   CODE: "SUCCESS" | "FAIL" |"SESSION_EXPIRED" | string; 
//   Message?: string;
//   Result?: any[];  
//   [key:string]:any
// }

export interface ApiResponse<T = any> {
  CODE: "SUCCESS" | "FAIL" | "SESSION_EXPIRED";
  Message?: string;
  Result: T;  
  bytes?: string;
}



// export interface ApiResponse {
//   CODE: string;
//   Message: string;
//   Result: Array<{
//     RNUM: number;
//     TOTALROW: number;
//     PURORD_ID: number;
//     PO_NUMBER: string;
//     REFERENCE_NUMBER: string | null;
//     PO_DATE: string;  // ISO string format for date
//     SUPPLIER: string;
//     FINALIZED_DATE: string | null;
//     ETA_DATE: string | null;
//     VOID: string;
//     APPROVED_DATE: string;
//     COMPLETED_DATE: string | null;
//     PO_CURRENT_STATUS: string;
//     TOTAL_COST: number;
//     GRID_STATUS: string;
//     PO_COUNT: number;
//     REQUIRED_DATE: string | null;
//     WAR_ID: number;
//     WAREHOUSE: string;
//     WAREHOUSE_ADDRESS: string;
//     WAREHOUSE_PROVINCE: string;
//     WAREHOUSE_CITY: string;
//     USE_ID_PREPARED_BY: number;
//     ADDRESS_1: string;
//   }>;
// }
