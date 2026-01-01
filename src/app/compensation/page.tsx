'use client';

import SectionCard from '@/components/SectionCard';
import DataTable from '@/components/DataTable';
import { compensationData, compensationMix } from '@/lib/data';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';
import { Info } from 'lucide-react';

export default function CompensationPage() {
  const rangeData = compensationData.map(c => ({
    company: c.company,
    min: c.minCr,
    range: c.maxCr - c.minCr,
  }));

  const compStructure = [
    { component: 'Fixed CTC', range: '2.5 - 3.5 Cr', notes: 'Base salary' },
    { component: 'Variable/Bonus', range: '30-50% of Fixed', notes: 'Performance-linked' },
    { component: 'ESOPs/LTI', range: '0.05-0.1% Equity', notes: '4-year vesting' },
    { component: 'Total Package', range: '4.0 - 6.0 Cr', notes: 'All-inclusive' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-[var(--text)]">Compensation Benchmarking</h1>
        <p className="text-[var(--muted)] mt-1">Market analysis for CHRO compensation packages</p>
      </div>

      {/* Compensation Range Chart */}
      <SectionCard title="CHRO Compensation Comparison (Crore)">
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rangeData} layout="vertical">
              <XAxis type="number" domain={[0, 7]} tickFormatter={(v) => `${v} Cr`} />
              <YAxis type="category" dataKey="company" width={140} tick={{ fontSize: 12 }} />
              <Tooltip 
                formatter={(value, name) => {
                  const numericValue = typeof value === 'number' ? value : Number(value ?? 0);
                  return [
                    name === 'min' ? `Min: ${numericValue} Cr` : `Range: +${numericValue} Cr`,
                    ''
                  ];
                }}
              />
              <Bar dataKey="min" stackId="a" fill="transparent" />
              <Bar dataKey="range" stackId="a" radius={[0, 8, 8, 0]}>
                {rangeData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.company === 'Target Range' ? '#22C55E' : '#7c65ff'}
                    opacity={entry.company === 'Target Range' ? 1 : 0.7}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-[#7c65ff]" />
            <span className="text-[var(--muted)]">Market Range</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-[#22C55E]" />
            <span className="text-[var(--muted)]">Target Range</span>
          </div>
        </div>
      </SectionCard>

      {/* Compensation Structure */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="Recommended Compensation Structure">
          <DataTable
            headers={['Component', 'Range', 'Notes']}
            rows={compStructure.map(c => [
              <span key={c.component} className="font-medium">{c.component}</span>,
              <span key={`range-${c.component}`} className="font-semibold text-[var(--accent-2)]">{c.range}</span>,
              <span key={`notes-${c.component}`} className="text-[var(--muted)]">{c.notes}</span>,
            ])}
          />
        </SectionCard>

        <SectionCard title="Typical Compensation Mix">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={compensationMix}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="percentage"
                  label={({ name, percent }) => `${name ?? ''} ${((percent ?? 0) * 100).toFixed(0)}%`}
                >
                  {compensationMix.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </div>

      {/* Market Insights */}
      <SectionCard title="Market Insights">
        <div className="p-6 rounded-2xl bg-gradient-to-br from-[#fff5fb] to-[#eef2ff] border border-[var(--border)]">
          <div className="flex items-start gap-3">
            <Info className="w-6 h-6 text-[var(--accent-2)] flex-shrink-0 mt-0.5" />
            <div className="space-y-3">
              <h4 className="font-bold text-[var(--text)]">Key Observations</h4>
              <ul className="space-y-2 text-sm text-[var(--muted)]">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-2)] mt-1.5 flex-shrink-0" />
                  CHRO compensation in renewable/manufacturing sector ranges from 2.5 Cr to 5.5 Cr
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-2)] mt-1.5 flex-shrink-0" />
                  Listed entities typically offer ESOPs as part of long-term incentives
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-2)] mt-1.5 flex-shrink-0" />
                  Variable pay component is higher (30-50%) in growth-stage companies
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-2)] mt-1.5 flex-shrink-0" />
                  International exposure commands a 15-20% premium
                </li>
              </ul>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Data Table */}
      <SectionCard title="Benchmark Data">
        <DataTable
          headers={['Company', 'Min (Cr)', 'Max (Cr)', 'Range']}
          rows={compensationData.map(c => [
            <span key={c.company} className={`font-medium ${c.company === 'Target Range' ? 'text-[#22C55E]' : ''}`}>
              {c.company}
            </span>,
            `₹${c.minCr}`,
            `₹${c.maxCr}`,
            `₹${(c.maxCr - c.minCr).toFixed(1)} Cr`,
          ])}
        />
      </SectionCard>
    </div>
  );
}
