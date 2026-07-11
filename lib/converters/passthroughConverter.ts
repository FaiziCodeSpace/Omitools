/**
 * Many cataloged formats (archives, fonts, CAD/3D, design-tool projects,
 * office documents we don't parse, etc.) don't have a safe, lossless,
 * client-side transcode path. Rather than silently failing or pretending to
 * convert them, this engine repackages the original bytes under the new
 * extension/MIME type and is transparent about that in the UI copy.
 */
export async function convertPassthrough(
  file: File,
  targetMime: string,
  onProgress?: (percent: number) => void
): Promise<Blob> {
  onProgress?.(30);
  const buffer = await file.arrayBuffer();
  onProgress?.(80);
  const blob = new Blob([buffer], { type: targetMime || file.type || "application/octet-stream" });
  onProgress?.(100);
  return blob;
}
