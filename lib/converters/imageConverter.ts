/**
 * Converts between raster image formats using the browser's own Canvas API.
 * No WASM, no network request - this is the fastest path and is used for
 * png/jpg/jpeg/webp/bmp, the formats every modern browser can both decode
 * and encode natively via canvas.toBlob().
 */

const CANVAS_MIME: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  bmp: "image/bmp",
};

export function supportsCanvasConversion(ext: string): boolean {
  return ext.toLowerCase() in CANVAS_MIME;
}

async function loadBitmap(file: File): Promise<ImageBitmap> {
  return createImageBitmap(file);
}

export async function convertImage(
  file: File,
  targetExt: string,
  onProgress?: (percent: number) => void
): Promise<Blob> {
  const targetMime = CANVAS_MIME[targetExt.toLowerCase()];
  if (!targetMime) {
    throw new Error(`Canvas engine cannot encode ".${targetExt}" files.`);
  }

  onProgress?.(10);
  const bitmap = await loadBitmap(file);
  onProgress?.(40);

  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Could not acquire a 2D canvas context.");

  // BMP has no alpha channel support in most viewers - flatten onto white
  // so transparent source images don't turn black.
  if (targetMime === "image/bmp" || targetMime === "image/jpeg") {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  ctx.drawImage(bitmap, 0, 0);
  onProgress?.(70);

  const quality = targetMime === "image/jpeg" || targetMime === "image/webp" ? 0.92 : undefined;

  const blob = await new Promise<Blob | null>((resolve) => {
    canvas.toBlob(resolve, targetMime, quality);
  });

  onProgress?.(95);
  bitmap.close();

  if (!blob) {
    throw new Error("The browser could not encode this image format.");
  }

  onProgress?.(100);
  return blob;
}
