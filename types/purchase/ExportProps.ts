export interface ExportProps {
  fileName: string;
  fileExtension: string; // or more specifically 'csv' | 'xlsx' | etc. if you have limited options
  data: any[]; // Replace 'any' with a more specific type if you know the shape of your data
}