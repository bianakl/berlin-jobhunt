// Server-only: AI prompt fragments for the /api functions (salary estimate,
// job analysis, cover letter, CV extraction). Never imported by the client
// bundle. Loaded by api/_markets.js.

// Metro medians are from Levels.fyi (Product Manager, all levels, checked
// 2026-12): SF Bay Area median total comp $320k (25th $235k, 75th $435k),
// Greater Los Angeles $200k (25th $159.5k, 75th $282k). The per-level bands
// below are a compiled estimate built around those medians, not a single
// verified source; re-check against Levels.fyi once or twice a year.
const salaryContext = `
California PM Salary Market Data (2026). Figures are annual total compensation
(base + bonus + yearly equity value), USD.

Metro medians (Levels.fyi, all PM levels, Dec 2026):
- SF Bay Area: median ~$320,000 (25th pct ~$235,000, 75th ~$435,000, 90th ~$576,000)
- Greater Los Angeles: median ~$200,000 (25th pct ~$160,000, 75th ~$282,000)
- San Diego / Orange County / Sacramento: typically 15-30% below the Bay Area

By seniority, SF Bay Area (compiled estimate; base salary in brackets):
- Associate / Junior PM (0-3 yrs): $150,000–$220,000 (base $120k–$155k)
- PM (3-6 yrs): $200,000–$300,000 (base $145k–$185k)
- Senior PM (6-10 yrs): $270,000–$420,000 (base $175k–$225k)
- Group / Principal PM (8-12 yrs): $380,000–$600,000 (base $210k–$260k)
- Director of Product: $450,000–$750,000
- VP Product: $550,000–$1,000,000+ (equity-heavy)
For Los Angeles and San Diego, take roughly 25-35% off these Bay Area figures.

Company type adjustments:
- Early startup (<50 employees): base 10-20% below the bands, equity is the upside
- Growth startup (Series A-C): base near the bands, equity illiquid
- Public mid-cap SaaS / fintech: at the bands
- Big Tech (Google, Meta, Apple, NVIDIA) and top AI labs: top of the bands or above, mostly via RSUs

Industry notes:
- AI-native companies and AI labs pay the highest premiums in 2026 (+15% to +40%)
- Fintech/crypto: +5% to +15%
- Consumer, e-commerce, media and gaming (strong in LA): at or slightly below baseline
- Deep tech, aerospace and defense (LA, San Diego): base near baseline, smaller equity

Notes:
- California law requires salary ranges in job postings (SB 1162), so check the posted range first.
- California has high state income tax (up to 13.3%) and a high cost of living, especially housing in SF, the Peninsula and West LA.
`.trim();

export default {
  salaryContext,
  // How the market is named inside prompts ("... salary data for <label>").
  label: 'California',
  currencySymbol: '$',
  // "You are an expert in <advisorFraming> compensation."
  advisorFraming: 'California tech product management',
  // analyze-job: how to treat a location mismatch between candidate and role.
  locationRule: "Evaluate location fit against the candidate's preferred locations. California is large: a role in Los Angeles is not commutable from San Francisco (about 600 km apart), and Bay Area roles may be in SF, the Peninsula, South Bay or East Bay. If the role isn't remote and doesn't match, note it as a gap. Don't assume the candidate will relocate unless their profile says so.",
  // cover-letter: "a career coach <personaLocation>".
  personaLocation: 'in the California tech industry',
  // extract-profile: few-shot example value for preferredLocations.
  exampleLocation: 'San Francisco, CA',
};
