"use client";

import { useCallback, useId, useRef } from "react";
import { useDragAndDrop } from "@/hooks/useDragAndDrop";

interface DropZoneProps {
  onFile: (file: File) => void;
}

export default function DropZone({ onFile }: DropZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();
  const { isDragging, dropZoneProps } = useDragAndDrop({ onFile });

  const handleClick = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleClick();
      }
    },
    [handleClick]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) onFile(file);
      // allow re-selecting the same file later
      e.target.value = "";
    },
    [onFile]
  );

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Upload a file to convert. Drag and drop, or press Enter to browse."
      className={`drop-zone ${isDragging ? "drop-zone-active" : ""}`}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      {...dropZoneProps}
    >
      <label htmlFor={inputId} className="sr-only">
        Choose a file to convert
      </label>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        className="sr-only"
        onChange={handleChange}
        aria-hidden="true"
        tabIndex={-1}
      />

      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="drop-zone-icon">
        <path
          d="M12 16V4m0 0L7 9m5-5l5 5M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <p className="drop-zone-title">Drop a file here, or click to browse</p>
      <p className="drop-zone-subtitle">Any format. Nothing is uploaded — conversion happens on this device.</p>
    </div>
  );
}
