// Base type for all RPC-style payloads
export interface RpcPayload {
    action: string
    method: string
    type: "rpc"
    tid: string
    username?: string
  }
  
  // Payload for checking lot name uniqueness
  export interface LotUniqueValidationPayload extends RpcPayload {
    data: {
      TYPE: "PARLOT"
      CODE: string
    }
  }
  
  // Payload for getting purchase lot list
  export interface PurchaseLotListPayload extends RpcPayload {
    data: {
      PURORD_ID: string
    }
  }
  
  // Payload for creating a new lot
  export interface CreateLotPayload extends RpcPayload {
    data: {
      INVPARLOT_ID: string // Empty string for new lot
      EXPIRY_DATE: string
      PAR_ID: string
      LOT_NUMBER: string
      LOT_BARCODE: string
    }
  }
  
  
  // Type for the SKU data prop
  export interface SkuData {
    PURORD_ID: string
    PAR_ID: string
    PART_NUMBER: string
    // Add any other properties that exist on skuData
  }
  
  export interface CreateLotProps {
    skuData: SkuData // This should be the object type, not string
    newLotNumber: (lotData: { data: any; newLot: string }) => void
  }
  
  
  export interface LotResult {
    // Define the structure of individual lot items
    // Adjust these based on your actual API response
    INVPARLOT_ID?: string
    LOT_NUMBER?: string
    EXPIRY_DATE?: string
    // Add other properties that exist in res.Result items
  }
  
  export interface ApiResponse {
    CODE: string
    Result: LotResult[] // Array of lot objects
    // Add other properties from the response if needed
  }
  