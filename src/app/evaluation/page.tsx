'use client';

import { useState } from 'react';
import SectionCard from '@/components/SectionCard';
import DataTable from '@/components/DataTable';
import Tag from '@/components/Tag';
import { evaluationParams } from '@/lib/data';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Treemap } from 'recharts';

const categoryColors: Record<string, string> = {
  'Experience & Track Record': '#22C55E',
  'Functional Competencies': '#7c65ff',
  'Leadership & Behavioral': '#f05fa3',
  'Strategic Orientation': '#1ea896',
};

export default function EvaluationPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...new Set(evaluationParams.map(p => p.category))];
  const filteredParams = selectedCategory === 'All' 
    ? evaluationParams 
    : evaluationParams.filter(p => p.category === selectedCategory);

  const categoryWeights = Object.entries(
    evaluationParams.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + p.weight;
      return acc;
    }, {} as Record<string, number>)
  ).map(([name, value]) => ({ name, value, color: categoryColors[name] }));

  const treemapData = evaluationParams.map(p => ({
    name: p.parameter,
    size: p.weight,
    category: p.category,
  }));

  const scoringGuide = [
    { range: '85-100', decision: 'Fast-track to CEO', status: 'Green' },
    { range: '70-84', decision: 'Advance to Assessment', status: 'Blue' },
    { range: '55-69', decision: 'Hold - Validate', status: 'Yellow' },
    { range: 'Below 55', decision: 'Decline', status: 'Red' },
  ];

  const interviewRounds = [
    { round: 'Round 1', assessor: 'Search Consultant', focus: 'Experience validation' },
    { round: 'Round 2', assessor: 'CHRO Panel', focus: 'Functional depth' },
    { round: 'Round 3', assessor: 'Group CEO', focus: 'Strategic alignment' },
    { round: 'Round 4', assessor: 'Promoters', focus: 'Vision & Trust' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-[var(--text)]">Evaluation Framework</h1>
        <p className="text-[var(--muted)] mt-1">Comprehensive assessment criteria for CHRO candidates</p>
      </div>

      {/* Weight Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="Weight Distribution by Category">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryWeights}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, percent }) => `${(name ?? '').split(' ')[0]} ${((percent ?? 0) * 100).toFixed(0)}%`}
                >
                  {categoryWeights.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Category Breakdown">
          <div className="space-y-4">
            {categoryWeights.map(cat => (
              <div key={cat.name} className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg)]">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="font-medium text-[var(--text)]">{cat.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-xl font-bold text-[var(--text)]">{cat.value}%</span>
                  <p className="text-xs text-[var(--muted)]">{((cat.value / 100) * 100).toFixed(1)}% of total</p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Detailed Parameters */}
      <SectionCard title="Detailed Evaluation Parameters">
        <div className="mb-4 flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                selectedCategory === cat
                  ? 'bg-[var(--accent-2)] text-white border-transparent'
                  : 'bg-white text-[var(--muted)] border-[var(--border)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <DataTable
          headers={['Category', 'Parameter', 'Weight', 'Criteria']}
          rows={filteredParams.map(p => [
            <div key={p.parameter} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: categoryColors[p.category] }} />
              <span className="text-xs">{p.category}</span>
            </div>,
            <span key={`name-${p.parameter}`} className="font-medium">{p.parameter}</span>,
            <span key={`weight-${p.parameter}`} className="font-bold text-[var(--accent-2)]">{p.weight}%</span>,
            <span key={`crit-${p.parameter}`} className="text-xs text-[var(--muted)]">{p.criteria}</span>,
          ])}
        />
      </SectionCard>

      {/* Scoring Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="Decision Thresholds">
          <DataTable
            headers={['Score Range', 'Decision', 'Status']}
            rows={scoringGuide.map(s => [
              <span key={s.range} className="font-medium">{s.range}</span>,
              s.decision,
              <Tag 
                key={`status-${s.range}`} 
                variant={s.status === 'Green' ? 'success' : s.status === 'Blue' ? 'accent' : 'warning'}
              >
                {s.status}
              </Tag>,
            ])}
          />
        </SectionCard>

        <SectionCard title="Interview Rounds">
          <DataTable
            headers={['Round', 'Assessor', 'Focus']}
            rows={interviewRounds.map(r => [
              <span key={r.round} className="font-medium">{r.round}</span>,
              r.assessor,
              <span key={`focus-${r.round}`} className="text-[var(--muted)]">{r.focus}</span>,
            ])}
          />
        </SectionCard>
      </div>
    </div>
  );
}
