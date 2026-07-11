# Universal Format Converter

A Next.js 14 (App Router) app that converts images, video, audio, documents
and 150+ other file formats entirely in the browser. Nothing is ever
uploaded, no backend ever touches your files.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in your real values
npm run dev
```

Open http://localhost:3000.

For production:

```bash
npm run build
npm run start
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL, used in metadata, sitemap, OG tags |
| `NEXT_PUBLIC_SITE_NAME` | Site name shown in header/footer/titles |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | Your AdSense publisher ID |
| `NEXT_PUBLIC_AD_SLOT_HOME_TOP` / `_HOME_MIDDLE` / `_CONVERTER_BOTTOM` / `_BLOG_SIDEBAR` / `_BLOG_FOOTER` | Individual AdSense ad unit slot IDs |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 measurement ID (optional - leave blank to disable) |
| `NEXT_PUBLIC_FFMPEG_CORE_URL` | Base URL the browser loads the FFmpeg WASM core from |

No AdSense/GA IDs set? The ad slots and analytics scripts simply don't
render - the app works fine without them.

## Available scripts

- `npm run dev` - start the dev server
- `npm run build` - production build
- `npm run start` - run the production build
- `npm run lint` - run ESLint

## How conversion works

| Category | Engine | Notes |
|---|---|---|
| Common raster images (PNG/JPG/WEBP/BMP) | Canvas API | Fast, no WASM download |
| GIF/TIFF/HEIC/AVIF/exotic images, all video, all audio | FFmpeg (WASM), loaded lazily on first use | Real-time progress via FFmpeg's callback |
| DOCX -> TXT/HTML | Mammoth.js | |
| PDF -> TXT/HTML | PDF.js | Extracts existing text layers; does not OCR scanned PDFs |
| Everything else (archives, fonts, CAD/3D, design files, etc.) | Passthrough | Repackaged under the new extension/MIME; no lossy transform is claimed |

## Project structure

```
format-converter/
├── app/                     # Routes (App Router)
│   ├── layout.tsx           # Root layout: fonts, metadata, AdSense/GA scripts
│   ├── page.tsx             # Home page
│   ├── converter/page.tsx   # Converter tool
│   ├── formats/page.tsx     # Full supported-formats grid
│   ├── blog/                # Blog index + [slug] posts (SSG)
│   ├── about/page.tsx
│   ├── sitemap.ts / robots.ts / manifest.ts
├── components/
│   ├── layout/               # Header, MobileNav, Footer, ScrollToTop
│   ├── converter/             # DropZone, FormatSelect, ProgressBar, etc.
│   ├── formats/FormatTabs.tsx
│   ├── ads/AdSlot.tsx
│   ├── blog/                  # BlogCard, BlogSidebarAd
│   └── seo/JsonLd.tsx
├── lib/
│   ├── converters/            # imageConverter, ffmpegConverter, documentConverter, passthroughConverter
│   ├── formats/                # formatMap.ts (the format catalog), detectFormat.ts
│   ├── seo/metadata.ts
│   ├── blog.ts
│   └── utils.ts
├── hooks/                      # useFileConverter, useFfmpeg, useDragAndDrop
├── types/                      # formats.d.ts, converter.d.ts
├── content/blog/                # Static JSON blog posts
├── public/                      # favicon, OG image, PWA icons
└── styles/theme.css             # Dark theme design tokens
```

## Notes on the FFmpeg WASM core

`next.config.mjs` sets `Cross-Origin-Embedder-Policy: require-corp` and
`Cross-Origin-Opener-Policy: same-origin` on every route, which is required
for `SharedArrayBuffer` (and therefore the multi-threaded FFmpeg core) to
work. If you swap `NEXT_PUBLIC_FFMPEG_CORE_URL` for a self-hosted copy of
`@ffmpeg/core`, make sure it's served with matching CORS headers.

## Adding a blog post

Drop a new JSON file into `content/blog/` following the shape in
`lib/blog.ts` (`slug`, `title`, `date`, `author`, `excerpt`, `keywords`,
`body` as an array of `{ type: "p" | "h2" | "ul" | "ol", text?, items? }`
blocks). It's picked up automatically by the blog index, the `[slug]` route,
and the sitemap - no other wiring needed.
