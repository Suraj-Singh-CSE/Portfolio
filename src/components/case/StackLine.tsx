/**
 * "STACK  TensorFlow · OpenCV · …" line under a flow.
 * Phones: label above value. sm+: label and value on one line.
 */
export function StackLine({ label, value, className = "" }: { label: string; value: string; className?: string }) {
  return (
    <p className={`flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-3 ${className}`}>
      <span className="shrink-0 text-mono-label text-muted">{label}</span>
      <span className="text-mono-m text-text">{value}</span>
    </p>
  );
}
