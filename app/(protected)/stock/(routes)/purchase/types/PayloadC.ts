export interface PayloadC {
  data: any; // You can replace `any` with a more specific type depending on the structure of `dataC[0]`
  action: string;
  method: string;
  username: string;
  type: string;
  tid: string;
}