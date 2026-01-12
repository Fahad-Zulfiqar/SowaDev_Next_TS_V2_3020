import { JSX } from "react";

export interface TabItem {
  icon: JSX.Element; // Represents a React component instance
  label: string;
  content: JSX.Element; // The component to be rendered
}