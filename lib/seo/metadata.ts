import type { Metadata } from "next";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://yourdomain.com";
export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "Universal Format Converter";

interface BuildMetadataArgs {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImagePath?: string;
  type?: "website" | "article";
}

export function buildMetadata({
  title,
  description,
  path,
  keywords = [],
  ogImagePath = "/og-image.png",
  type = "website",
}: BuildMetadataArgs): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = path === "/" ? title : `${title} | ${SITE_NAME}`;
  const ogImage = `${SITE_URL}${ogImagePath}`;

  return {
    title: fullTitle,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      images: [{ url: ogImage, width: 1200, height: 630, alt: fullTitle }],
      type,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
  };
}
