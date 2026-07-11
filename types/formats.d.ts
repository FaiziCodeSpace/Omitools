export type FormatCategory =
  | "image"
  | "video"
  | "audio"
  | "document"
  | "spreadsheet"
  | "presentation"
  | "archive"
  | "font"
  | "cad3d"
  | "vector"
  | "subtitle"
  | "code"
  | "design"
  | "gis"
  | "email";

/** Which engine actually performs a conversion into this format. */
export type ConversionEngine = "canvas" | "ffmpeg" | "document" | "passthrough";

export interface FormatDefinition {
  /** Lowercase extension without the leading dot, e.g. "png" */
  ext: string;
  /** Human readable label, e.g. "PNG Image" */
  label: string;
  category: FormatCategory;
  mime: string;
  engine: ConversionEngine;
  /** Short note shown in the formats grid (e.g. "lossy", "vector") */
  note?: string;
}

export interface FormatCategoryGroup {
  id: FormatCategory;
  label: string;
  description: string;
  formats: FormatDefinition[];
}
