import type { FormatCategory } from "./formats";

export type ConversionStatus =
  | "idle"
  | "ready"
  | "converting"
  | "done"
  | "error";

export interface LoadedFile {
  file: File;
  name: string;
  size: number;
  extension: string;
  category: FormatCategory | null;
  mime: string;
}

export interface ConverterState {
  loadedFile: LoadedFile | null;
  targetFormat: string | null;
  status: ConversionStatus;
  progress: number;
  statusText: string;
  outputBlob: Blob | null;
  outputFilename: string | null;
  errorMessage: string | null;
}
