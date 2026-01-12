export interface PdfConverter {
    convertToPdf(bytes: string): string;
  }