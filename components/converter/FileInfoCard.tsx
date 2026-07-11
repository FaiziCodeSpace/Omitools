import { formatBytes } from "@/lib/utils";
import type { LoadedFile } from "@/types/converter";

const CATEGORY_ICON: Record<string, string> = {
  image: "🖼️",
  video: "🎬",
  audio: "🎵",
  document: "📄",
  spreadsheet: "📊",
  presentation: "📽️",
  archive: "🗄️",
  font: "🔤",
  cad3d: "🧊",
  vector: "✏️",
  subtitle: "💬",
  code: "🧩",
  design: "🎨",
  gis: "🗺️",
  email: "✉️",
};

interface FileInfoCardProps {
  loadedFile: LoadedFile;
  onRemove: () => void;
}

export default function FileInfoCard({ loadedFile, onRemove }: FileInfoCardProps) {
  const icon = loadedFile.category ? CATEGORY_ICON[loadedFile.category] ?? "📁" : "📁";

  return (
    <div className="file-info-card">
      <span className="file-info-icon" aria-hidden="true">
        {icon}
      </span>
      <div className="file-info-details">
        <p className="file-info-name" title={loadedFile.name}>
          {loadedFile.name}
        </p>
        <p className="file-info-meta">
          {formatBytes(loadedFile.size)} · .{loadedFile.extension.toUpperCase()}
          {loadedFile.category ? ` · ${loadedFile.category}` : ""}
        </p>
      </div>
      <button type="button" className="file-info-remove" onClick={onRemove} aria-label="Remove file">
        ✕
      </button>
    </div>
  );
}
