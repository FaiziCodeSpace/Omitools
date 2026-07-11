"use client";

import { useCallback, useRef, useState } from "react";
import { getFFmpeg } from "@/lib/converters/ffmpegConverter";

interface UseFfmpegResult {
  isLoaded: boolean;
  isLoading: boolean;
  loadError: string | null;
  ensureLoaded: () => Promise<void>;
}

/**
 * Loads the FFmpeg WASM core exactly once and reuses it for every
 * conversion in the session. Components can call `ensureLoaded()` ahead of
 * time (e.g. on drop) so the first real conversion doesn't pay the full
 * download latency inline with the progress bar.
 */
export function useFfmpeg(): UseFfmpegResult {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const inFlight = useRef<Promise<void> | null>(null);

  const ensureLoaded = useCallback(async () => {
    if (isLoaded) return;
    if (inFlight.current) return inFlight.current;

    setIsLoading(true);
    setLoadError(null);

    inFlight.current = getFFmpeg()
      .then(() => {
        setIsLoaded(true);
      })
      .catch((err: unknown) => {
        setLoadError(err instanceof Error ? err.message : "Failed to load the conversion engine.");
        throw err;
      })
      .finally(() => {
        setIsLoading(false);
        inFlight.current = null;
      });

    return inFlight.current;
  }, [isLoaded]);

  return { isLoaded, isLoading, loadError, ensureLoaded };
}
