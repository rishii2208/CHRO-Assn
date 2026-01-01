import { ReactNode } from 'react';

interface SectionCardProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export default function SectionCard({ title, children, className = '' }: SectionCardProps) {
  return (
    <div className={`bg-white border border-[var(--border)] rounded-2xl p-6 shadow-sm ${className}`}>
      {title && <h3 className="text-lg font-bold text-[var(--text)] mb-4">{title}</h3>}
      {children}
    </div>
  );
}
