import { JobPosting } from '../types';

// Single source of truth for schema.org JobPosting markup, shared by the runtime
// SEO component and the post-build static injector (scripts/inject-jobs-ld.ts) so
// the crawler-visible HTML and the hydrated DOM never drift apart.

const ORG_NAME = 'Certus Corporate Search';
const LOGO_URL =
  'https://corp.certusgroup.com/CertusLOGO_green_circle.png';

const US_STATES = new Set([
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME',
  'MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA',
  'RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY','DC',
]);

// Full state / province names, so a location written out in words
// ("Michigan (Remote)", "Remote (GTA-based)") gets the right region and
// country. Before 2026-12-07 those fell through to Ontario, Canada.
const US_STATE_NAMES: Record<string, string> = {
  alabama:'AL',alaska:'AK',arizona:'AZ',arkansas:'AR',california:'CA',colorado:'CO',connecticut:'CT',
  delaware:'DE',florida:'FL',georgia:'GA',hawaii:'HI',idaho:'ID',illinois:'IL',indiana:'IN',iowa:'IA',
  kansas:'KS',kentucky:'KY',louisiana:'LA',maine:'ME',maryland:'MD',massachusetts:'MA',michigan:'MI',
  minnesota:'MN',mississippi:'MS',missouri:'MO',montana:'MT',nebraska:'NE',nevada:'NV',
  'new hampshire':'NH','new jersey':'NJ','new mexico':'NM','new york':'NY','north carolina':'NC',
  'north dakota':'ND',ohio:'OH',oklahoma:'OK',oregon:'OR',pennsylvania:'PA','rhode island':'RI',
  'south carolina':'SC','south dakota':'SD',tennessee:'TN',texas:'TX',utah:'UT',vermont:'VT',
  virginia:'VA',washington:'WA','west virginia':'WV',wisconsin:'WI',wyoming:'WY',
};
const CA_PROVINCE_NAMES: Record<string, string> = {
  ontario:'ON',quebec:'QC','british columbia':'BC',alberta:'AB',manitoba:'MB',saskatchewan:'SK',
  'nova scotia':'NS','new brunswick':'NB','newfoundland':'NL','prince edward island':'PE',
};
const CA_PROVINCES = new Set(Object.values(CA_PROVINCE_NAMES));
const REGION_NAMES: Record<string, string> = Object.fromEntries(
  [...Object.entries(US_STATE_NAMES), ...Object.entries(CA_PROVINCE_NAMES)].map(([n, c]) => [c, n.replace(/\b\w/g, (x) => x.toUpperCase())]),
);
const nameRe = (n: string) => new RegExp(`\\b${n}\\b`, 'i');

// Region code from a location string: "City, ST" first, then a state or
// province written out in full, then GTA/Toronto = ON. '' if none found.
export const guessRegion = (location?: string): string => {
  if (!location) return '';
  const code = (location.split(',')[1] || '').replace(/[^a-zA-Z]/g, '').slice(0, 2).toUpperCase();
  if (US_STATES.has(code) || CA_PROVINCES.has(code)) return code;
  // Longest names first, so "West Virginia" wins over "Virginia".
  const all = [...Object.entries(US_STATE_NAMES), ...Object.entries(CA_PROVINCE_NAMES)].sort((a, b) => b[0].length - a[0].length);
  for (const [n, c] of all) if (nameRe(n).test(location)) return c;
  if (/\b(gta|toronto)\b/i.test(location)) return 'ON';
  return '';
};

// Best-guess country from a location string. Handles parenthetical / remote
// annotations like "Buffalo, NY (Remote)", "Remote (US)" and "Michigan (Remote)".
// Defaults to CA (HQ market).
export const guessCountry = (location?: string): string => {
  if (!location) return 'CA';
  if (/\b(?:us|usa)\s*\)|\bunited states\b/i.test(location)) return 'US';
  return US_STATES.has(guessRegion(location)) ? 'US' : 'CA';
};

// Pull numbers out of a salary string. "$180,000 - $220,000" → [180000, 220000].
const parseSalary = (raw?: string): number[] => {
  if (!raw) return [];
  const matches = raw.match(/(\d+[\d,.]*)\s*(k|m)?/gi) || [];
  return matches
    .map((m) => {
      const num = parseFloat(m.replace(/[^\d.]/g, ''));
      if (isNaN(num)) return NaN;
      if (/k$/i.test(m)) return num * 1000;
      if (/m$/i.test(m)) return num * 1_000_000;
      return num;
    })
    .filter((n) => !isNaN(n) && n > 0)
    .slice(0, 2);
};

// Map our free-form "Full-time · Hybrid · Permanent" type to a valid Google enum.
const mapEmploymentType = (type?: string): string => {
  const t = (type || '').toLowerCase();
  if (t.includes('part')) return 'PART_TIME';
  if (t.includes('contract')) return 'CONTRACTOR';
  if (t.includes('intern')) return 'INTERN';
  if (t.includes('temp')) return 'TEMPORARY';
  return 'FULL_TIME';
};

export function buildJobPostingSchema(job: JobPosting, baseUrl: string): Record<string, unknown> {
  const datePosted = job.createdAt || new Date().toISOString();
  // Deterministic 60-day window anchored to the posting date (not "now").
  // validThrough must be the later of (posted + 60d) and (build + 60d). Posting
  // dates are staggered back over several weeks so the board does not look like
  // it was published in one batch, and a plain posted+60 would have expired the
  // oldest of them within days -- Google drops an expired posting from Jobs
  // while the page itself still indexes fine, which is invisible unless you go
  // looking. These pages are prerendered, so "build" is the deploy.
  const SIXTY_DAYS = 60 * 24 * 60 * 60 * 1000;
  const validThrough = new Date(
    Math.max(new Date(datePosted).getTime() + SIXTY_DAYS, Date.now() + SIXTY_DAYS),
  ).toISOString();
  const country = guessCountry(job.location);
  const salaryNums = parseSalary(job.salary);
  const isRemote = /\bremote\b/i.test(job.location || '');
  const region = guessRegion(job.location);
  // "Michigan (Remote)" -> "Michigan"; "Remote (GTA-based)" -> "Remote".
  const firstPart = (job.location?.split(',')[0] || '').replace(/\(.*?\)/g, '').trim();
  const gtaBased = /\bgta\b/i.test(job.location || '');
  // A real, mappable place -- not "Remote ..." and not just a state/province
  // name (a remote territory role has no office to map). A GTA-based remote
  // role maps to the GTA so Google doesn't show it as open to all of Canada.
  // A location does NOT need a comma to be a real place: "Greater Toronto
  // Area" and "Ontario" are mappable; a JobPosting with neither jobLocation nor
  // jobLocationType is invalid and Google Jobs drops it.
  const isRegionOnly = !!firstPart && !!(US_STATE_NAMES[firstPart.toLowerCase()] || CA_PROVINCE_NAMES[firstPart.toLowerCase()]);
  const locality = gtaBased && /^remote/i.test(firstPart) ? 'Greater Toronto Area' : firstPart;
  const hasPhysicalLocation = !!locality && !/^remote/i.test(locality) && !(isRemote && isRegionOnly);
  const addressRegion = region || (country === 'CA' ? 'ON' : '');
  // Remote roles tied to one state/province say so; otherwise the country.
  const applicantCountry = isRemote && region && !gtaBased && REGION_NAMES[region] && (isRegionOnly || /^remote/i.test(firstPart))
    ? { '@type': 'State', name: REGION_NAMES[region] }
    : gtaBased
      ? { '@type': 'State', name: 'Ontario' }
      : { '@type': 'Country', name: country === 'CA' ? 'Canada' : 'United States' };

  const baseSalary = salaryNums.length
    ? {
        '@type': 'MonetaryAmount',
        currency: country === 'CA' ? 'CAD' : 'USD',
        value: {
          '@type': 'QuantitativeValue',
          unitText: 'YEAR',
          ...(salaryNums.length === 2
            ? { minValue: salaryNums[0], maxValue: salaryNums[1] }
            : { value: salaryNums[0] }),
        },
      }
    : undefined;

  const descriptionHtml = job.description
    ? job.description
    : `
        <p>${job.summary || ''}</p>
        ${job.responsibilities?.length ? `<h3>Responsibilities</h3><ul>${job.responsibilities.map((r) => `<li>${r}</li>`).join('')}</ul>` : ''}
        ${job.requirements?.length ? `<h3>Requirements</h3><ul>${job.requirements.map((r) => `<li>${r}</li>`).join('')}</ul>` : ''}
      `.trim();

  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description: descriptionHtml,
    identifier: { '@type': 'PropertyValue', name: ORG_NAME, value: String(job.ref || job.id) },
    datePosted,
    validThrough,
    employmentType: mapEmploymentType(job.type),
    hiringOrganization: { '@type': 'Organization', name: ORG_NAME, sameAs: baseUrl, logo: LOGO_URL },
    ...(hasPhysicalLocation
      ? {
          jobLocation: {
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              addressLocality: locality,
              addressRegion,
              addressCountry: country,
            },
          },
        }
      : {}),
    ...(isRemote
      ? { jobLocationType: 'TELECOMMUTE', applicantLocationRequirements: applicantCountry }
      : {}),
    directApply: true,
    url: `${baseUrl}/jobs/${job.id}`,
    ...(baseSalary ? { baseSalary } : {}),
  };
}
