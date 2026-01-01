'use client';

import { useState } from 'react';
import SectionCard from '@/components/SectionCard';
import Tag from '@/components/Tag';
import DataTable from '@/components/DataTable';
import { candidatesData } from '@/lib/data';
import { GraduationCap, Briefcase, Award, TrendingUp, AlertCircle } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, ResponsiveContainer } from 'recharts';

export default function CandidatesPage() {
  const [selectedCandidate, setSelectedCandidate] = useState(candidatesData[0]);

  const scoreCategories = [
    { subject: 'Experience & Track Record', A: candidatesData[0].experienceTrackRecord, B: candidatesData[1].experienceTrackRecord },
    { subject: 'Functional Competencies', A: candidatesData[0].functionalCompetencies, B: candidatesData[1].functionalCompetencies },
    { subject: 'Leadership & Behavioral', A: candidatesData[0].leadershipBehavioral, B: candidatesData[1].leadershipBehavioral },
    { subject: 'Strategic Orientation', A: candidatesData[0].strategicOrientation, B: candidatesData[1].strategicOrientation },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'var(--accent-3)';
    if (score >= 70) return 'var(--accent-2)';
    if (score >= 55) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-[var(--text)]">Sample Candidate Profiles</h1>
        <p className="text-[var(--muted)] mt-1">Detailed assessment of shortlisted candidates</p>
      </div>

      {/* Candidate Selection */}
      <div className="flex gap-3">
        {candidatesData.map(c => (
          <button
            key={c.id}
            onClick={() => setSelectedCandidate(c)}
            className={`px-6 py-3 rounded-2xl font-medium transition-all border ${
              selectedCandidate.id === c.id
                ? 'bg-[var(--accent)] text-white border-transparent shadow-lg'
                : 'bg-white text-[var(--muted)] border-[var(--border)] hover:border-[var(--accent)]'
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {/* Profile Header */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SectionCard>
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-[var(--text)]">{selectedCandidate.name}</h2>
              <p className="text-[var(--muted)]">{selectedCandidate.currentRole}</p>
            </div>
            
            <div className="flex items-center gap-2 text-sm">
              <GraduationCap className="w-4 h-4 text-[var(--accent-2)]" />
              <span>{selectedCandidate.education}</span>
            </div>
            
            <div className="flex items-center gap-2 text-sm">
              <Briefcase className="w-4 h-4 text-[var(--accent-3)]" />
              <span>{selectedCandidate.experienceYears} years experience</span>
            </div>
          </div>
        </SectionCard>

        <SectionCard>
          <div className="text-center">
            <p className="text-sm text-[var(--muted)] mb-2">Overall Score</p>
            <div 
              className="inline-flex items-center justify-center w-32 h-32 rounded-full border-8"
              style={{ borderColor: getScoreColor(selectedCandidate.overallScore) }}
            >
              <div>
                <span className="text-4xl font-extrabold text-[var(--text)]">{selectedCandidate.overallScore}</span>
                <span className="text-lg text-[var(--muted)]">/100</span>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="text-xs text-[var(--muted)]">Benchmark: 85</span>
              {selectedCandidate.overallScore >= 85 ? (
                <TrendingUp className="w-4 h-4 text-[var(--accent-3)]" />
              ) : (
                <AlertCircle className="w-4 h-4 text-[#f59e0b]" />
              )}
            </div>
          </div>
        </SectionCard>

        <SectionCard>
          <div className="h-full flex flex-col items-center justify-center">
            <p className="text-sm text-[var(--muted)] mb-3">Recommendation</p>
            <div 
              className={`px-8 py-4 rounded-2xl text-center ${
                selectedCandidate.recommendation === 'FAST-TRACK' 
                  ? 'bg-emerald-100 border-2 border-emerald-300' 
                  : 'bg-blue-100 border-2 border-blue-300'
              }`}
            >
              <p className={`text-2xl font-extrabold ${
                selectedCandidate.recommendation === 'FAST-TRACK' ? 'text-emerald-700' : 'text-blue-700'
              }`}>
                {selectedCandidate.recommendation}
              </p>
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Detailed Scores */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SectionCard title="Score Breakdown">
          <div className="space-y-4">
            {[
              { label: 'Experience & Track Record', value: selectedCandidate.experienceTrackRecord },
              { label: 'Functional Competencies', value: selectedCandidate.functionalCompetencies },
              { label: 'Leadership & Behavioral', value: selectedCandidate.leadershipBehavioral },
              { label: 'Strategic Orientation', value: selectedCandidate.strategicOrientation },
            ].map(item => (
              <div key={item.label}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-[var(--muted)]">{item.label}</span>
                  <span className="text-sm font-bold" style={{ color: getScoreColor(item.value) }}>{item.value}</span>
                </div>
                <div className="h-2 bg-[var(--bg)] rounded-full overflow-hidden">
                  <div 
                    className="h-full rounded-full transition-all"
                    style={{ width: `${item.value}%`, backgroundColor: getScoreColor(item.value) }}
                  />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Key Achievements">
          <div className="space-y-3">
            {selectedCandidate.achievements.map((achievement, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-[var(--bg)]">
                <Award className="w-5 h-5 text-[var(--accent)] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-[var(--text)]">{achievement}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <h4 className="text-sm font-semibold text-[var(--text)] mb-2">Strengths</h4>
              <p className="text-sm text-[var(--muted)] p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                {selectedCandidate.strengths}
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-[var(--text)] mb-2">Development Areas</h4>
              <p className="text-sm text-[var(--muted)] p-3 rounded-xl bg-amber-50 border border-amber-200">
                {selectedCandidate.developmentAreas}
              </p>
            </div>
          </div>
        </SectionCard>
      </div>

      {/* Candidate Comparison */}
      <SectionCard title="Candidate Comparison">
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={scoreCategories}>
              <PolarGrid stroke="var(--border)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} />
              <Radar
                name="Candidate A"
                dataKey="A"
                stroke="#7c65ff"
                fill="#7c65ff"
                fillOpacity={0.3}
              />
              <Radar
                name="Candidate B"
                dataKey="B"
                stroke="#22C55E"
                fill="#22C55E"
                fillOpacity={0.3}
              />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>

      {/* Summary Table */}
      <SectionCard title="Summary">
        <DataTable
          headers={['Candidate', 'Current Role', 'Experience', 'Score', 'Recommendation']}
          rows={candidatesData.map(c => [
            <span key={c.id} className="font-medium">{c.name}</span>,
            c.currentRole,
            `${c.experienceYears} years`,
            <span key={`score-${c.id}`} className="font-bold" style={{ color: getScoreColor(c.overallScore) }}>{c.overallScore}</span>,
            <Tag key={`rec-${c.id}`} variant={c.recommendation === 'FAST-TRACK' ? 'success' : 'accent'}>
              {c.recommendation}
            </Tag>,
          ])}
        />
      </SectionCard>
    </div>
  );
}
