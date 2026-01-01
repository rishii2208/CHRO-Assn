'use client';

import { useState } from 'react';
import SectionCard from '@/components/SectionCard';
import DataTable from '@/components/DataTable';
import { timelineData } from '@/lib/data';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ChevronDown, ChevronUp, CheckCircle } from 'lucide-react';

const phaseColors = ['#22C55E', '#7c65ff', '#f05fa3', '#1ea896', '#f59e0b', '#8b5cf6'];

export default function TimelinePage() {
  const [expandedPhase, setExpandedPhase] = useState<string | null>(null);

  const ganttData = timelineData.map((phase, i) => ({
    name: phase.phase,
    start: phase.weekStart - 1,
    duration: phase.durationWeeks,
    color: phaseColors[i],
  }));

  const successFactors = [
    { factor: 'Candidate Motivation', approach: 'Highlight growth story, clean energy mission' },
    { factor: 'Compensation', approach: 'Benchmark against listed companies; Include ESOPs' },
    { factor: 'Role Clarity', approach: 'Clear Group-level scope, decision authority' },
    { factor: 'Cultural Fit', approach: 'Emphasize promoter-led dynamics, speed' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-[var(--text)]">Search Execution Timeline</h1>
        <p className="text-[var(--muted)] mt-1">12-week structured approach to CHRO hiring</p>
      </div>

      {/* Timeline Visual */}
      <SectionCard title="Project Timeline (12 Weeks)">
        <div className="mb-6">
          <div className="flex gap-1">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="flex-1 text-center">
                <span className="text-xs text-[var(--muted)]">W{i + 1}</span>
              </div>
            ))}
          </div>
          <div className="mt-2 space-y-2">
            {timelineData.map((phase, i) => (
              <div key={phase.phase} className="flex items-center gap-3">
                <span className="w-40 text-sm font-medium text-[var(--text)] truncate">{phase.phase}</span>
                <div className="flex-1 h-10 flex gap-1">
                  {Array.from({ length: 12 }, (_, weekIdx) => {
                    const isInPhase = weekIdx >= phase.weekStart - 1 && weekIdx < phase.weekEnd;
                    return (
                      <div
                        key={weekIdx}
                        className={`flex-1 rounded-lg transition-all ${isInPhase ? '' : 'bg-[var(--bg)]'}`}
                        style={{ backgroundColor: isInPhase ? phaseColors[i] : undefined }}
                      />
                    );
                  })}
                </div>
                <span className="w-24 text-xs text-[var(--muted)]">Week {phase.weekStart}-{phase.weekEnd}</span>
              </div>
            ))}
          </div>
        </div>
      </SectionCard>

      {/* Phase Details */}
      <SectionCard title="Phase Details">
        <div className="space-y-3">
          {timelineData.map((phase, i) => (
            <div
              key={phase.phase}
              className="border border-[var(--border)] rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setExpandedPhase(expandedPhase === phase.phase ? null : phase.phase)}
                className="w-full flex items-center justify-between p-4 hover:bg-[var(--bg)] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: phaseColors[i] }}
                  />
                  <span className="font-semibold text-[var(--text)]">{phase.phase}</span>
                  <span className="text-sm text-[var(--muted)]">Week {phase.weekStart}-{phase.weekEnd}</span>
                </div>
                {expandedPhase === phase.phase ? (
                  <ChevronUp className="w-5 h-5 text-[var(--muted)]" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-[var(--muted)]" />
                )}
              </button>
              {expandedPhase === phase.phase && (
                <div className="px-4 pb-4 border-t border-[var(--border)]">
                  <div className="pt-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-[var(--muted)]">Duration:</span>
                      <span className="text-sm font-medium">{phase.durationWeeks} weeks</span>
                    </div>
                    <div>
                      <span className="text-sm text-[var(--muted)]">Key Activities:</span>
                      <p className="text-sm font-medium mt-1">{phase.activities}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Success Factors */}
      <SectionCard title="Key Success Factors">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {successFactors.map((sf, i) => (
            <div key={sf.factor} className="flex items-start gap-3 p-4 rounded-xl bg-[var(--bg)]">
              <CheckCircle className="w-5 h-5 text-[var(--accent-3)] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-semibold text-[var(--text)]">{sf.factor}</p>
                <p className="text-sm text-[var(--muted)] mt-1">{sf.approach}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Timeline Table */}
      <SectionCard title="Timeline Summary">
        <DataTable
          headers={['Phase', 'Weeks', 'Duration', 'Activities']}
          rows={timelineData.map((phase, i) => [
            <div key={phase.phase} className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: phaseColors[i] }} />
              <span className="font-medium">{phase.phase}</span>
            </div>,
            `Week ${phase.weekStart}-${phase.weekEnd}`,
            `${phase.durationWeeks} weeks`,
            <span key={`act-${phase.phase}`} className="text-[var(--muted)]">{phase.activities}</span>,
          ])}
        />
      </SectionCard>
    </div>
  );
}
