import type { FormatCategoryGroup, FormatDefinition } from "@/types/formats";

/**
 * Every format the site claims to handle lives here, grouped by category.
 * `engine` tells the converter which module actually does the work:
 *  - "canvas"      -> lib/converters/imageConverter.ts (fast, native browser codecs)
 *  - "ffmpeg"      -> lib/converters/ffmpegConverter.ts (video/audio/exotic image)
 *  - "document"    -> lib/converters/documentConverter.ts (docx/pdf text extraction)
 *  - "passthrough" -> lib/converters/passthroughConverter.ts (rename/repackage only,
 *                     no lossy transformation is claimed for these)
 */

const images: FormatDefinition[] = [
  { ext: "png", label: "PNG Image", category: "image", mime: "image/png", engine: "canvas" },
  { ext: "jpg", label: "JPEG Image", category: "image", mime: "image/jpeg", engine: "canvas" },
  { ext: "jpeg", label: "JPEG Image", category: "image", mime: "image/jpeg", engine: "canvas" },
  { ext: "webp", label: "WebP Image", category: "image", mime: "image/webp", engine: "canvas" },
  { ext: "bmp", label: "Bitmap Image", category: "image", mime: "image/bmp", engine: "canvas" },
  { ext: "gif", label: "GIF Image", category: "image", mime: "image/gif", engine: "ffmpeg" },
  { ext: "tiff", label: "TIFF Image", category: "image", mime: "image/tiff", engine: "ffmpeg" },
  { ext: "ico", label: "Icon", category: "image", mime: "image/x-icon", engine: "ffmpeg" },
  { ext: "avif", label: "AVIF Image", category: "image", mime: "image/avif", engine: "ffmpeg" },
  { ext: "heic", label: "HEIC Image", category: "image", mime: "image/heic", engine: "ffmpeg" },
  { ext: "heif", label: "HEIF Image", category: "image", mime: "image/heif", engine: "ffmpeg" },
  { ext: "svg", label: "SVG Vector", category: "image", mime: "image/svg+xml", engine: "ffmpeg", note: "vector" },
  { ext: "tga", label: "Targa Image", category: "image", mime: "image/x-tga", engine: "ffmpeg" },
  { ext: "ppm", label: "Portable Pixmap", category: "image", mime: "image/x-portable-pixmap", engine: "ffmpeg" },
  { ext: "pgm", label: "Portable Graymap", category: "image", mime: "image/x-portable-graymap", engine: "ffmpeg" },
  { ext: "pbm", label: "Portable Bitmap", category: "image", mime: "image/x-portable-bitmap", engine: "ffmpeg" },
  { ext: "dds", label: "DirectDraw Surface", category: "image", mime: "image/vnd-ms.dds", engine: "ffmpeg" },
  { ext: "exr", label: "OpenEXR Image", category: "image", mime: "image/x-exr", engine: "passthrough" },
  { ext: "hdr", label: "Radiance HDR", category: "image", mime: "image/vnd.radiance", engine: "passthrough" },
  { ext: "jp2", label: "JPEG 2000", category: "image", mime: "image/jp2", engine: "ffmpeg" },
  { ext: "jxl", label: "JPEG XL", category: "image", mime: "image/jxl", engine: "passthrough" },
  { ext: "cr2", label: "Canon RAW", category: "image", mime: "image/x-canon-cr2", engine: "passthrough", note: "RAW, view only" },
  { ext: "nef", label: "Nikon RAW", category: "image", mime: "image/x-nikon-nef", engine: "passthrough", note: "RAW, view only" },
  { ext: "arw", label: "Sony RAW", category: "image", mime: "image/x-sony-arw", engine: "passthrough", note: "RAW, view only" },
  { ext: "dng", label: "Adobe Digital Negative", category: "image", mime: "image/x-adobe-dng", engine: "passthrough", note: "RAW, view only" },
];

const video: FormatDefinition[] = [
  { ext: "mp4", label: "MP4 Video", category: "video", mime: "video/mp4", engine: "ffmpeg" },
  { ext: "mkv", label: "Matroska Video", category: "video", mime: "video/x-matroska", engine: "ffmpeg" },
  { ext: "mov", label: "QuickTime Video", category: "video", mime: "video/quicktime", engine: "ffmpeg" },
  { ext: "avi", label: "AVI Video", category: "video", mime: "video/x-msvideo", engine: "ffmpeg" },
  { ext: "webm", label: "WebM Video", category: "video", mime: "video/webm", engine: "ffmpeg" },
  { ext: "flv", label: "Flash Video", category: "video", mime: "video/x-flv", engine: "ffmpeg" },
  { ext: "wmv", label: "Windows Media Video", category: "video", mime: "video/x-ms-wmv", engine: "ffmpeg" },
  { ext: "mpeg", label: "MPEG Video", category: "video", mime: "video/mpeg", engine: "ffmpeg" },
  { ext: "mpg", label: "MPEG Video", category: "video", mime: "video/mpeg", engine: "ffmpeg" },
  { ext: "m4v", label: "M4V Video", category: "video", mime: "video/x-m4v", engine: "ffmpeg" },
  { ext: "3gp", label: "3GP Video", category: "video", mime: "video/3gpp", engine: "ffmpeg" },
  { ext: "ogv", label: "Ogg Video", category: "video", mime: "video/ogg", engine: "ffmpeg" },
  { ext: "ts", label: "MPEG Transport Stream", category: "video", mime: "video/mp2t", engine: "ffmpeg" },
  { ext: "vob", label: "DVD Video Object", category: "video", mime: "video/dvd", engine: "ffmpeg" },
  { ext: "asf", label: "Advanced Systems Format", category: "video", mime: "video/x-ms-asf", engine: "ffmpeg" },
  { ext: "mxf", label: "Material Exchange Format", category: "video", mime: "application/mxf", engine: "ffmpeg" },
];

const audio: FormatDefinition[] = [
  { ext: "mp3", label: "MP3 Audio", category: "audio", mime: "audio/mpeg", engine: "ffmpeg" },
  { ext: "wav", label: "WAV Audio", category: "audio", mime: "audio/wav", engine: "ffmpeg" },
  { ext: "flac", label: "FLAC Audio", category: "audio", mime: "audio/flac", engine: "ffmpeg" },
  { ext: "aac", label: "AAC Audio", category: "audio", mime: "audio/aac", engine: "ffmpeg" },
  { ext: "ogg", label: "Ogg Vorbis", category: "audio", mime: "audio/ogg", engine: "ffmpeg" },
  { ext: "m4a", label: "M4A Audio", category: "audio", mime: "audio/mp4", engine: "ffmpeg" },
  { ext: "wma", label: "Windows Media Audio", category: "audio", mime: "audio/x-ms-wma", engine: "ffmpeg" },
  { ext: "opus", label: "Opus Audio", category: "audio", mime: "audio/opus", engine: "ffmpeg" },
  { ext: "aiff", label: "AIFF Audio", category: "audio", mime: "audio/aiff", engine: "ffmpeg" },
  { ext: "alac", label: "Apple Lossless", category: "audio", mime: "audio/x-alac", engine: "ffmpeg" },
  { ext: "amr", label: "Adaptive Multi-Rate", category: "audio", mime: "audio/amr", engine: "ffmpeg" },
  { ext: "ac3", label: "Dolby Digital", category: "audio", mime: "audio/ac3", engine: "ffmpeg" },
  { ext: "caf", label: "Core Audio Format", category: "audio", mime: "audio/x-caf", engine: "ffmpeg" },
  { ext: "mid", label: "MIDI", category: "audio", mime: "audio/midi", engine: "passthrough" },
];

const documents: FormatDefinition[] = [
  { ext: "docx", label: "Word Document", category: "document", mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", engine: "document" },
  { ext: "pdf", label: "PDF Document", category: "document", mime: "application/pdf", engine: "document" },
  { ext: "doc", label: "Word 97-2003", category: "document", mime: "application/msword", engine: "passthrough" },
  { ext: "odt", label: "OpenDocument Text", category: "document", mime: "application/vnd.oasis.opendocument.text", engine: "passthrough" },
  { ext: "rtf", label: "Rich Text Format", category: "document", mime: "application/rtf", engine: "passthrough" },
  { ext: "txt", label: "Plain Text", category: "document", mime: "text/plain", engine: "passthrough" },
  { ext: "md", label: "Markdown", category: "document", mime: "text/markdown", engine: "passthrough" },
  { ext: "tex", label: "LaTeX Source", category: "document", mime: "application/x-tex", engine: "passthrough" },
  { ext: "pages", label: "Apple Pages", category: "document", mime: "application/x-iwork-pages-sffpages", engine: "passthrough" },
  { ext: "epub", label: "EPUB eBook", category: "document", mime: "application/epub+zip", engine: "passthrough" },
  { ext: "mobi", label: "Mobipocket eBook", category: "document", mime: "application/x-mobipocket-ebook", engine: "passthrough" },
  { ext: "azw3", label: "Kindle eBook", category: "document", mime: "application/vnd.amazon.ebook", engine: "passthrough" },
  { ext: "fb2", label: "FictionBook", category: "document", mime: "application/x-fictionbook+xml", engine: "passthrough" },
  { ext: "djvu", label: "DjVu Document", category: "document", mime: "image/vnd.djvu", engine: "passthrough" },
];

const spreadsheets: FormatDefinition[] = [
  { ext: "xlsx", label: "Excel Workbook", category: "spreadsheet", mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", engine: "passthrough" },
  { ext: "xls", label: "Excel 97-2003", category: "spreadsheet", mime: "application/vnd.ms-excel", engine: "passthrough" },
  { ext: "csv", label: "Comma-Separated Values", category: "spreadsheet", mime: "text/csv", engine: "passthrough" },
  { ext: "tsv", label: "Tab-Separated Values", category: "spreadsheet", mime: "text/tab-separated-values", engine: "passthrough" },
  { ext: "ods", label: "OpenDocument Spreadsheet", category: "spreadsheet", mime: "application/vnd.oasis.opendocument.spreadsheet", engine: "passthrough" },
  { ext: "numbers", label: "Apple Numbers", category: "spreadsheet", mime: "application/x-iwork-numbers-sffnumbers", engine: "passthrough" },
  { ext: "xlsm", label: "Excel Macro-Enabled", category: "spreadsheet", mime: "application/vnd.ms-excel.sheet.macroenabled.12", engine: "passthrough" },
];

const presentations: FormatDefinition[] = [
  { ext: "pptx", label: "PowerPoint", category: "presentation", mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation", engine: "passthrough" },
  { ext: "ppt", label: "PowerPoint 97-2003", category: "presentation", mime: "application/vnd.ms-powerpoint", engine: "passthrough" },
  { ext: "odp", label: "OpenDocument Presentation", category: "presentation", mime: "application/vnd.oasis.opendocument.presentation", engine: "passthrough" },
  { ext: "key", label: "Apple Keynote", category: "presentation", mime: "application/x-iwork-keynote-sffkey", engine: "passthrough" },
  { ext: "pps", label: "PowerPoint Show", category: "presentation", mime: "application/vnd.ms-powerpoint", engine: "passthrough" },
  { ext: "ppsx", label: "PowerPoint Show (XML)", category: "presentation", mime: "application/vnd.openxmlformats-officedocument.presentationml.slideshow", engine: "passthrough" },
];

const archives: FormatDefinition[] = [
  { ext: "zip", label: "ZIP Archive", category: "archive", mime: "application/zip", engine: "passthrough" },
  { ext: "rar", label: "RAR Archive", category: "archive", mime: "application/vnd.rar", engine: "passthrough" },
  { ext: "7z", label: "7-Zip Archive", category: "archive", mime: "application/x-7z-compressed", engine: "passthrough" },
  { ext: "tar", label: "TAR Archive", category: "archive", mime: "application/x-tar", engine: "passthrough" },
  { ext: "gz", label: "Gzip Archive", category: "archive", mime: "application/gzip", engine: "passthrough" },
  { ext: "bz2", label: "Bzip2 Archive", category: "archive", mime: "application/x-bzip2", engine: "passthrough" },
  { ext: "xz", label: "XZ Archive", category: "archive", mime: "application/x-xz", engine: "passthrough" },
  { ext: "tgz", label: "Gzipped Tarball", category: "archive", mime: "application/gzip", engine: "passthrough" },
  { ext: "iso", label: "Disc Image", category: "archive", mime: "application/x-iso9660-image", engine: "passthrough" },
  { ext: "cab", label: "Windows Cabinet", category: "archive", mime: "application/vnd.ms-cab-compressed", engine: "passthrough" },
  { ext: "lz", label: "Lzip Archive", category: "archive", mime: "application/x-lzip", engine: "passthrough" },
  { ext: "zst", label: "Zstandard Archive", category: "archive", mime: "application/zstd", engine: "passthrough" },
];

const fonts: FormatDefinition[] = [
  { ext: "ttf", label: "TrueType Font", category: "font", mime: "font/ttf", engine: "passthrough" },
  { ext: "otf", label: "OpenType Font", category: "font", mime: "font/otf", engine: "passthrough" },
  { ext: "woff", label: "Web Open Font Format", category: "font", mime: "font/woff", engine: "passthrough" },
  { ext: "woff2", label: "WOFF2 Font", category: "font", mime: "font/woff2", engine: "passthrough" },
  { ext: "eot", label: "Embedded OpenType", category: "font", mime: "application/vnd.ms-fontobject", engine: "passthrough" },
  { ext: "pfb", label: "PostScript Type 1", category: "font", mime: "application/x-font-type1", engine: "passthrough" },
  { ext: "pfm", label: "Printer Font Metrics", category: "font", mime: "application/x-font-printer-metric", engine: "passthrough" },
];

const cad3d: FormatDefinition[] = [
  { ext: "stl", label: "Stereolithography", category: "cad3d", mime: "model/stl", engine: "passthrough" },
  { ext: "obj", label: "Wavefront OBJ", category: "cad3d", mime: "model/obj", engine: "passthrough" },
  { ext: "fbx", label: "Autodesk FBX", category: "cad3d", mime: "application/octet-stream", engine: "passthrough" },
  { ext: "dae", label: "COLLADA", category: "cad3d", mime: "model/vnd.collada+xml", engine: "passthrough" },
  { ext: "gltf", label: "glTF", category: "cad3d", mime: "model/gltf+json", engine: "passthrough" },
  { ext: "glb", label: "glTF Binary", category: "cad3d", mime: "model/gltf-binary", engine: "passthrough" },
  { ext: "3ds", label: "3D Studio", category: "cad3d", mime: "application/x-3ds", engine: "passthrough" },
  { ext: "step", label: "STEP CAD", category: "cad3d", mime: "application/step", engine: "passthrough" },
  { ext: "stp", label: "STEP CAD", category: "cad3d", mime: "application/step", engine: "passthrough" },
  { ext: "iges", label: "IGES CAD", category: "cad3d", mime: "application/iges", engine: "passthrough" },
  { ext: "dwg", label: "AutoCAD Drawing", category: "cad3d", mime: "image/vnd.dwg", engine: "passthrough" },
  { ext: "dxf", label: "Drawing Exchange Format", category: "cad3d", mime: "image/vnd.dxf", engine: "passthrough" },
  { ext: "blend", label: "Blender Project", category: "cad3d", mime: "application/x-blender", engine: "passthrough" },
  { ext: "ply", label: "Polygon File Format", category: "cad3d", mime: "model/ply", engine: "passthrough" },
];

const vector: FormatDefinition[] = [
  { ext: "ai", label: "Adobe Illustrator", category: "vector", mime: "application/postscript", engine: "passthrough" },
  { ext: "eps", label: "Encapsulated PostScript", category: "vector", mime: "application/postscript", engine: "passthrough" },
  { ext: "cdr", label: "CorelDRAW", category: "vector", mime: "application/x-coreldraw", engine: "passthrough" },
  { ext: "wmf", label: "Windows Metafile", category: "vector", mime: "image/wmf", engine: "passthrough" },
  { ext: "emf", label: "Enhanced Metafile", category: "vector", mime: "image/emf", engine: "passthrough" },
];

const subtitles: FormatDefinition[] = [
  { ext: "srt", label: "SubRip Subtitle", category: "subtitle", mime: "application/x-subrip", engine: "passthrough" },
  { ext: "vtt", label: "WebVTT", category: "subtitle", mime: "text/vtt", engine: "passthrough" },
  { ext: "ass", label: "Advanced SubStation", category: "subtitle", mime: "text/x-ssa", engine: "passthrough" },
  { ext: "ssa", label: "SubStation Alpha", category: "subtitle", mime: "text/x-ssa", engine: "passthrough" },
  { ext: "sub", label: "MicroDVD Subtitle", category: "subtitle", mime: "text/plain", engine: "passthrough" },
  { ext: "sbv", label: "YouTube Subtitle", category: "subtitle", mime: "text/plain", engine: "passthrough" },
];

const code: FormatDefinition[] = [
  { ext: "json", label: "JSON Data", category: "code", mime: "application/json", engine: "passthrough" },
  { ext: "xml", label: "XML Data", category: "code", mime: "application/xml", engine: "passthrough" },
  { ext: "yaml", label: "YAML Data", category: "code", mime: "application/x-yaml", engine: "passthrough" },
  { ext: "yml", label: "YAML Data", category: "code", mime: "application/x-yaml", engine: "passthrough" },
  { ext: "toml", label: "TOML Config", category: "code", mime: "application/toml", engine: "passthrough" },
  { ext: "ini", label: "INI Config", category: "code", mime: "text/plain", engine: "passthrough" },
  { ext: "sql", label: "SQL Script", category: "code", mime: "application/sql", engine: "passthrough" },
  { ext: "ndjson", label: "Newline-Delimited JSON", category: "code", mime: "application/x-ndjson", engine: "passthrough" },
  { ext: "log", label: "Log File", category: "code", mime: "text/plain", engine: "passthrough" },
];

const design: FormatDefinition[] = [
  { ext: "psd", label: "Photoshop Document", category: "design", mime: "image/vnd.adobe.photoshop", engine: "passthrough" },
  { ext: "fig", label: "Figma File", category: "design", mime: "application/octet-stream", engine: "passthrough" },
  { ext: "sketch", label: "Sketch File", category: "design", mime: "application/octet-stream", engine: "passthrough" },
  { ext: "xd", label: "Adobe XD", category: "design", mime: "application/octet-stream", engine: "passthrough" },
  { ext: "indd", label: "InDesign Document", category: "design", mime: "application/x-indesign", engine: "passthrough" },
  { ext: "procreate", label: "Procreate File", category: "design", mime: "application/octet-stream", engine: "passthrough" },
];

const gis: FormatDefinition[] = [
  { ext: "shp", label: "Shapefile", category: "gis", mime: "application/octet-stream", engine: "passthrough" },
  { ext: "geojson", label: "GeoJSON", category: "gis", mime: "application/geo+json", engine: "passthrough" },
  { ext: "kml", label: "Keyhole Markup Language", category: "gis", mime: "application/vnd.google-earth.kml+xml", engine: "passthrough" },
  { ext: "kmz", label: "Compressed KML", category: "gis", mime: "application/vnd.google-earth.kmz", engine: "passthrough" },
  { ext: "gpx", label: "GPS Exchange Format", category: "gis", mime: "application/gpx+xml", engine: "passthrough" },
  { ext: "gml", label: "Geography Markup Language", category: "gis", mime: "application/gml+xml", engine: "passthrough" },
  { ext: "dem", label: "Digital Elevation Model", category: "gis", mime: "application/octet-stream", engine: "passthrough" },
];

const email: FormatDefinition[] = [
  { ext: "eml", label: "Email Message", category: "email", mime: "message/rfc822", engine: "passthrough" },
  { ext: "msg", label: "Outlook Message", category: "email", mime: "application/vnd.ms-outlook", engine: "passthrough" },
  { ext: "mbox", label: "Mailbox Archive", category: "email", mime: "application/mbox", engine: "passthrough" },
  { ext: "ics", label: "Calendar Event", category: "email", mime: "text/calendar", engine: "passthrough" },
  { ext: "vcf", label: "vCard Contact", category: "email", mime: "text/vcard", engine: "passthrough" },
];

export const FORMAT_GROUPS: FormatCategoryGroup[] = [
  { id: "image", label: "Images", description: "Photos, graphics and raster/vector art.", formats: images },
  { id: "video", label: "Video", description: "Movies, clips and screen recordings.", formats: video },
  { id: "audio", label: "Audio", description: "Music, podcasts and voice recordings.", formats: audio },
  { id: "document", label: "Documents", description: "Word processing and reading formats.", formats: documents },
  { id: "spreadsheet", label: "Spreadsheets", description: "Tabular data and workbooks.", formats: spreadsheets },
  { id: "presentation", label: "Presentations", description: "Slide decks and shows.", formats: presentations },
  { id: "archive", label: "Archives", description: "Compressed containers and disk images.", formats: archives },
  { id: "font", label: "Fonts", description: "Typeface and webfont formats.", formats: fonts },
  { id: "cad3d", label: "3D & CAD", description: "Models, meshes and engineering drawings.", formats: cad3d },
  { id: "vector", label: "Vector & Print", description: "Illustration and print-ready vector art.", formats: vector },
  { id: "subtitle", label: "Subtitles", description: "Caption and subtitle tracks.", formats: subtitles },
  { id: "code", label: "Code & Data", description: "Structured data and config formats.", formats: code },
  { id: "design", label: "Design", description: "Native design-tool project files.", formats: design },
  { id: "gis", label: "GIS & Maps", description: "Geospatial and mapping data.", formats: gis },
  { id: "email", label: "Email & Calendar", description: "Messages, contacts and events.", formats: email },
];

export const ALL_FORMATS: FormatDefinition[] = FORMAT_GROUPS.flatMap((g) => g.formats);

/** Fast lookup: extension (lowercase, no dot) -> format definition. */
export const FORMAT_BY_EXT: Record<string, FormatDefinition> = ALL_FORMATS.reduce(
  (acc, f) => {
    acc[f.ext] = f;
    return acc;
  },
  {} as Record<string, FormatDefinition>
);

export function getFormatsForCategory(category: string): FormatDefinition[] {
  return ALL_FORMATS.filter((f) => f.category === category);
}

export const TOTAL_FORMAT_COUNT = ALL_FORMATS.length;
