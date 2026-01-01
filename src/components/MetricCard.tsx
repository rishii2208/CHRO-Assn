import { ReactNode } from 'react';

interface MetricCardProps {
  title: string;
  value: string;
  delta: string;
  icon: ReactNode;
  accentColor?: string;
}

export default function MetricCard({ title, value, delta, icon, accentColor = 'var(--accent)' }: MetricCardProps) {
  return (
    <div className="relative bg-white border border-[var(--border)] rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
      <div 
        className="absolute right-4 top-4 w-10 h-10 rounded-xl flex items-center justify-center"
        style={{ background: 'var(--soft)', border: '1px solid var(--border)' }}
      >
        <span style={{ color: accentColor }}>{icon}</span>
      </div>
      <p className="text-sm font-medium text-[var(--muted)]">{title}</p>
      <p className="text-3xl font-extrabold text-[var(--text)] mt-2">{value}</p>
      <p className="text-sm font-semibold mt-1" style={{ color: 'var(--accent-3)' }}>{delta}</p>
    </div>
  );
}
