"use client";

import { useEffect, useRef } from "react";

interface AdSlotProps {
  /** One of the NEXT_PUBLIC_AD_SLOT_* env values, passed in by the caller. */
  slotId: string | undefined;
  className?: string;
  format?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Renders a single AdSense unit. The publisher ID and every slot ID are
 * supplied via environment variables - nothing is hardcoded here, so the
 * same component works across every placement in the app.
 */
export default function AdSlot({ slotId, className, format = "auto" }: AdSlotProps) {
  const insRef = useRef<HTMLModElement>(null);
  const clientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID;

  useEffect(() => {
    if (!clientId || !slotId) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script may not have finished loading yet; safe to ignore.
    }
  }, [clientId, slotId]);

  if (!clientId || !slotId) return null;

  return (
    <div className={className ? `ad-slot ${className}` : "ad-slot"}>
      <span className="ad-label">— Advertisement —</span>
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
