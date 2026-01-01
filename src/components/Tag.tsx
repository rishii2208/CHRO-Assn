interface TagProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'accent';
}

const variants = {
  default: 'bg-[#f3edf7] text-[var(--muted)] border-[var(--border)]',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  accent: 'bg-[var(--soft)] text-[var(--accent)] border-[var(--accent)]/20',
};

export default function Tag({ children, variant = 'default' }: TagProps) {
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${variants[variant]}`}>
      {children}
    </span>
  );
}
