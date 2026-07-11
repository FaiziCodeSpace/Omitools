import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import FormatTabs from "@/components/formats/FormatTabs";
import { buildMetadata, SITE_URL } from "@/lib/seo/metadata";
import { FORMAT_GROUPS, TOTAL_FORMAT_COUNT } from "@/lib/formats/formatMap";

export const metadata: Metadata = buildMetadata({
  title: "Supported File Formats",
  description: `Browse all ${TOTAL_FORMAT_COUNT}+ file formats supported by the converter, organized by category: images, video, audio, documents, archives, fonts, 3D, and more.`,
  path: "/formats",
  keywords: ["supported file formats", "file format list", "convert file types"],
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Formats", item: `${SITE_URL}/formats` },
  ],
};

export default function FormatsPage() {
  return (
    <div className="container" style={{ paddingTop: "var(--space-5)", paddingBottom: "var(--space-5)" }}>
      <JsonLd data={breadcrumbSchema} />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <a href="/">Home</a> / Formats
      </nav>

      <div className="section-heading">
        <h1>Supported file formats</h1>
        <p>{TOTAL_FORMAT_COUNT}+ formats across {FORMAT_GROUPS.length} categories, from everyday photos to CAD models.</p>
      </div>

      <FormatTabs groups={FORMAT_GROUPS} />
    </div>
  );
}
