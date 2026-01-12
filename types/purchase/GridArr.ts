export interface GridArr {
    colmnList: {
      colmn: any; // Replace 'any' with the actual type of 'headI'
      setColmn: (value: any) => void; // Replace 'any' with the correct type
    };
    title: {
      GridTitle: string;
      GridColor: string;
    };
    data: {
      Griddata: any[]; // Replace 'any' with the correct type of 'filteredData'
    };
    colapsList: {
      GridColaps: boolean;
      colaps: boolean;
      setColaps: (value: boolean) => void;
      colapsfunc: () => void;
    };
    footerComp: {
      addFooterComp: boolean;
      GriddFooterAdd: () => void; // Assuming it's a function, adjust if needed
    };
    checkBox: {
      selectedRow: any; // Replace 'any' with the correct type
      checked: boolean;
      handleCheckboxChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    };
    subGridActive: {
      setHActive: (value: any) => void; // Replace 'any' with the correct type
      hActive: any; // Replace 'any' with the correct type
    };
    MoreOption: () => void; // Assuming it's a function, adjust if needed
    setEdite: (value: boolean) => void;
    ref: React.RefObject<any>; // Adjust the type accordingly
  }