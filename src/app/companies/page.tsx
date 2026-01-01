'use client';

import { useState } from 'react';
import SectionCard from '@/components/SectionCard';
import Tag from '@/components/Tag';
import DataTable from '@/components/DataTable';
import { companiesData } from '@/lib/data';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';

const tierColors: Record<string, string> = {
  'Tier 1': '#22C55E',
  'Tier 2': '#7c65ff',
  'Tier 3': '#f05fa3',
};

export default function CompaniesPage() {
  const [selectedTiers, setSelectedTiers] = useState<string[]>(['Tier 1', 'Tier 2', 'Tier 3']);
  const [selectedCompany, setSelectedCompany] = useState(companiesData[0]);
  const [compareCompanies, setCompareCompanies] = useState<string[]>(['Waaree Energies', 'Adani Green Energy', 'Motherson Group']);

  const filteredCompanies = companiesData.filter(c => selectedTiers.includes(c.tier));
  const sortedByScore = [...filteredCompanies].sort((a, b) => a.overallScore - b.overallScore);

  const radarData = [
    { subject: 'Manufacturing HR', value: selectedCompany.manufacturingHR, fullMark: 100 },
    { subject: 'Hypergrowth Exp', value: selectedCompany.hypergrowthExp, fullMark: 100 },
    { subject: 'Promoter-Led', value: selectedCompany.promoterLed, fullMark: 100 },
    { subject: 'Multi-Geography', value: selectedCompany.multiGeography, fullMark: 100 },
    { subject: 'Sector Fit', value: selectedCompany.sectorFit, fullMark: 100 },
  ];

  const comparisonData = companiesData
    .filter(c => compareCompanies.includes(c.company))
    .map(c => ({
      company: c.company,
      'Manufacturing HR': c.manufacturingHR,
      'Hypergrowth Exp': c.hypergrowthExp,
      'Promoter-Led': c.promoterLed,
      'Multi-Geography': c.multiGeography,
      'Sector Fit': c.sectorFit,
    }));

  const toggleTier = (tier: string) => {
    setSelectedTiers(prev => 
      prev.includes(tier) ? prev.filter(t => t !== tier) : [...prev, tier]
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-[var(--text)]">Target Companies Analysis</h1>
        <p className="text-[var(--muted)] mt-1">Mapped companies for CHRO talent sourcing</p>
      </div>

      {/* Tier Filters */}
      <div className="flex gap-2">
        {['Tier 1', 'Tier 2', 'Tier 3'].map(tier => (
          <button
            key={tier}
            onClick={() => toggleTier(tier)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
              selectedTiers.includes(tier)
                ? 'text-white border-transparent'
                : 'bg-white text-[var(--muted)] border-[var(--border)]'
            }`}
            style={{ backgroundColor: selectedTiers.includes(tier) ? tierColors[tier] : undefined }}
          >
            {tier}
          </button>
        ))}
      </div>

      {/* Overall Scores Chart */}
      <SectionCard title="Overall Company Scores">
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={sortedByScore} layout="vertical">
              <XAxis type="number" domain={[0, 100]} />
              <YAxis type="category" dataKey="company" width={140} tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar 
                dataKey="overallScore" 
                radius={[0, 8, 8, 0]}
                fill="#7c65ff"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>

      {/* Company Details */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SectionCard title="Company Competency Analysis">
          <div className="mb-4">
            <label className="text-sm text-[var(--muted)]">Select Company</label>
            <select
              value={selectedCompany.company}
              onChange={(e) => setSelectedCompany(companiesData.find(c => c.company === e.target.value) || companiesData[0])}
              className="mt-1 block w-full px-4 py-2 border border-[var(--border)] rounded-xl bg-white text-[var(--text)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            >
              {filteredCompanies.map(c => (
                <option key={c.company} value={c.company}>{c.company}</option>
              ))}
            </select>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Tag variant={selectedCompany.tier === 'Tier 1' ? 'success' : selectedCompany.tier === 'Tier 2' ? 'accent' : 'warning'}>
                {selectedCompany.tier}
              </Tag>
              <span className="text-sm text-[var(--muted)]">{selectedCompany.industry}</span>
            </div>
            <p className="text-sm"><span className="text-[var(--muted)]">Revenue:</span> <span className="font-semibold">₹{selectedCompany.revenueCr.toLocaleString()} Cr</span></p>
            <p className="text-sm"><span className="text-[var(--muted)]">Overall Score:</span> <span className="font-bold text-2xl text-[var(--accent-2)]">{selectedCompany.overallScore}/100</span></p>
            <p className="text-sm text-[var(--muted)]">{selectedCompany.rationale}</p>
          </div>
        </SectionCard>

        <div className="lg:col-span-2">
          <SectionCard>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData}>
                  <PolarGrid stroke="var(--border)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar
                    name={selectedCompany.company}
                    dataKey="value"
                    stroke="#7c65ff"
                    fill="#7c65ff"
                    fillOpacity={0.4}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </SectionCard>
        </div>
      </div>

      {/* Multi-Company Comparison */}
      <SectionCard title="Multi-Company Comparison">
        <div className="mb-4 flex flex-wrap gap-2">
          {companiesData.map(c => (
            <button
              key={c.company}
              onClick={() => {
                setCompareCompanies(prev => 
                  prev.includes(c.company) 
                    ? prev.filter(x => x !== c.company)
                    : [...prev, c.company]
                );
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all border ${
                compareCompanies.includes(c.company)
                  ? 'bg-[var(--accent-2)] text-white border-transparent'
                  : 'bg-white text-[var(--muted)] border-[var(--border)]'
              }`}
            >
              {c.company}
            </button>
          ))}
        </div>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={[
              { subject: 'Manufacturing HR' },
              { subject: 'Hypergrowth Exp' },
              { subject: 'Promoter-Led' },
              { subject: 'Multi-Geography' },
              { subject: 'Sector Fit' },
            ]}>
              <PolarGrid stroke="var(--border)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} />
              {companiesData.filter(c => compareCompanies.includes(c.company)).map((c, i) => (
                <Radar
                  key={c.company}
                  name={c.company}
                  dataKey={(d: { subject: string }) => {
                    const comp = companiesData.find(x => x.company === c.company);
                    if (!comp) return 0;
                    const map: Record<string, number> = {
                      'Manufacturing HR': comp.manufacturingHR,
                      'Hypergrowth Exp': comp.hypergrowthExp,
                      'Promoter-Led': comp.promoterLed,
                      'Multi-Geography': comp.multiGeography,
                      'Sector Fit': comp.sectorFit,
                    };
                    return map[d.subject] || 0;
                  }}
                  stroke={['#7c65ff', '#22C55E', '#f05fa3', '#1ea896', '#f59e0b'][i % 5]}
                  fill={['#7c65ff', '#22C55E', '#f05fa3', '#1ea896', '#f59e0b'][i % 5]}
                  fillOpacity={0.2}
                />
              ))}
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </SectionCard>

      {/* Full Data Table */}
      <SectionCard title="Complete Company Data">
        <DataTable
          headers={['Rank', 'Company', 'Tier', 'Industry', 'Score', 'Revenue', 'Rationale']}
          rows={filteredCompanies.map(c => [
            c.rank,
            <span key={c.company} className="font-medium">{c.company}</span>,
            <Tag key={`tier-${c.company}`} variant={c.tier === 'Tier 1' ? 'success' : c.tier === 'Tier 2' ? 'accent' : 'warning'}>{c.tier}</Tag>,
            c.industry,
            <span key={`score-${c.company}`} className="font-bold">{c.overallScore}</span>,
            `₹${c.revenueCr.toLocaleString()} Cr`,
            <span key={`rat-${c.company}`} className="text-xs text-[var(--muted)]">{c.rationale}</span>,
          ])}
        />
      </SectionCard>
    </div>
  );
}
