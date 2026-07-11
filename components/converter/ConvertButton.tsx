interface ConvertButtonProps {
  onClick: () => void;
  disabled: boolean;
  isConverting: boolean;
}

export default function ConvertButton({ onClick, disabled, isConverting }: ConvertButtonProps) {
  return (
    <button type="button" className="btn btn-primary btn-convert" onClick={onClick} disabled={disabled}>
      {isConverting ? "Converting…" : "Convert file"}
    </button>
  );
}
