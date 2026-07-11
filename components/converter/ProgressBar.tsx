interface ProgressBarProps {
  progress: number;
  statusText: string;
}

export default function ProgressBar({ progress, statusText }: ProgressBarProps) {
  return (
    <div className="progress-wrap" role="status" aria-live="polite">
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${Math.min(100, Math.max(0, progress))}%` }} />
      </div>
      <p className="progress-text">
        {statusText} · {progress}%
      </p>
    </div>
  );
}
