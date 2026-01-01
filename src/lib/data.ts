// Target Companies Data
export const companiesData = [
  { rank: 1, company: 'Waaree Energies', tier: 'Tier 1', industry: 'Solar/Renewable', manufacturingHR: 90, hypergrowthExp: 95, promoterLed: 95, multiGeography: 70, sectorFit: 100, overallScore: 90, revenueCr: 14500, rationale: 'Direct competitor in solar PV; Similar scale and growth trajectory' },
  { rank: 2, company: 'Tata Power Solar', tier: 'Tier 1', industry: 'Renewable Energy', manufacturingHR: 85, hypergrowthExp: 80, promoterLed: 70, multiGeography: 85, sectorFit: 95, overallScore: 83, revenueCr: 8000, rationale: 'Leading renewable player; Strong Tata Group HR practices' },
  { rank: 3, company: 'Adani Green Energy', tier: 'Tier 1', industry: 'Renewable Energy', manufacturingHR: 88, hypergrowthExp: 95, promoterLed: 98, multiGeography: 80, sectorFit: 95, overallScore: 91, revenueCr: 25000, rationale: 'Massive scale-up in renewables; Promoter-led dynamics' },
  { rank: 4, company: 'ReNew Power', tier: 'Tier 1', industry: 'Renewable Energy', manufacturingHR: 75, hypergrowthExp: 90, promoterLed: 60, multiGeography: 85, sectorFit: 95, overallScore: 81, revenueCr: 12000, rationale: 'Hypergrowth renewable company; Professional HR systems' },
  { rank: 5, company: 'JSW Energy', tier: 'Tier 2', industry: 'Energy/Steel', manufacturingHR: 92, hypergrowthExp: 75, promoterLed: 90, multiGeography: 75, sectorFit: 80, overallScore: 82, revenueCr: 18000, rationale: 'Large-scale manufacturing HR; Multi-plant coordination' },
  { rank: 6, company: 'Havells/Schneider', tier: 'Tier 2', industry: 'Manufacturing', manufacturingHR: 88, hypergrowthExp: 70, promoterLed: 65, multiGeography: 90, sectorFit: 70, overallScore: 77, revenueCr: 22000, rationale: 'Manufacturing + Distribution complexity; Best-in-class HR' },
  { rank: 7, company: 'Motherson Group', tier: 'Tier 2', industry: 'Auto Components', manufacturingHR: 95, hypergrowthExp: 98, promoterLed: 85, multiGeography: 95, sectorFit: 60, overallScore: 87, revenueCr: 90000, rationale: 'Exceptional hypergrowth; Global HR integration expertise' },
  { rank: 8, company: 'Godrej Industries', tier: 'Tier 3', industry: 'Diversified', manufacturingHR: 80, hypergrowthExp: 65, promoterLed: 90, multiGeography: 80, sectorFit: 55, overallScore: 74, revenueCr: 15000, rationale: 'Renowned for HR excellence; Strong culture-building' },
  { rank: 9, company: 'Mahindra & Mahindra', tier: 'Tier 3', industry: 'Auto/Manufacturing', manufacturingHR: 90, hypergrowthExp: 70, promoterLed: 85, multiGeography: 88, sectorFit: 55, overallScore: 78, revenueCr: 140000, rationale: 'World-class HR systems at scale; Leadership development' },
  { rank: 10, company: 'L&T', tier: 'Tier 3', industry: 'Infrastructure', manufacturingHR: 85, hypergrowthExp: 72, promoterLed: 75, multiGeography: 82, sectorFit: 70, overallScore: 77, revenueCr: 200000, rationale: 'EPC + Manufacturing HR; Large-scale workforce management' },
];

// Evaluation Framework Data
export const evaluationParams = [
  { category: 'Experience & Track Record', parameter: 'Total HR Experience', weight: 10, criteria: '18-25 years total; 8+ years senior leadership' },
  { category: 'Experience & Track Record', parameter: 'Manufacturing HR Expertise', weight: 15, criteria: 'Led HR for 5,000+ manufacturing workforce' },
  { category: 'Experience & Track Record', parameter: 'Scale-up/Hypergrowth', weight: 10, criteria: 'Scaled HR from 2,000 to 10,000+ employees' },
  { category: 'Experience & Track Record', parameter: 'Industry Relevance', weight: 5, criteria: 'Renewable energy or heavy manufacturing exposure' },
  { category: 'Functional Competencies', parameter: 'HR Systems & Technology', weight: 8, criteria: 'Implementation of HRIS at scale' },
  { category: 'Functional Competencies', parameter: 'Talent Acquisition at Scale', weight: 8, criteria: 'Built recruitment for 1,000+ hires/year' },
  { category: 'Functional Competencies', parameter: 'Compensation & Benefits', weight: 5, criteria: 'Designed C&B for manufacturing + corporate' },
  { category: 'Functional Competencies', parameter: 'Industrial Relations', weight: 5, criteria: 'Union management, labor law expertise' },
  { category: 'Functional Competencies', parameter: 'Learning & Development', weight: 4, criteria: 'Technical training academies, leadership programs' },
  { category: 'Leadership & Behavioral', parameter: 'Stakeholder Management', weight: 8, criteria: 'Experience with promoters, boards, advisors' },
  { category: 'Leadership & Behavioral', parameter: 'Change Leadership', weight: 6, criteria: 'Led organizational transformation' },
  { category: 'Leadership & Behavioral', parameter: 'Team Building', weight: 6, criteria: 'Built and scaled HR teams' },
  { category: 'Strategic Orientation', parameter: 'Business Acumen', weight: 5, criteria: 'Understanding of P&L, manufacturing economics' },
  { category: 'Strategic Orientation', parameter: 'Global Exposure', weight: 5, criteria: 'International HR experience' },
];

// Sample Candidates Data
export const candidatesData = [
  {
    id: 'A',
    name: 'Candidate A',
    currentRole: 'CHRO, Motherson Group',
    experienceYears: 22,
    education: 'MBA-XLRI, B.Tech-IIT',
    experienceTrackRecord: 92,
    functionalCompetencies: 88,
    leadershipBehavioral: 85,
    strategicOrientation: 90,
    overallScore: 89,
    recommendation: 'FAST-TRACK',
    achievements: ['Scaled workforce 8K to 28K', 'Implemented global HRIS', 'Reduced attrition 25% to 12%'],
    strengths: 'Hypergrowth, Manufacturing HR, Global exposure',
    developmentAreas: 'Limited direct renewable exposure',
  },
  {
    id: 'B',
    name: 'Candidate B',
    currentRole: 'VP & Head HR, ReNew Power',
    experienceYears: 19,
    education: 'PGDM-IIM Lucknow',
    experienceTrackRecord: 85,
    functionalCompetencies: 82,
    leadershipBehavioral: 88,
    strategicOrientation: 84,
    overallScore: 84,
    recommendation: 'ADVANCE',
    achievements: ['Built HR function 500 to 4K', 'Green Skills Program', '70% internal promotion rate'],
    strengths: 'Renewable energy, Startup scaling, Talent development',
    developmentAreas: 'Smaller scale, Limited intl exposure',
  },
];

// Timeline Data
export const timelineData = [
  { phase: 'Research & Mapping', weekStart: 1, weekEnd: 2, durationWeeks: 2, activities: 'Identify 30-40 candidates' },
  { phase: 'Outreach & Screening', weekStart: 3, weekEnd: 4, durationWeeks: 2, activities: 'Initial conversations & screening' },
  { phase: 'Deep Assessment', weekStart: 5, weekEnd: 6, durationWeeks: 2, activities: 'Detailed interviews & references' },
  { phase: 'Client Presentations', weekStart: 7, weekEnd: 8, durationWeeks: 2, activities: 'Present 3-4 shortlisted candidates' },
  { phase: 'Final Rounds', weekStart: 9, weekEnd: 10, durationWeeks: 2, activities: 'Promoter meetings & negotiation' },
  { phase: 'Closure', weekStart: 11, weekEnd: 12, durationWeeks: 2, activities: 'Offer acceptance & onboarding' },
];

// Compensation Data
export const compensationData = [
  { company: 'Adani Group (Energy)', minCr: 4.5, maxCr: 5.5 },
  { company: 'Tata Power', minCr: 3.5, maxCr: 4.5 },
  { company: 'JSW Energy', minCr: 3.0, maxCr: 4.0 },
  { company: 'ReNew Power', minCr: 2.5, maxCr: 3.5 },
  { company: 'Target Range', minCr: 4.0, maxCr: 6.0 },
];

// Compensation Mix
export const compensationMix = [
  { component: 'Fixed CTC', percentage: 55, color: '#7c65ff' },
  { component: 'Variable Bonus', percentage: 25, color: '#1ea896' },
  { component: 'ESOPs/LTI', percentage: 20, color: '#f05fa3' },
];
