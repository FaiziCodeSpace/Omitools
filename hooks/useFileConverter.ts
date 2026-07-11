"use client";

import { useCallback, useState } from "react";
import { detectCategory, getExtension } from "@/lib/formats/detectFormat";
import { FORMAT_BY_EXT, getFormatsForCategory } from "@/lib/formats/formatMap";
import { buildOutputFilename } from "@/lib/utils";
import type { ConverterState, LoadedFile } from "@/types/converter";
import type { FormatDefinition } from "@/types/formats";

const initialState: ConverterState = {
  loadedFile: null,
  targetFormat: null,
  status: "idle",
  progress: 0,
  statusText: "",
  outputBlob: null,
  outputFilename: null,
  errorMessage: null,
};

export function useFileConverter() {
  const [state, setState] = useState<ConverterState>(initialState);

  const loadFile = useCallback((file: File) => {
    const extension = getExtension(file.name);
    const category = detectCategory(file.name, file.type);
    const loadedFile: LoadedFile = {
      file,
      name: file.name,
      size: file.size,
      extension,
      category,
      mime: file.type,
    };

    setState({
      ...initialState,
      loadedFile,
      status: "ready",
    });
  }, []);

  const setTargetFormat = useCallback((ext: string) => {
    setState((prev) => ({ ...prev, targetFormat: ext, status: "ready", outputBlob: null, outputFilename: null }));
  }, []);

  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  const availableTargets = useCallback((): FormatDefinition[] => {
    if (!state.loadedFile?.category) return [];
    return getFormatsForCategory(state.loadedFile.category).filter(
      (f) => f.ext !== state.loadedFile?.extension
    );
  }, [state.loadedFile]);

  const convert = useCallback(async () => {
    const { loadedFile, targetFormat } = state;
    if (!loadedFile || !targetFormat) return;

    setState((prev) => ({ ...prev, status: "converting", progress: 0, statusText: "Starting...", errorMessage: null }));

    const onProgress = (percent: number, text?: string) => {
      setState((prev) => ({ ...prev, progress: percent, statusText: text ?? prev.statusText }));
    };

    try {
      const targetDef = FORMAT_BY_EXT[targetFormat];
      const sourceExt = loadedFile.extension;
      let blob: Blob;

      if (targetDef?.engine === "canvas") {
        onProgress(5, "Decoding image...");
        const { convertImage } = await import("@/lib/converters/imageConverter");
        blob = await convertImage(loadedFile.file, targetFormat, (p) => onProgress(p, "Re-encoding image..."));
      } else if (targetDef?.engine === "document") {
        onProgress(5, "Reading document...");
        const { convertDocument } = await import("@/lib/converters/documentConverter");
        blob = await convertDocument(loadedFile.file, sourceExt, targetFormat, (p) =>
          onProgress(p, "Extracting content...")
        );
      } else if (targetDef?.engine === "ffmpeg" || ["video", "audio"].includes(loadedFile.category ?? "")) {
        onProgress(2, "Loading conversion engine...");
        const { convertWithFFmpeg } = await import("@/lib/converters/ffmpegConverter");
        blob = await convertWithFFmpeg(loadedFile.file, targetFormat, (p) => onProgress(p, "Transcoding..."));
      } else {
        onProgress(10, "Preparing file...");
        const { convertPassthrough } = await import("@/lib/converters/passthroughConverter");
        blob = await convertPassthrough(loadedFile.file, targetDef?.mime ?? "", (p) => onProgress(p, "Repackaging..."));
      }

      const outputFilename = buildOutputFilename(loadedFile.name, targetFormat);
      setState((prev) => ({
        ...prev,
        status: "done",
        progress: 100,
        statusText: "Done",
        outputBlob: blob,
        outputFilename,
      }));
    } catch (err) {
      setState((prev) => ({
        ...prev,
        status: "error",
        errorMessage: err instanceof Error ? err.message : "Conversion failed. Please try a different format.",
      }));
    }
  }, [state]);

  return {
    state,
    loadFile,
    setTargetFormat,
    convert,
    reset,
    availableTargets: availableTargets(),
  };
}
