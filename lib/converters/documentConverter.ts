/**
 * Handles the two document formats we can meaningfully transform client-side:
 *  - DOCX -> TXT / HTML, via Mammoth.js
 *  - PDF  -> TXT / HTML, via PDF.js text-layer extraction
 *
 * Both libraries are WASM/parser-heavy and browser-only, so callers should
 * dynamically import this module (`ssr: false`) rather than importing it
 * at the top of a server-rendered file.
 */

function wrapHtmlDocument(title: string, bodyHtml: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${title}</title>
<style>
  body { font-family: system-ui, sans-serif; max-width: 800px; margin: 2rem auto; line-height: 1.6; padding: 0 1rem; }
  img { max-width: 100%; }
</style>
</head>
<body>
${bodyHtml}
</body>
</html>`;
}

async function convertDocx(file: File, targetExt: string): Promise<Blob> {
  const mammoth = await import("mammoth/mammoth.browser");
  const arrayBuffer = await file.arrayBuffer();

  if (targetExt === "html") {
    const result = await mammoth.convertToHtml({ arrayBuffer });
    return new Blob([wrapHtmlDocument(file.name, result.value)], { type: "text/html" });
  }

  const result = await mammoth.extractRawText({ arrayBuffer });
  return new Blob([result.value], { type: "text/plain" });
}

async function convertPdf(
  file: File,
  targetExt: string,
  onProgress?: (percent: number) => void
): Promise<Blob> {
  const pdfjsLib = await import("pdfjs-dist");
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  const pageTexts: string[] = [];
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const textContent = await page.getTextContent();
    const pageText = textContent.items.map((item) => ("str" in item ? item.str : "")).join(" ");
    pageTexts.push(pageText);
    onProgress?.(Math.round((i / pdf.numPages) * 100));
  }

  if (targetExt === "html") {
    const bodyHtml = pageTexts
      .map((text, idx) => `<section><h2>Page ${idx + 1}</h2><p>${text.replace(/\n/g, "<br/>")}</p></section>`)
      .join("\n");
    return new Blob([wrapHtmlDocument(file.name, bodyHtml)], { type: "text/html" });
  }

  return new Blob([pageTexts.join("\n\n")], { type: "text/plain" });
}

export async function convertDocument(
  file: File,
  sourceExt: string,
  targetExt: string,
  onProgress?: (percent: number) => void
): Promise<Blob> {
  onProgress?.(10);

  if (sourceExt === "docx") {
    const blob = await convertDocx(file, targetExt);
    onProgress?.(100);
    return blob;
  }

  if (sourceExt === "pdf") {
    return convertPdf(file, targetExt, onProgress);
  }

  throw new Error(`No document extraction path for ".${sourceExt}" files.`);
}
