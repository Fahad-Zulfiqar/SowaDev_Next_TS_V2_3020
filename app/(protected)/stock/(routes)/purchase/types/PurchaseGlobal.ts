export interface FilterState {
    sku: string
    Po: string
    St: string
    Sp: string
    Df: string
    Dt: string
    SPI: string
  }
  
  export interface StatusOption {
    option: string
  }
  
  export interface PurchaseFilterProps {
    filterState: FilterState
    setFilterState: React.Dispatch<React.SetStateAction<FilterState>>
    reset: boolean
    setReset: React.Dispatch<React.SetStateAction<boolean>>
  }

  export interface OptionSelectorProps<T> {
    list: T[]
    onChangeFun: (value: string) => void
    listName: string
    selectedItem?: string
    propertyName: keyof T
  }