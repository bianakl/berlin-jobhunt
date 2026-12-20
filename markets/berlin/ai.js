// Server-only: AI prompt fragments for the /api functions (salary estimate,
// job analysis, cover letter, CV extraction). Never imported by the client
// bundle. Loaded by api/_markets.js.

// Verified from Glassdoor, Levels.fyi, Handpickedberlin (2025–2026)
const salaryContext = `
Berlin / European PM Salary Market Data (2026, verified):

By seniority (Berlin, gross annual EUR):
- Junior PM (0-3 yrs): €43,000–€58,000 (Glassdoor avg €48,500)
- Mid PM (3-6 yrs): €58,000–€85,000 (Glassdoor avg €65,500; market median €85,000)
- Senior PM (6-10 yrs): €80,000–€102,000 (Glassdoor avg €90,000; Levels.fyi avg €95,000)
- Lead / Principal PM (8-12 yrs): €100,000–€140,000 (Glassdoor avg €114,500)
- Head of Product (10+ yrs): €115,000–€165,000
- VP Product: €140,000–€185,000
- CPO: €160,000–€220,000+

Company type adjustments:
- Early startup (<50 employees): -10% to -15% base, equity upside
- Growth startup (50-200 employees, Series A-B): -5% to 0%
- Scale-up (200-1000 employees, Series C-D): 0% to +5%
- Enterprise (1000+ employees): +5% to +15%
- Top tech (e.g. Amazon Berlin): +40% to +80% total comp

Industry premiums over baseline:
- AI-native companies: +15% to +25%
- Fintech / crypto: +10% to +20%
- B2B SaaS: +5% to +15%
- E-commerce: 0% to +5%
- General tech: baseline

Confirmed data points:
- Levels.fyi Berlin PM median range: €79,808–€112,934
- Glassdoor Berlin Senior PM avg: €90,000
- Handpickedberlin 2025 Berlin PM median: €85,000, avg: €92,807
- Startup avg: €88,272 vs non-startup avg: €94,779
`.trim();

export default {
  salaryContext,
  // How the market is named inside prompts ("... salary data for <label>").
  label: 'Berlin / Europe',
  currencySymbol: '€',
  // "You are an expert in <advisorFraming> compensation."
  advisorFraming: 'European tech product management',
  // analyze-job: how to treat a location mismatch between candidate and role.
  locationRule: 'IGNORE location entirely — assume the candidate is willing to relocate to Berlin or is already there. Never mention location as a gap or concern.',
  // cover-letter: "a career coach <personaLocation>".
  personaLocation: 'in Berlin',
  // extract-profile: few-shot example value for preferredLocations.
  exampleLocation: 'Berlin',
};
