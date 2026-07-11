import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/metadata";
import { FORMAT_GROUPS, TOTAL_FORMAT_COUNT } from "@/lib/formats/formatMap";

export const metadata: Metadata = buildMetadata({
  title: "About & Privacy",
  description:
    "How the converter works, why nothing you convert is ever uploaded, and which file categories are supported.",
  path: "/about",
  keywords: ["file converter privacy", "client-side file conversion", "about"],
});

export default function AboutPage() {
  return (
    <div className="container about-page" style={{ paddingTop: "var(--space-5)", paddingBottom: "var(--space-5)" }}>
      <h1>About this converter</h1>
      <p>
        This tool converts files entirely inside your browser, using the same JavaScript engine that renders this
        page. There is no upload step and no server that ever sees your files, because there is no file-handling
        server in the first place.
      </p>

      <h2>How that actually works</h2>
      <p>
        Depending on the file you drop in, conversion runs through one of a few browser-native engines: the Canvas
        API for common image formats, a WebAssembly build of FFmpeg for video, audio and more exotic images, and
        purpose-built parsers (Mammoth.js and PDF.js) for extracting text from Word documents and PDFs. Formats
        without a safe, lossless client-side transform are repackaged as-is rather than falsely claiming a
        conversion that didn't really happen.
      </p>

      <h2>What that means for your privacy</h2>
      <ul className="privacy-grid">
        <li>Your file never leaves your device, there's no network request carrying its contents anywhere.</li>
        <li>Closing the tab discards everything, nothing is cached or stored server-side.</li>
        <li>Works offline once the page and any needed engine (like the FFmpeg core) have loaded.</li>
        <li>No account, no email, no tracking of what you convert.</li>
      </ul>

      <h2>Supported categories</h2>
      <p>The converter covers {TOTAL_FORMAT_COUNT}+ formats across {FORMAT_GROUPS.length} categories:</p>
      <ul className="privacy-grid">
        {FORMAT_GROUPS.map((group) => (
          <li key={group.id}>
            <strong>{group.label}</strong> — {group.description}
          </li>
        ))}
      </ul>

      <p>
        See the full list on the <Link href="/formats">supported formats page</Link>, or head straight to the{" "}
        <Link href="/converter">converter</Link> to try it.
      </p>
    </div>
  );
}
