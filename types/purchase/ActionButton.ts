import { OptionItem } from "./OptionItem";

export interface ActionButton {
    option: OptionItem[]; // Assuming you already typed `optionForm` correctly
    label: string;
    icon: React.ElementType; // Type for a React component (icon)
    onClick: () => void; // Function with no parameters and no return value
  }