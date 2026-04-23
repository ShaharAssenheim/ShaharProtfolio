interface Props {
  label: string;
}

export default function TechBadge({ label }: Props) {
  return (
    <span className="px-2.5 py-1 text-xs rounded-md font-mono bg-[var(--bg-subtle)] text-[var(--text-muted)] border border-[var(--border)]">
      {label}
    </span>
  );
}
