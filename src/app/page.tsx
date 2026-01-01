'use client';

import MetricCard from '@/components/MetricCard';
import SectionCard from '@/components/SectionCard';
import Tag from '@/components/Tag';
import DataTable from '@/components/DataTable';
import { Target, BarChart3, Users, Calendar, Sparkles, Layers, Flag } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const tierData = [
  { name: 'Tier 1', value: 4, color: '#22C55E' },
  { name: 'Tier 2', value: 3, color: '#7c65ff' },
  { name: 'Tier 3', value: 3, color: '#f05fa3' },
];

const categoryWeights = [
  { category: 'Experience & Track Record', weight: 40 },
  { category: 'Functional Competencies', weight: 30 },
  { category: 'Leadership & Behavioral', weight: 20 },
  { category: 'Strategic Orientation', weight: 10 },
];

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#fde3f1] via-[#fff6fb] to-[var(--bg)] border border-[var(--border)] rounded-3xl p-8 shadow-lg">
        <div className="flex justify-between items-start gap-8">
          <div className="flex-1">
            <Tag variant="accent">
              <Sparkles className="w-3.5 h-3.5" />
              CHRO Search Report
            </Tag>
            <h1 className="text-4xl font-extrabold text-[var(--text)] mt-4 tracking-tight">
              CHRO Search Strategy Dashboard
            </h1>
            <p className="text-[var(--muted)] mt-2">
              Interactive view for India's largest solar PV manufacturer
            </p>
            <div className="flex gap-2 mt-5 flex-wrap">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[var(--border)] rounded-full text-sm text-[var(--muted)] shadow-sm">
                <Target className="w-4 h-4 text-[var(--accent-2)]" />
                Hypergrowth focus
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[var(--border)] rounded-full text-sm text-[var(--muted)] shadow-sm">
                <Layers className="w-4 h-4 text-[var(--accent-3)]" />
                Multi-plant footprint
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-[var(--border)] rounded-full text-sm text-[var(--muted)] shadow-sm">
                <Flag className="w-4 h-4 text-[var(--accent)]" />
                Promoter-led navigation
              </span>
            </div>
          </div>
          <div className="max-w-xs bg-gradient-to-br from-[#fff5fb] to-[#eef2ff] border border-[var(--border)] rounded-2xl p-5">
            <p className="font-bold text-[var(--text)]">Snapshot</p>
            <p className="text-sm text-[var(--muted)] mt-2">Timeline: 12 weeks | 6 phases</p>
            <p className="text-sm text-[var(--muted)] mt-1">Focus: Capability build, leadership trust, scalable HR stack</p>
          </div>
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Target Companies"
          value="10"
          delta="3 tiers mapped"
          icon={<Target className="w-5 h-5" />}
        />
        <MetricCard
          title="Evaluation Parameters"
          value="14"
          delta="Across 4 categories"
          icon={<BarChart3 className="w-5 h-5" />}
          accentColor="var(--accent-2)"
        />
        <MetricCard
          title="Sample Candidates"
          value="2"
          delta="Avg score 86.5"
          icon={<Users className="w-5 h-5" />}
          accentColor="var(--accent-3)"
        />
        <MetricCard
          title="Search Timeline"
          value="12 weeks"
          delta="6 execution phases"
          icon={<Calendar className="w-5 h-5" />}
          accentColor="var(--accent)"
        />
      </div>

      {/* Two Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="Role Requirements">
          <DataTable
            headers={['Aspect', 'Requirement']}
            rows={[
              ['Role', 'Group Chief Human Resources Officer'],
              ['Reporting', 'Group CEO'],
              ['Scope', 'HR across subsidiaries & geographies'],
              ['Key Mandate', 'Design & scale HR for hypergrowth'],
              ['Critical Skills', 'Promoter-led org navigation'],
            ]}
          />
        </SectionCard>

        <SectionCard title="Company Profile">
          <DataTable
            headers={['Attribute', 'Details']}
            rows={[
              ['Industry', 'Solar PV Manufacturing'],
              ['Revenue', '₹14,500 Crore'],
              ['Presence', 'India + International'],
              ['Facilities', 'Gujarat (4) + Noida'],
              ['Status', 'Listed Entity'],
            ]}
          />
        </SectionCard>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="Target Companies by Tier">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tierData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, percent }) => `${name ?? ''} ${((percent ?? 0) * 100).toFixed(0)}%`}
                >
                  {tierData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Evaluation Weight Distribution">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryWeights} layout="vertical">
                <XAxis type="number" domain={[0, 50]} />
                <YAxis type="category" dataKey="category" width={180} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="weight" fill="#7c65ff" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
