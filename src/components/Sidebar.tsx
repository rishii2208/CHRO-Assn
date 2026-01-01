'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Target, 
  ClipboardList, 
  Users, 
  Calendar, 
  DollarSign,
  Building2,
  ChevronRight
} from 'lucide-react';

const navItems = [
  { href: '/', label: 'Overview', icon: LayoutDashboard },
  { href: '/companies', label: 'Target Companies', icon: Target },
  { href: '/evaluation', label: 'Evaluation Framework', icon: ClipboardList },
  { href: '/candidates', label: 'Candidate Profiles', icon: Users },
  { href: '/timeline', label: 'Search Timeline', icon: Calendar },
  { href: '/compensation', label: 'Compensation Benchmark', icon: DollarSign },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-[var(--border)] flex flex-col z-50">
      {/* Logo */}
      <div className="p-5 border-b border-[var(--border)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--accent)] to-[var(--accent-2)] flex items-center justify-center">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-[var(--text)]">CHRO Search</h1>
            <p className="text-xs text-[var(--muted)]">Strategy Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                isActive 
                  ? 'bg-[var(--soft)] text-[var(--accent)]' 
                  : 'text-[var(--muted)] hover:bg-[var(--bg)] hover:text-[var(--text)]'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-[var(--accent)]' : ''}`} />
              <span className="font-medium text-sm">{item.label}</span>
              {isActive && <ChevronRight className="w-4 h-4 ml-auto" />}
            </Link>
          );
        })}
      </nav>

      {/* Info Card */}
      <div className="p-4">
        <div className="p-4 rounded-xl bg-gradient-to-br from-[var(--soft)] to-white border border-[var(--border)]">
          <p className="text-xs font-semibold text-[var(--accent)] mb-2">Case Study</p>
          <p className="text-sm font-bold text-[var(--text)]">Group CHRO Search</p>
          <p className="text-xs text-[var(--muted)] mt-1">India's Largest Solar PV Manufacturer</p>
          <div className="mt-3 pt-3 border-t border-[var(--border)]">
            <p className="text-xs text-[var(--muted)]">Revenue: <span className="font-semibold text-[var(--text)]">₹14,500 Cr</span></p>
            <p className="text-xs text-[var(--muted)]">Reports to: <span className="font-semibold text-[var(--text)]">Group CEO</span></p>
          </div>
        </div>
      </div>
    </aside>
  );
}
