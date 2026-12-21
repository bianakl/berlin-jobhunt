// Relocation guide for tech job seekers moving to California.
// Visas, Social Security number and banking work the same in every US state,
// so those topics are reused from the US market; health, housing and taxes
// are rewritten for California, and a California work-rules topic is added.
// English-only (Relocation.jsx falls back to `en`). Laws and figures change:
// always confirm on the linked official sites.
import usTopics from '../us/relocation.js';

const shared = (id) => usTopics.find((topic) => topic.id === id);

const californiaTopics = [
  shared('visas'),
  shared('ssn'),
  {
    id: 'work-rules',
    icon: 'MapPin',
    en: {
      title: 'Working in California',
      tagline: 'Rules that make California different from other US states',
      sections: [
        {
          heading: 'Non-compete agreements are void',
          bullets: [
            'California does not enforce non-compete clauses for employees, wherever the contract was signed (Business & Professions Code 16600). You can leave a job and join a competitor.',
            'Confidentiality and trade-secret obligations still apply, so don\'t take code, documents or customer lists with you.',
          ],
        },
        {
          heading: 'Salary ranges must be posted',
          bullets: [
            'Employers with 15+ employees must include a pay range in job postings, and must give current employees the range for their own job on request.',
            'Use the posted range as your anchor when negotiating. Equity and bonus are usually on top of it.',
          ],
        },
        {
          heading: 'Employment basics',
          bullets: [
            'Most jobs are "at-will": either side can end employment at any time, usually without notice. Severance is a company policy, not a legal right.',
            'California requires paid sick leave (at least 40 hours / 5 days a year). There is no legal minimum for paid vacation; many tech companies offer 15–25 days or "unlimited" PTO.',
            'The state runs paid family leave and disability insurance (SDI), paid for by a small payroll deduction.',
          ],
        },
      ],
      sources: [
        { label: 'California Attorney General — non-compete agreements', url: 'https://oag.ca.gov/news/press-releases/attorney-general-bonta-reminds-employers-and-workers-noncompete-agreements-are' },
        { label: 'California Civil Rights Department — pay transparency', url: 'https://calcivilrights.ca.gov/paydata/' },
        { label: 'California Labor Commissioner — paid sick leave', url: 'https://www.dir.ca.gov/dlse/Paid_Sick_Leave.htm' },
        { label: 'EDD — Paid Family Leave and SDI', url: 'https://edd.ca.gov/en/disability/' },
      ],
    },
  },
  {
    id: 'health',
    icon: 'HeartPulse',
    en: {
      title: 'Health insurance',
      tagline: 'California requires everyone to have coverage',
      sections: [
        {
          heading: 'Employer coverage is the default',
          bullets: [
            'Most tech employers offer health, dental and vision plans; coverage usually starts on day one or the first of the next month.',
            'Compare plans by premium, deductible and out-of-pocket maximum, not by premium alone. HMO plans (e.g. Kaiser Permanente) are popular in California and often cheaper.',
          ],
        },
        {
          heading: 'California has its own coverage mandate',
          bullets: [
            'California residents must have qualifying health coverage all year or pay a penalty on their state tax return, unless they qualify for an exemption.',
            'Between jobs or self-employed? Buy a plan on Covered California, the state marketplace. Losing job coverage or moving to California opens a special enrollment period.',
          ],
        },
      ],
      sources: [
        { label: 'Covered California', url: 'https://www.coveredca.com/' },
        { label: 'Franchise Tax Board — health care mandate', url: 'https://www.ftb.ca.gov/about-ftb/newsroom/health-care-mandate/index.html' },
      ],
    },
  },
  shared('banking'),
  {
    id: 'housing',
    icon: 'KeyRound',
    en: {
      title: 'Finding a home',
      tagline: 'Renting in the Bay Area, LA and San Diego',
      sections: [
        {
          heading: 'Where to live',
          bullets: [
            'California is huge: San Francisco to Los Angeles is about 600 km. Check where the office actually is (SF, Peninsula, South Bay, East Bay, Westside LA, Irvine, San Diego) before you choose a neighborhood.',
            'Rents in SF, the Peninsula and West LA are among the highest in the US. East Bay, San Jose suburbs and parts of LA and San Diego are cheaper, but check the commute.',
          ],
        },
        {
          heading: 'Deposits and rent increases',
          bullets: [
            'Since July 2024, a security deposit is capped at one month\'s rent (two months for some small landlords).',
            'Many older units are under state rent caps (AB 1482: 5% plus inflation, max 10% a year), and cities like SF, LA, Oakland and Berkeley have stricter local rent control.',
            'Landlords usually ask for proof of income (often 2.5–3x the rent), ID and a credit check. With no US credit history, offer an offer letter, bank statements or a larger first payment.',
          ],
        },
        {
          heading: 'Where to search',
          bullets: [
            'Zillow, Apartments.com, Craigslist, Facebook groups and company relocation partners. Never wire a deposit before seeing the place: rental scams are common.',
          ],
        },
      ],
      sources: [
        { label: 'California Courts — security deposits', url: 'https://selfhelp.courts.ca.gov/guide-security-deposits-california' },
        { label: 'California Attorney General — tenant rights', url: 'https://oag.ca.gov/consumers/general/landlord-tenant-issues' },
        { label: 'California Department of Real Estate — renting', url: 'https://www.dre.ca.gov/consumers/' },
      ],
    },
  },
  {
    id: 'taxes',
    icon: 'Receipt',
    en: {
      title: 'Taxes',
      tagline: 'Federal tax plus one of the highest state income taxes',
      sections: [
        {
          heading: 'California state income tax',
          bullets: [
            'California taxes income on top of federal tax, with rates from 1% up to 12.3% (13.3% on income above $1M). Most mid-career tech salaries fall in the 9.3% bracket.',
            'Equity counts as income: RSUs are taxed when they vest, and stock sales are taxed as ordinary income at the state level (California has no lower capital-gains rate).',
          ],
        },
        {
          heading: 'What gets withheld from each paycheck',
          bullets: [
            'Federal income tax, Social Security (6.2%) and Medicare (1.45%), California income tax, and California SDI (a small percentage with no wage cap).',
            'There is no city income tax in California, but sales tax is high (7.25% statewide, up to about 10% in some cities).',
          ],
        },
        {
          heading: 'Your first year',
          bullets: [
            'If you move in mid-year, you file a California part-year resident return (Form 540NR) as well as your federal return.',
          ],
        },
      ],
      sources: [
        { label: 'Franchise Tax Board — tax rates', url: 'https://www.ftb.ca.gov/file/personal/tax-calculator-tables-rates.asp' },
        { label: 'Franchise Tax Board — part-year residents', url: 'https://www.ftb.ca.gov/file/personal/residency-status/index.html' },
        { label: 'EDD — payroll tax rates and withholding', url: 'https://edd.ca.gov/en/payroll_taxes/rates_and_withholding' },
        { label: 'IRS — individuals', url: 'https://www.irs.gov/individuals' },
      ],
    },
  },
];

export default californiaTopics;
