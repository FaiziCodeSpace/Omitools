import type { FFmpeg } from "@ffmpeg/ffmpeg";

let ffmpegInstance: FFmpeg | null = null;
let loadPromise: Promise<FFmpeg> | null = null;

/**
 * Lazily creates and loads the single shared FFmpeg WASM instance. The core
 * binaries are fetched from NEXT_PUBLIC_FFMPEG_CORE_URL only on first use, so
 * pages that never touch the converter never pay for this download.
 */
export async function getFFmpeg(onLog?: (message: string) => void): Promise<FFmpeg> {
  if (ffmpegInstance) return ffmpegInstance;
  if (loadPromise) return loadPromise;

  loadPromise = (async () => {
    const { FFmpeg } = await import("@ffmpeg/ffmpeg");
    const { toBlobURL } = await import("@ffmpeg/util");

    const ffmpeg = new FFmpeg();
    if (onLog) {
      ffmpeg.on("log", ({ message }) => onLog(message));
    }

    const coreBase =
      process.env.NEXT_PUBLIC_FFMPEG_CORE_URL ?? "https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd";

    const coreURL = await toBlobURL(`${coreBase}/ffmpeg-core.js`, "text/javascript");
    const wasmURL = await toBlobURL(`${coreBase}/ffmpeg-core.wasm`, "application/wasm");

    await ffmpeg.load({ coreURL, wasmURL });

    ffmpegInstance = ffmpeg;
    return ffmpeg;
  })();

  return loadPromise;
}

/** Extensions that decode/encode more reliably as images than as raw video frames. */
const IMAGE_LIKE = new Set([
  "gif",
  "tiff",
  "ico",
  "avif",
  "heic",
  "heif",
  "svg",
  "tga",
  "ppm",
  "pgm",
  "pbm",
  "dds",
  "jp2",
]);

export function isImageLikeExt(ext: string): boolean {
  return IMAGE_LIKE.has(ext.toLowerCase());
}

export async function convertWithFFmpeg(
  file: File,
  targetExt: string,
  onProgress?: (percent: number) => void
): Promise<Blob> {
  const { fetchFile } = await import("@ffmpeg/util");

  const ffmpeg = await getFFmpeg();

  const handleProgress = ({ progress }: { progress: number }) => {
    // ffmpeg reports 0..1, occasionally slightly over due to rounding.
    onProgress?.(Math.min(99, Math.round(progress * 100)));
  };
  ffmpeg.on("progress", handleProgress);

  const inputName = `input.${file.name.split(".").pop() ?? "bin"}`;
  const outputName = `output.${targetExt}`;

  try {
    onProgress?.(2);
    await ffmpeg.writeFile(inputName, await fetchFile(file));
    onProgress?.(10);

    // A single, sane default command works for the overwhelming majority of
    // video/audio/image transcodes. FFmpeg infers codecs from the output
    // extension, which is exactly what we want here.
    await ffmpeg.exec(["-i", inputName, outputName]);

    const data = await ffmpeg.readFile(outputName);
    const arrayBufferView = data as Uint8Array;
    const blob = new Blob([arrayBufferView as unknown as BlobPart], { type: "application/octet-stream" });

    onProgress?.(100);
    return blob;
  } finally {
    ffmpeg.off("progress", handleProgress);
    try {
      await ffmpeg.deleteFile(inputName);
      await ffmpeg.deleteFile(outputName);
    } catch {
      // best-effort cleanup only
    }
  }
}
