interface OtherStockFormProps {
    warehouseId: number; // Assuming warehouseId is a number, adjust if needed
  }
  
  // Define table head structure
  interface TableHead {
    title: string;
    slector: string;
    Wid: number;
    customComp?: React.ElementType; // Optional component reference
    date?: boolean;
  }
  interface SplitBinLocSelectProps {
    data: string | undefined;
    rowData: {
      RACK: string;
      SHELF: string;
      BIN: string;
      INVSTODET_ID: string;
    };
    index: number;
  }
  // Define product type (adjust fields as per your API response)
  
  // Define Redux store slice structure
//   interface StockSlices {
//     subData: [{ product: Product[] }];
//   }