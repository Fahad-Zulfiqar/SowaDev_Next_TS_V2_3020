import { OptionItem } from "./OptionItem";

export interface ActionButton {
    option: OptionItem[]; 
    label: string;
    icon: React.ElementType; 
    onClick: () => void; 
  }