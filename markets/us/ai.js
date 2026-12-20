// Server-only: AI prompt fragments for the /api functions (salary estimate,
// job analysis, cover letter, CV extraction). Never imported by the client
// bundle. Loaded by api/_markets.js.

// Compiled, best-effort blend across major US tech hubs (SF Bay Area, NYC,
// Seattle) — actual pay varies a lot by city and company; worth a periodic
// spot-check against current Levels.fyi/Glassdoor US data rather than
// treated as precisely verified the way the Berlin figures are.
const salaryContext = `
US PM Salary Market Data (2026, compiled estimate — blend of major tech hubs):

By seniority (US, blended major-hub annual base + target bonus, USD):
- Junior PM (0-3 yrs): $95,000–$130,000 (blended avg ~$110,000)
- Mid PM (3-6 yrs): $130,000–$170,000 (blended avg ~$150,000)
- Senior PM (6-10 yrs): $160,000–$210,000 (blended avg ~$185,000)
- Lead / Principal PM (8-12 yrs): $190,000–$250,000 (blended avg ~$220,000)
- Head of Product (10+ yrs): $220,000–$300,000
- VP Product: $270,000–$380,000
- CPO: $320,000–$450,000+

Company type adjustments:
- Early startup (<50 employees): -10% to -15% base, equity upside
- Growth startup (50-200 employees, Series A-B): -5% to 0%
- Scale-up (200-1000 employees, Series C-D): 0% to +5%
- Enterprise (1000+ employees): +5% to +15%
- Top tech (e.g. Meta, Google, Amazon): +50% to +100% total comp (heavy equity)

Industry premiums over baseline:
- AI-native companies: +15% to +25%
- Fintech / crypto: +10% to +20%
- B2B SaaS: +5% to +15%
- E-commerce: 0% to +5%
- General tech: baseline

Notes:
- Figures above are blended across SF Bay Area / NYC / Seattle; secondary
  hubs (Austin, Denver, Chicago) and fully-remote roles often run 10-20%
  lower than this blend.
- These are compiled estimates, not sourced from a single verified report —
  treat as directional and sanity-check against current data.
`.trim();

export default {
  salaryContext,
  // How the market is named inside prompts ("... salary data for <label>").
  label: 'the US',
  currencySymbol: '$',
  // "You are an expert in <advisorFraming> compensation."
  advisorFraming: 'US tech product management',
  // analyze-job: how to treat a location mismatch between candidate and role.
  locationRule: "Evaluate location fit normally against the candidate's stated preferred locations — if the role isn't remote and doesn't match, note it as a gap. Don't assume the candidate is willing to relocate unless their profile says so.",
  // cover-letter: "a career coach <personaLocation>".
  personaLocation: 'in the US tech industry',
  // extract-profile: few-shot example value for preferredLocations.
  exampleLocation: 'San Francisco, CA',
};
