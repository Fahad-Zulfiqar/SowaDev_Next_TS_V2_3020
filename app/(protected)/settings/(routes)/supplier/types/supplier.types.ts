export interface FileType {
  id: string;
  po_number: string;
  date: string;
  name: string;
  type: string;
  content: ArrayBuffer | string | null;
}

export interface SupplierState {
    formIndex: any;
    venEditModal: boolean;
    venEditDetForm: any; // You can replace 'any' with a specific interface when you know the structure
    newFormModal: boolean;
    files: FileType[];
  }
  
