import { downloadBlob } from "@/lib/utils";

interface DownloadButtonProps {
  blob: Blob;
  filename: string;
}

export default function DownloadButton({ blob, filename }: DownloadButtonProps) {
  return (
    <button type="button" className="btn btn-success btn-download" onClick={() => downloadBlob(blob, filename)}>
      ⬇ Download {filename}
    </button>
  );
}
