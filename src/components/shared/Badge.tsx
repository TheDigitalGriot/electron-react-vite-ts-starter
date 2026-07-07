interface BadgeProps {
  label: string;
  color?: string;
  size?: 'sm' | 'md';
}

export function Badge({ label, color = 'var(--prism-text)', size = 'md' }: BadgeProps) {
  const dim = color.replace(')', ', 0.2)').replace('var(', '').replace('#', '');
  const bgColor = color.startsWith('var(')
    ? undefined
    : `${color}33`;

  return (
    <span
      style={{
        fontSize: size === 'sm' ? 9 : 10,
        fontWeight: 600,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        padding: size === 'sm' ? '2px 6px' : '3px 8px',
        borderRadius: 4,
        color,
        background: bgColor || 'var(--prism-navy-light)',
        display: 'inline-block',
        lineHeight: 1.3,
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      {label}
    </span>
  );
}
