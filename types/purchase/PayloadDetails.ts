export interface PayloadDetails {
    data: any[]; // Since dataDetails is of type any[], this is the appropriate type for `data`
    action: string;
    method: string;
    username: string;
    type: string;
    tid: string;
  }