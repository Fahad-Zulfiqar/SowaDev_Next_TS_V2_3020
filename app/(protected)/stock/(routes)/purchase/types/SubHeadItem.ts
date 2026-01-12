export interface SubHeadItem {
    title: string;
    slector: string;
    Wid: number;
    
    // Optional Components
    customComp?: React.ComponentType<any>;
    TComp?: React.ComponentType<any>;
    
    // Boolean Flags
    b?: boolean;
    def?: boolean;
    edit?: boolean;
    tottal?: boolean;
    
    // Optional Selectors and Additional Properties
    date?: boolean;
  }
  