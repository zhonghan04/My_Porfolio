interface TagBadgeProps {
  tag: string;
}

export default function TagBadge({ tag }: TagBadgeProps) {
  return (
    <span
      className="inline-block px-3 py-1 rounded-full text-xs font-medium"
      style={{
        background: "rgba(167, 139, 250, 0.12)",
        color: "var(--color-primary)",
        border: "1px solid rgba(167, 139, 250, 0.25)",
      }}
    >
      {tag}
    </span>
  );
}
