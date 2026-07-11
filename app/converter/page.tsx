import type { Metadata } from "next";
import dynamic from "next/dynamic";
import AdSlot from "@/components/ads/AdSlot";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, SITE_URL } from "@/lib/seo/metadata";
import { TOTAL_FORMAT_COUNT } from "@/lib/formats/formatMap";

export const metadata: Metadata = buildMetadata({
  title: "Free Online File Converter",
  description: `Convert between ${TOTAL_FORMAT_COUNT}+ file formats instantly in your browser. Images, video, audio and documents, no upload required.`,
  path: "/converter",
  keywords: ["file converter", "convert file online", "image converter", "video converter", "audio converter"],
});

// The widget touches Canvas, FFmpeg WASM, and File APIs - all browser-only -
// so it's dynamically imported with ssr disabled to avoid hydration errors.
const ConverterWidget = dynamic(() => import("@/components/converter/ConverterWidget"), {
  ssr: false,
  loading: () => <div className="converter-card" aria-busy="true" style={{ minHeight: 280 }} />,
});

const webAppSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Universal Format Converter",
  url: `${SITE_URL}/converter`,
  description: `Convert between ${TOTAL_FORMAT_COUNT}+ file formats entirely in the browser.`,
  applicationCategory: "UtilitiesApplication",
  browserRequirements: "Requires a modern browser with JavaScript enabled.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function ConverterPage() {
  return (
    <div className="converter-page">
      <JsonLd data={webAppSchema} />
      <div className="container">
        <div className="section-heading">
          <h1>Convert your file</h1>
          <p>Drop a file below, pick an output format, and download the result. Nothing leaves your device.</p>
        </div>

        <ConverterWidget />
      </div>

      <AdSlot slotId={process.env.NEXT_PUBLIC_AD_SLOT_CONVERTER_BOTTOM} className="ad-slot-converter-bottom" />
    </div>
  );
}
