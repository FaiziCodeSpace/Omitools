import { FORMAT_BY_EXT } from "./formatMap";
import type { FormatCategory } from "@/types/formats";

export function getExtension(filename: string): string {
  const parts = filename.toLowerCase().split(".");
  if (parts.length < 2) return "";
  return parts[parts.length - 1];
}

export function detectCategory(filename: string, mime?: string): FormatCategory | null {
  const ext = getExtension(filename);
  const byExt = FORMAT_BY_EXT[ext];
  if (byExt) return byExt.category;

  // Fall back to a broad MIME sniff for extensions we don't explicitly catalog.
  if (mime) {
    if (mime.startsWith("image/")) return "image";
    if (mime.startsWith("video/")) return "video";
    if (mime.startsWith("audio/")) return "audio";
    if (mime.startsWith("text/")) return "document";
  }
  return null;
}

export function isKnownExtension(ext: string): boolean {
  return Boolean(FORMAT_BY_EXT[ext.toLowerCase()]);
}
