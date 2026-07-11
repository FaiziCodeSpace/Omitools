"use client";

import { useCallback, useEffect } from "react";
import DropZone from "@/components/converter/DropZone";
import FileInfoCard from "@/components/converter/FileInfoCard";
import FormatSelect from "@/components/converter/FormatSelect";
import ProgressBar from "@/components/converter/ProgressBar";
import ConvertButton from "@/components/converter/ConvertButton";
import DownloadButton from "@/components/converter/DownloadButton";
import { useFileConverter } from "@/hooks/useFileConverter";
import { FORMAT_BY_EXT } from "@/lib/formats/formatMap";

export default function ConverterWidget() {
  const { state, loadFile, setTargetFormat, convert, reset, availableTargets } = useFileConverter();
  const { loadedFile, targetFormat, status, progress, statusText, outputBlob, outputFilename, errorMessage } = state;

  const canConvert = Boolean(loadedFile && targetFormat && status !== "converting");

  // Enter triggers conversion when a file + target format are ready and the
  // converter page has focus, per the product spec.
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "Enter") return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "SELECT" || tag === "BUTTON") return; // avoid double-triggering
      if (canConvert) convert();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canConvert, convert]);

  const handleFile = useCallback((file: File) => loadFile(file), [loadFile]);

  return (
    <div className="converter-card">
      {!loadedFile && <DropZone onFile={handleFile} />}

      {loadedFile && (
        <>
          <FileInfoCard loadedFile={loadedFile} onRemove={reset} />

          <div className="format-row">
            <FormatSelect
              id="from-format"
              label="From"
              disabled
              value={loadedFile.extension}
              options={loadedFile.extension && FORMAT_BY_EXT[loadedFile.extension] ? [FORMAT_BY_EXT[loadedFile.extension]] : []}
            />
            <span className="format-swap-icon" aria-hidden="true">
              →
            </span>
            <FormatSelect
              id="to-format"
              label="To"
              value={targetFormat}
              options={availableTargets}
              onChange={setTargetFormat}
              placeholder={availableTargets.length ? "Choose output format" : "No targets available"}
            />
          </div>

          {status === "converting" && <ProgressBar progress={progress} statusText={statusText} />}

          {errorMessage && <p className="error-banner">{errorMessage}</p>}

          <div className="converter-actions">
            {status === "done" && outputBlob && outputFilename ? (
              <DownloadButton blob={outputBlob} filename={outputFilename} />
            ) : (
              <ConvertButton onClick={convert} disabled={!canConvert} isConverting={status === "converting"} />
            )}
          </div>
        </>
      )}

      <p className="privacy-note">🔒 Files are processed locally and are never uploaded.</p>
    </div>
  );
}
