export interface GridArr {
    colmnList: {
      colmn: any; 
      setColmn: (value: any) => void;
    };
    title: {
      GridTitle: string;
      GridColor: string;
    };
    data: {
      Griddata: any[]; 
    };
    colapsList: {
      GridColaps: boolean;
      colaps: boolean;
      setColaps: (value: boolean) => void;
      colapsfunc: () => void;
    };
    footerComp: {
      addFooterComp: boolean;
      GriddFooterAdd: () => void; 
    };
    checkBox: {
      selectedRow: any; 
      checked: boolean;
      handleCheckboxChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    };
    subGridActive: {
      setHActive: (value: any) => void; 
      hActive: any; 
    };
    MoreOption: () => void; 
    setEdite: (value: boolean) => void;
    ref: React.RefObject<any>; 
  }