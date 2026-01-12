export interface SearchControls {
    handleSearch: (query: string) => void; // Adjust the type if necessary
    resetSearch: boolean; // Use boolean instead of function
    setResetSearch: (value: boolean) => void;
  }