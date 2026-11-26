import { JobPosting, LinkedInPost } from '../types';

// Active job postings
const MOCK_JOBS: JobPosting[] = [
  {
    id: 'financial-controller-burlington',
    ref: 'CG-2026-091',
    discipline: 'corporate',
    title: 'Financial Controller',
    location: 'Burlington, ON',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$132,000 - $180,000 CAD + annual bonus',
    summary:
      'Financial Controller for an established organization in Burlington. Own the month-end close, financial reporting, budgeting, and internal controls, and lead a small accounting team.',
    description: `An established, growing organization in Burlington is hiring a Financial Controller to lead its accounting function. You would report to the CFO or VP of Finance and own the month-end close, financial reporting, and the controls behind them.

**Schedule & location**

Permanent, full-time. Hybrid, based in Burlington, ON.

**What you'll be doing**

- Own full-cycle accounting and a timely, accurate month-end and year-end close
- Prepare monthly financial statements and management reporting
- Lead the annual budget, forecasts, and cash-flow management
- Maintain internal controls and accounting policies, and improve processes
- Manage the external audit and work with auditors and tax advisors
- Lead and develop a small accounting team

**What we're looking for**

- CPA designation with 5+ years of progressive accounting experience
- Strong working knowledge of ASPE/IFRS and internal controls
- Experience owning the month-end close
- Advanced Excel and experience with an ERP system
- Prior experience leading or mentoring staff
- Clear communicator who works well across departments

**Compensation & benefits**

- $132,000 - $180,000 CAD
- Annual bonus
- Health, dental, and vision benefits
- RRSP matching
- Hybrid schedule`,
    responsibilities: [
      'Own full-cycle accounting and the month-end and year-end close',
      'Prepare monthly financial statements and management reporting',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the external audit and auditor/tax-advisor relationships',
      'Lead and develop a small accounting team',
    ],
    requirements: [
      'CPA designation with 5+ years of progressive accounting experience',
      'Strong knowledge of ASPE/IFRS and internal controls',
      'Experience owning the month-end close',
      'Advanced Excel and ERP experience',
      'Experience leading or mentoring staff',
    ],
    createdAt: new Date('2026-11-26T22:00:00.000Z').toISOString(),
  },
  {
    id: 'talent-acquisition-manager-toronto',
    ref: 'CG-2026-081',
    discipline: 'corporate',
    title: 'Talent Acquisition Manager',
    location: 'Toronto, ON',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$114,000 - $138,000 CAD + 10% annual bonus',
    summary:
      'Talent Acquisition Manager for a growing mid-sized organization in Toronto. Own full-cycle recruitment with a focus on high-volume corporate and operational hiring, partner with hiring managers, and lead a team of three recruiters.',
    description: `A growing mid-sized organization in Toronto is hiring a Talent Acquisition Manager to lead recruitment across the business. You would report to the Director of Human Resources, work closely with hiring managers, and manage a team of three recruiters.

This is a hands-on leadership role for a recruiter who still likes to fill roles and wants to shape how a company hires.

**Schedule & location**

Permanent, full-time. Hybrid, based in Toronto.

**What you'll be doing**

- Own full-cycle recruitment with a focus on high-volume corporate and operational hiring
- Partner with hiring managers on intake, job design and interview process
- Build sourcing strategies and talent pipelines for hard-to-fill roles
- Lead, coach and develop a team of three recruiters
- Track and report on time to fill, quality of hire and offer acceptance
- Partner with leadership on workforce planning for a year of steady growth
- Improve candidate experience and the employer brand on careers pages and job boards
- Manage agency and job board relationships

**What we're looking for**

- 6+ years of full-cycle recruitment, with at least 2 years leading recruiters
- Strong sourcing skills across professional and operational roles
- Experience with an ATS and recruiting metrics
- Confident partnering with senior leaders and hiring managers
- Broader HR generalist experience is an asset
- CHRP or CHRL an asset

**Compensation**

- $114,000 - $138,000 CAD
- Annual bonus of up to 10%
- Health, dental and vision benefits
- RRSP matching
- Paid vacation and personal days
- Professional development budget (CHRP/CHRL or similar supported)`,
    responsibilities: [
      'Own full-cycle recruitment with a focus on high-volume corporate and operational hiring',
      'Partner with hiring managers on intake, job design and interview process',
      'Build sourcing strategies and talent pipelines for hard-to-fill roles',
      'Lead, coach and develop a team of three recruiters',
      'Track and report on time to fill, quality of hire and offer acceptance',
      'Partner with leadership on workforce planning for a year of steady growth',
    ],
    requirements: [
      '6+ years of full-cycle recruitment, with at least 2 years leading recruiters',
      'Strong sourcing skills across professional and operational roles',
      'Experience with an ATS and recruiting metrics',
      'Confident partnering with senior leaders and hiring managers',
      'Broader HR generalist experience is an asset',
      'CHRP or CHRL an asset',
    ],
    createdAt: new Date('2026-11-25T17:00:00.000Z').toISOString(),
  },
  {
    id: 'recruitment-manager-vancouver',
    ref: 'CG-2026-082',
    discipline: 'corporate',
    title: 'Recruitment Manager',
    location: 'Vancouver, BC',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$112,000 - $136,000 CAD + 10% annual bonus',
    summary:
      'Recruitment Manager for an established Vancouver employer with several BC locations. Own full-cycle recruitment with a focus on hiring across head office and regional sites, partner with hiring managers, and lead two recruiters and a recruitment coordinator.',
    description: `An established Vancouver employer with several BC locations is hiring a Recruitment Manager to lead recruitment across the business. You would report to the VP of People, work closely with hiring managers, and manage two recruiters and a recruitment coordinator.

This is a hands-on leadership role for a recruiter who still likes to fill roles and wants to shape how a company hires.

**Schedule & location**

Permanent, full-time. Hybrid, based in Vancouver.

**What you'll be doing**

- Own full-cycle recruitment with a focus on hiring across head office and regional sites
- Partner with hiring managers on intake, job design and interview process
- Build sourcing strategies and talent pipelines for hard-to-fill roles
- Lead, coach and develop two recruiters and a recruitment coordinator
- Track and report on time to fill, quality of hire and offer acceptance
- Run recruitment across several BC locations from the Vancouver office
- Improve candidate experience and the employer brand on careers pages and job boards
- Manage agency and job board relationships

**What we're looking for**

- 6+ years of full-cycle recruitment, with at least 2 years leading recruiters
- Strong sourcing skills across professional and operational roles
- Experience with an ATS and recruiting metrics
- Confident partnering with senior leaders and hiring managers
- Broader HR generalist experience is an asset
- CHRP or CHRL an asset

**Compensation**

- $112,000 - $136,000 CAD
- Annual bonus of up to 10%
- Health, dental and vision benefits
- RRSP matching
- Paid vacation and personal days
- Professional development budget (CHRP/CHRL or similar supported)`,
    responsibilities: [
      'Own full-cycle recruitment with a focus on hiring across head office and regional sites',
      'Partner with hiring managers on intake, job design and interview process',
      'Build sourcing strategies and talent pipelines for hard-to-fill roles',
      'Lead, coach and develop two recruiters and a recruitment coordinator',
      'Track and report on time to fill, quality of hire and offer acceptance',
      'Run recruitment across several BC locations from the Vancouver office',
    ],
    requirements: [
      '6+ years of full-cycle recruitment, with at least 2 years leading recruiters',
      'Strong sourcing skills across professional and operational roles',
      'Experience with an ATS and recruiting metrics',
      'Confident partnering with senior leaders and hiring managers',
      'Broader HR generalist experience is an asset',
      'CHRP or CHRL an asset',
    ],
    createdAt: new Date('2026-11-25T17:05:00.000Z').toISOString(),
  },
  {
    id: 'hr-and-recruitment-manager-calgary',
    ref: 'CG-2026-083',
    discipline: 'corporate',
    title: 'Human Resources and Recruitment Manager',
    location: 'Calgary, AB',
    type: 'Full-time · Onsite · Permanent',
    salary: '$120,000 - $144,000 CAD + 12% annual bonus',
    summary:
      'Human Resources and Recruitment Manager for a growing Calgary company. Own full-cycle recruitment with a focus on building the people function while it scales, partner with hiring managers, and lead a small HR and recruiting team.',
    description: `A growing Calgary company is hiring a Human Resources and Recruitment Manager to lead recruitment across the business. You would report to the Chief Operating Officer, work closely with hiring managers, and manage a small HR and recruiting team.

This is a hands-on leadership role for a recruiter who still likes to fill roles and wants to shape how a company hires.

**Schedule & location**

Permanent, full-time. Onsite, based in Calgary.

**What you'll be doing**

- Own full-cycle recruitment with a focus on building the people function while it scales
- Partner with hiring managers on intake, job design and interview process
- Build sourcing strategies and talent pipelines for hard-to-fill roles
- Lead, coach and develop a small HR and recruiting team
- Track and report on time to fill, quality of hire and offer acceptance
- Own core HR programs (onboarding, policy, employee relations) alongside recruitment
- Improve candidate experience and the employer brand on careers pages and job boards
- Manage agency and job board relationships

**What we're looking for**

- 7+ years of full-cycle recruitment, with at least 2 years leading recruiters
- Strong sourcing skills across professional and operational roles
- Experience with an ATS and recruiting metrics
- Confident partnering with senior leaders and hiring managers
- Broader HR generalist experience is an asset
- CHRP or CHRL an asset

**Compensation**

- $120,000 - $144,000 CAD
- Annual bonus of up to 12%
- Health, dental and vision benefits
- RRSP matching
- Paid vacation and personal days
- Professional development budget (CHRP/CHRL or similar supported)`,
    responsibilities: [
      'Own full-cycle recruitment with a focus on building the people function while it scales',
      'Partner with hiring managers on intake, job design and interview process',
      'Build sourcing strategies and talent pipelines for hard-to-fill roles',
      'Lead, coach and develop a small HR and recruiting team',
      'Track and report on time to fill, quality of hire and offer acceptance',
      'Own core HR programs (onboarding, policy, employee relations) alongside recruitment',
    ],
    requirements: [
      '7+ years of full-cycle recruitment, with at least 2 years leading recruiters',
      'Strong sourcing skills across professional and operational roles',
      'Experience with an ATS and recruiting metrics',
      'Confident partnering with senior leaders and hiring managers',
      'Broader HR generalist experience is an asset',
      'CHRP or CHRL an asset',
    ],
    createdAt: new Date('2026-11-25T17:10:00.000Z').toISOString(),
  },
  {
    id: 'senior-talent-acquisition-partner-edmonton',
    ref: 'CG-2026-084',
    discipline: 'corporate',
    title: 'Senior Talent Acquisition Partner',
    location: 'Edmonton, AB',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$102,000 - $120,000 CAD + 8% annual bonus',
    summary:
      'Senior Talent Acquisition Partner for a well-established Edmonton organization. Own full-cycle recruitment with a focus on senior, specialized and leadership hiring, partner with hiring managers, and mentor a recruiting team of four.',
    description: `A well-established Edmonton organization is hiring a Senior Talent Acquisition Partner to lead recruitment across the business. You would report to the Talent Acquisition Manager, work closely with hiring managers, and mentor a recruiting team of four.

This is a hands-on leadership role for a recruiter who still likes to fill roles and wants to shape how a company hires.

**Schedule & location**

Permanent, full-time. Hybrid, based in Edmonton.

**What you'll be doing**

- Own full-cycle recruitment with a focus on senior, specialized and leadership hiring
- Partner with hiring managers on intake, job design and interview process
- Build sourcing strategies and talent pipelines for hard-to-fill roles
- Mentor and coach a recruiting team of four
- Track and report on time to fill, quality of hire and offer acceptance
- Lead hiring for senior and hard-to-fill roles and mentor junior recruiters
- Improve candidate experience and the employer brand on careers pages and job boards
- Manage agency and job board relationships

**What we're looking for**

- 5+ years of full-cycle recruitment, with team leadership or mentoring
- Strong sourcing skills across professional and operational roles
- Experience with an ATS and recruiting metrics
- Confident partnering with senior leaders and hiring managers
- Broader HR generalist experience is an asset
- CHRP or CHRL an asset

**Compensation**

- $102,000 - $120,000 CAD
- Annual bonus of up to 8%
- Health, dental and vision benefits
- RRSP matching
- Paid vacation and personal days
- Professional development budget (CHRP/CHRL or similar supported)`,
    responsibilities: [
      'Own full-cycle recruitment with a focus on senior, specialized and leadership hiring',
      'Partner with hiring managers on intake, job design and interview process',
      'Build sourcing strategies and talent pipelines for hard-to-fill roles',
      'Mentor and coach a recruiting team of four',
      'Track and report on time to fill, quality of hire and offer acceptance',
      'Lead hiring for senior and hard-to-fill roles and mentor junior recruiters',
    ],
    requirements: [
      '5+ years of full-cycle recruitment, with team leadership or mentoring',
      'Strong sourcing skills across professional and operational roles',
      'Experience with an ATS and recruiting metrics',
      'Confident partnering with senior leaders and hiring managers',
      'Broader HR generalist experience is an asset',
      'CHRP or CHRL an asset',
    ],
    createdAt: new Date('2026-11-25T17:15:00.000Z').toISOString(),
  },
  {
    id: 'head-of-talent-acquisition-mississauga',
    ref: 'CG-2026-085',
    discipline: 'corporate',
    title: 'Head of Talent Acquisition',
    location: 'Mississauga, ON',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$150,000 - $180,000 CAD + 15% annual bonus',
    summary:
      'Head of Talent Acquisition for a multi-site organization headquartered in Mississauga. Own full-cycle recruitment with a focus on scaling recruitment across multiple sites, partner with hiring managers, and lead a talent acquisition team of six.',
    description: `A multi-site organization headquartered in Mississauga is hiring a Head of Talent Acquisition to lead recruitment across the business. You would report to the VP of Human Resources, work closely with hiring managers, and manage a talent acquisition team of six.

This is a hands-on leadership role for a recruiter who still likes to fill roles and wants to shape how a company hires.

**Schedule & location**

Permanent, full-time. Hybrid, based in Mississauga.

**What you'll be doing**

- Own full-cycle recruitment with a focus on scaling recruitment across multiple sites
- Partner with hiring managers on intake, job design and interview process
- Build sourcing strategies and talent pipelines for hard-to-fill roles
- Lead, coach and develop a talent acquisition team of six
- Track and report on time to fill, quality of hire and offer acceptance
- Set the talent acquisition strategy, budget and agency relationships for the business
- Improve candidate experience and the employer brand on careers pages and job boards
- Manage agency and job board relationships

**What we're looking for**

- 8+ years of full-cycle recruitment, with at least 2 years leading recruiters
- Strong sourcing skills across professional and operational roles
- Experience with an ATS and recruiting metrics
- Confident partnering with senior leaders and hiring managers
- Broader HR generalist experience is an asset
- CHRP or CHRL an asset

**Compensation**

- $150,000 - $180,000 CAD
- Annual bonus of up to 15%
- Health, dental and vision benefits
- RRSP matching
- Paid vacation and personal days
- Professional development budget (CHRP/CHRL or similar supported)`,
    responsibilities: [
      'Own full-cycle recruitment with a focus on scaling recruitment across multiple sites',
      'Partner with hiring managers on intake, job design and interview process',
      'Build sourcing strategies and talent pipelines for hard-to-fill roles',
      'Lead, coach and develop a talent acquisition team of six',
      'Track and report on time to fill, quality of hire and offer acceptance',
      'Set the talent acquisition strategy, budget and agency relationships for the business',
    ],
    requirements: [
      '8+ years of full-cycle recruitment, with at least 2 years leading recruiters',
      'Strong sourcing skills across professional and operational roles',
      'Experience with an ATS and recruiting metrics',
      'Confident partnering with senior leaders and hiring managers',
      'Broader HR generalist experience is an asset',
      'CHRP or CHRL an asset',
    ],
    createdAt: new Date('2026-11-25T17:20:00.000Z').toISOString(),
  },
  {
    id: 'talent-acquisition-lead-ottawa',
    ref: 'CG-2026-086',
    discipline: 'corporate',
    title: 'Talent Acquisition Lead',
    location: 'Ottawa, ON',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$108,000 - $130,000 CAD + 10% annual bonus',
    summary:
      'Talent Acquisition Lead for a growing Ottawa organization. Own full-cycle recruitment with a focus on professional and technical hiring, partner with hiring managers, and lead two recruiters.',
    description: `A growing Ottawa organization is hiring a Talent Acquisition Lead to lead recruitment across the business. You would report to the Director of People and Culture, work closely with hiring managers, and manage two recruiters.

This is a hands-on leadership role for a recruiter who still likes to fill roles and wants to shape how a company hires.

**Schedule & location**

Permanent, full-time. Hybrid, based in Ottawa.

**What you'll be doing**

- Own full-cycle recruitment with a focus on professional and technical hiring
- Partner with hiring managers on intake, job design and interview process
- Build sourcing strategies and talent pipelines for hard-to-fill roles
- Lead, coach and develop two recruiters
- Track and report on time to fill, quality of hire and offer acceptance
- Stand up structured interviewing and hiring manager training
- Improve candidate experience and the employer brand on careers pages and job boards
- Manage agency and job board relationships

**What we're looking for**

- 5+ years of full-cycle recruitment, with at least 2 years leading recruiters
- Strong sourcing skills across professional and operational roles
- Experience with an ATS and recruiting metrics
- Confident partnering with senior leaders and hiring managers
- Broader HR generalist experience is an asset
- CHRP or CHRL an asset

**Compensation**

- $108,000 - $130,000 CAD
- Annual bonus of up to 10%
- Health, dental and vision benefits
- RRSP matching
- Paid vacation and personal days
- Professional development budget (CHRP/CHRL or similar supported)`,
    responsibilities: [
      'Own full-cycle recruitment with a focus on professional and technical hiring',
      'Partner with hiring managers on intake, job design and interview process',
      'Build sourcing strategies and talent pipelines for hard-to-fill roles',
      'Lead, coach and develop two recruiters',
      'Track and report on time to fill, quality of hire and offer acceptance',
      'Stand up structured interviewing and hiring manager training',
    ],
    requirements: [
      '5+ years of full-cycle recruitment, with at least 2 years leading recruiters',
      'Strong sourcing skills across professional and operational roles',
      'Experience with an ATS and recruiting metrics',
      'Confident partnering with senior leaders and hiring managers',
      'Broader HR generalist experience is an asset',
      'CHRP or CHRL an asset',
    ],
    createdAt: new Date('2026-11-25T17:25:00.000Z').toISOString(),
  },
  {
    id: 'people-and-talent-manager-montreal',
    ref: 'CG-2026-087',
    discipline: 'corporate',
    title: 'People and Talent Manager',
    location: 'Montreal, QC',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$106,000 - $126,000 CAD + 10% annual bonus',
    summary:
      'People and Talent Manager for an established Montreal company. Own full-cycle recruitment with a focus on bilingual hiring across the business, partner with hiring managers, and lead a recruiter and an HR coordinator.',
    description: `An established Montreal company is hiring a People and Talent Manager to lead recruitment across the business. You would report to the Director of Human Resources, work closely with hiring managers, and manage a recruiter and an HR coordinator.

This is a hands-on leadership role for a recruiter who still likes to fill roles and wants to shape how a company hires.

**Schedule & location**

Permanent, full-time. Hybrid, based in Montreal.

**What you'll be doing**

- Own full-cycle recruitment with a focus on bilingual hiring across the business
- Partner with hiring managers on intake, job design and interview process
- Build sourcing strategies and talent pipelines for hard-to-fill roles
- Lead, coach and develop a recruiter and an HR coordinator
- Track and report on time to fill, quality of hire and offer acceptance
- Recruit in English and French and keep hiring practices aligned with Quebec requirements
- Improve candidate experience and the employer brand on careers pages and job boards
- Manage agency and job board relationships

**What we're looking for**

- 6+ years of full-cycle recruitment, with at least 2 years leading recruiters
- Strong sourcing skills across professional and operational roles
- Experience with an ATS and recruiting metrics
- Confident partnering with senior leaders and hiring managers
- Fluent in French and English
- CHRP, CHRL or CRHA an asset

**Compensation**

- $106,000 - $126,000 CAD
- Annual bonus of up to 10%
- Health, dental and vision benefits
- RRSP matching
- Paid vacation and personal days
- Professional development budget (CRHA or similar supported)`,
    responsibilities: [
      'Own full-cycle recruitment with a focus on bilingual hiring across the business',
      'Partner with hiring managers on intake, job design and interview process',
      'Build sourcing strategies and talent pipelines for hard-to-fill roles',
      'Lead, coach and develop a recruiter and an HR coordinator',
      'Track and report on time to fill, quality of hire and offer acceptance',
      'Recruit in English and French and keep hiring practices aligned with Quebec requirements',
    ],
    requirements: [
      '6+ years of full-cycle recruitment, with at least 2 years leading recruiters',
      'Strong sourcing skills across professional and operational roles',
      'Experience with an ATS and recruiting metrics',
      'Confident partnering with senior leaders and hiring managers',
      'Fluent in French and English',
      'CHRP, CHRL or CRHA an asset',
    ],
    createdAt: new Date('2026-11-25T17:30:00.000Z').toISOString(),
  },
  {
    id: 'recruiting-manager-chicago',
    ref: 'CG-2026-088',
    discipline: 'corporate',
    title: 'Recruiting Manager',
    location: 'Chicago, IL',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$108,000 - $138,000 + 10% annual bonus',
    summary:
      'Recruiting Manager for a growing Chicago company. Own full-cycle recruitment with a focus on corporate and operational hiring, partner with hiring managers, and lead a team of three recruiters.',
    description: `A growing Chicago company is hiring a Recruiting Manager to lead recruitment across the business. You would report to the Head of People, work closely with hiring managers, and manage a team of three recruiters.

This is a hands-on leadership role for a recruiter who still likes to fill roles and wants to shape how a company hires.

**Schedule & location**

Permanent, full-time. Hybrid, based in Chicago.

**What you'll be doing**

- Own full-cycle recruitment with a focus on corporate and operational hiring
- Partner with hiring managers on intake, job design and interview process
- Build sourcing strategies and talent pipelines for hard-to-fill roles
- Lead, coach and develop a team of three recruiters
- Track and report on time to fill, quality of hire and offer acceptance
- Build a recruiting operation that keeps pace with growth across several departments
- Improve candidate experience and the employer brand on careers pages and job boards
- Manage agency and job board relationships

**What we're looking for**

- 6+ years of full-cycle recruitment, with at least 2 years leading recruiters
- Strong sourcing skills across professional and operational roles
- Experience with an ATS and recruiting metrics
- Confident partnering with senior leaders and hiring managers
- Broader HR generalist experience is an asset
- SHRM-CP, SHRM-SCP or similar an asset

**Compensation**

- $108,000 - $138,000
- Annual bonus of up to 10%
- Health, dental and vision benefits
- 401(k) with matching
- Paid vacation and personal days
- Professional development budget (SHRM or similar supported)`,
    responsibilities: [
      'Own full-cycle recruitment with a focus on corporate and operational hiring',
      'Partner with hiring managers on intake, job design and interview process',
      'Build sourcing strategies and talent pipelines for hard-to-fill roles',
      'Lead, coach and develop a team of three recruiters',
      'Track and report on time to fill, quality of hire and offer acceptance',
      'Build a recruiting operation that keeps pace with growth across several departments',
    ],
    requirements: [
      '6+ years of full-cycle recruitment, with at least 2 years leading recruiters',
      'Strong sourcing skills across professional and operational roles',
      'Experience with an ATS and recruiting metrics',
      'Confident partnering with senior leaders and hiring managers',
      'Broader HR generalist experience is an asset',
      'SHRM-CP, SHRM-SCP or similar an asset',
    ],
    createdAt: new Date('2026-11-25T17:35:00.000Z').toISOString(),
  },
  {
    id: 'talent-acquisition-manager-dallas',
    ref: 'CG-2026-089',
    discipline: 'corporate',
    title: 'Talent Acquisition Manager',
    location: 'Dallas, TX',
    type: 'Full-time · Onsite · Permanent',
    salary: '$110,000 - $135,000 + 10% annual bonus',
    summary:
      'Talent Acquisition Manager for an established Dallas-Fort Worth employer. Own full-cycle recruitment with a focus on volume and professional hiring, partner with hiring managers, and lead four recruiters and a sourcer.',
    description: `An established Dallas-Fort Worth employer is hiring a Talent Acquisition Manager to lead recruitment across the business. You would report to the Director of Human Resources, work closely with hiring managers, and manage four recruiters and a sourcer.

This is a hands-on leadership role for a recruiter who still likes to fill roles and wants to shape how a company hires.

**Schedule & location**

Permanent, full-time. Onsite, based in Dallas.

**What you'll be doing**

- Own full-cycle recruitment with a focus on volume and professional hiring
- Partner with hiring managers on intake, job design and interview process
- Build sourcing strategies and talent pipelines for hard-to-fill roles
- Lead, coach and develop four recruiters and a sourcer
- Track and report on time to fill, quality of hire and offer acceptance
- Lead high-volume and professional hiring for the DFW headquarters and field locations
- Improve candidate experience and the employer brand on careers pages and job boards
- Manage agency and job board relationships

**What we're looking for**

- 6+ years of full-cycle recruitment, with at least 2 years leading recruiters
- Strong sourcing skills across professional and operational roles
- Experience with an ATS and recruiting metrics
- Confident partnering with senior leaders and hiring managers
- Broader HR generalist experience is an asset
- SHRM-CP, SHRM-SCP or similar an asset

**Compensation**

- $110,000 - $135,000
- Annual bonus of up to 10%
- Health, dental and vision benefits
- 401(k) with matching
- Paid vacation and personal days
- Professional development budget (SHRM or similar supported)`,
    responsibilities: [
      'Own full-cycle recruitment with a focus on volume and professional hiring',
      'Partner with hiring managers on intake, job design and interview process',
      'Build sourcing strategies and talent pipelines for hard-to-fill roles',
      'Lead, coach and develop four recruiters and a sourcer',
      'Track and report on time to fill, quality of hire and offer acceptance',
      'Lead high-volume and professional hiring for the DFW headquarters and field locations',
    ],
    requirements: [
      '6+ years of full-cycle recruitment, with at least 2 years leading recruiters',
      'Strong sourcing skills across professional and operational roles',
      'Experience with an ATS and recruiting metrics',
      'Confident partnering with senior leaders and hiring managers',
      'Broader HR generalist experience is an asset',
      'SHRM-CP, SHRM-SCP or similar an asset',
    ],
    createdAt: new Date('2026-11-25T17:40:00.000Z').toISOString(),
  },
  {
    id: 'senior-recruitment-manager-denver',
    ref: 'CG-2026-090',
    discipline: 'corporate',
    title: 'Senior Recruitment Manager',
    location: 'Denver, CO',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$126,000 - $150,000 + 12% annual bonus',
    summary:
      'Senior Recruitment Manager for a fast-growing Denver organization. Own full-cycle recruitment with a focus on scaling hiring across a growing region, partner with hiring managers, and lead a team of five recruiters.',
    description: `A fast-growing Denver organization is hiring a Senior Recruitment Manager to lead recruitment across the business. You would report to the VP of People, work closely with hiring managers, and manage a team of five recruiters.

This is a hands-on leadership role for a recruiter who still likes to fill roles and wants to shape how a company hires.

**Schedule & location**

Permanent, full-time. Hybrid, based in Denver.

**What you'll be doing**

- Own full-cycle recruitment with a focus on scaling hiring across a growing region
- Partner with hiring managers on intake, job design and interview process
- Build sourcing strategies and talent pipelines for hard-to-fill roles
- Lead, coach and develop a team of five recruiters
- Track and report on time to fill, quality of hire and offer acceptance
- Own recruiting metrics, budget and vendor relationships across the region
- Improve candidate experience and the employer brand on careers pages and job boards
- Manage agency and job board relationships

**What we're looking for**

- 8+ years of full-cycle recruitment, with at least 2 years leading recruiters
- Strong sourcing skills across professional and operational roles
- Experience with an ATS and recruiting metrics
- Confident partnering with senior leaders and hiring managers
- Broader HR generalist experience is an asset
- SHRM-CP, SHRM-SCP or similar an asset

**Compensation**

- $126,000 - $150,000
- Annual bonus of up to 12%
- Health, dental and vision benefits
- 401(k) with matching
- Paid vacation and personal days
- Professional development budget (SHRM or similar supported)`,
    responsibilities: [
      'Own full-cycle recruitment with a focus on scaling hiring across a growing region',
      'Partner with hiring managers on intake, job design and interview process',
      'Build sourcing strategies and talent pipelines for hard-to-fill roles',
      'Lead, coach and develop a team of five recruiters',
      'Track and report on time to fill, quality of hire and offer acceptance',
      'Own recruiting metrics, budget and vendor relationships across the region',
    ],
    requirements: [
      '8+ years of full-cycle recruitment, with at least 2 years leading recruiters',
      'Strong sourcing skills across professional and operational roles',
      'Experience with an ATS and recruiting metrics',
      'Confident partnering with senior leaders and hiring managers',
      'Broader HR generalist experience is an asset',
      'SHRM-CP, SHRM-SCP or similar an asset',
    ],
    createdAt: new Date('2026-11-25T17:45:00.000Z').toISOString(),
  },
  {
    id: 'director-national-accounts-dallas',
    ref: 'CG-2026-080',
    discipline: 'corporate',
    title: 'Director of National Accounts',
    location: 'Dallas, TX',
    type: 'Full-time · Onsite · Permanent',
    salary: 'Base + commission, OTE to $150K+',
    summary:
      'Relationship-driven national sales role with an established, growing B2B company. Win new organizational clients across the US, grow an existing book of accounts, and own each relationship from first call through launch and long-term growth.',
    description: `An established, growing B2B company is hiring a Director of National Accounts to expand its client base across the United States. You would win new organizational clients, grow a portfolio of existing accounts, and be the person each client relies on from the first conversation onward.

This is a hunter-and-farmer role for someone who builds relationships with decision makers, likes owning their own book, and is motivated by new business.

**Schedule & location**

Permanent, full-time. Onsite in the Dallas-Fort Worth area, with travel to client meetings and industry events as needed.

**What you'll be doing**

- Develop new client relationships with organizations across the US
- Build relationships with owners, directors and other key decision makers
- Prospect through phone, email, social media, referrals and your own network
- Run introductory calls, presentations and meetings with prospective clients
- Manage the full sales cycle, from first outreach through launch and ongoing account management
- Maintain and grow a portfolio of existing accounts
- Find opportunities to expand each account across the company's full range of products and services
- Build tailored programs around each client's needs, budget and structure
- Work with internal teams (customer service, operations, design and purchasing) to make every launch a success
- Keep prospect, pipeline and account activity up to date in the CRM
- Follow up consistently and manage many opportunities at different stages at once
- Track market trends to spot new sales opportunities
- Attend industry events, conferences and client meetings when needed
- Meet or exceed new business and account growth targets

**What we're looking for**

- Proven B2B sales experience with both new business development and account management
- A track record of building long-term relationships with organization-level buyers
- Comfortable owning a territory and a book of business with little hand-holding
- Organized, self-motivated and coachable
- Experience with a CRM and a disciplined follow-up process
- Willing to travel for client meetings and events
- Experience selling to clubs, associations or other member-based organizations is an asset

**Compensation**

- Competitive base salary plus commission, on-target earnings to $150K+
- 401(k)
- Health, dental and vision insurance, HSA and life insurance
- Paid time off and an employee discount`,
    responsibilities: [
      'Win new organizational clients across the US',
      'Build relationships with owners, directors and key decision makers',
      'Manage the full sales cycle from first outreach through launch',
      'Maintain and grow a portfolio of existing accounts',
      'Build tailored programs around each client\'s needs and budget',
      'Coordinate with internal teams on successful client launches',
    ],
    requirements: [
      'Proven B2B sales experience in new business and account management',
      'Track record building long-term relationships with organization-level buyers',
      'Self-motivated, organized and coachable',
      'Disciplined CRM and follow-up habits',
      'Willing to travel for client meetings and events',
      'Selling to clubs, associations or member-based organizations is an asset',
    ],
    createdAt: new Date('2026-11-04T14:00:00.000Z').toISOString(),
  },
  {
    id: 'financial-controller-toronto',
    ref: 'CG-2026-065',
    discipline: 'corporate',
    title: 'Financial Controller',
    location: 'Toronto, ON',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$120,000 - $135,000 CAD',
    summary:
      'Financial Controller for an established organization in Toronto. Own the month-end close, financial reporting, budgeting, and internal controls, and lead a small accounting team.',
    description: `A growing, established organization in Toronto is hiring a Financial Controller to lead its accounting function. You would report to the CFO or VP of Finance and own the month-end close, financial reporting, and the controls behind them.

**Schedule & location**

Permanent, full-time. Hybrid, based in Toronto, ON.

**What you'll be doing**

- Own full-cycle accounting and a timely, accurate month-end and year-end close
- Prepare monthly financial statements and management reporting
- Lead the annual budget, forecasts, and cash-flow management
- Maintain internal controls and accounting policies, and improve processes
- Manage the external audit and work with auditors and tax advisors
- Lead and develop a small accounting team

**What we're looking for**

- CPA designation with 5+ years of progressive accounting experience
- Strong working knowledge of ASPE/IFRS and internal controls
- Experience owning the month-end close
- Advanced Excel and experience with an ERP system
- Prior experience leading or mentoring staff
- Clear communicator who works well across departments

**Compensation & benefits**

- $120,000 - $135,000 CAD
- Performance bonus
- Health, dental, and vision benefits
- RRSP matching
- Hybrid schedule`,
    responsibilities: [
      'Own full-cycle accounting and the month-end and year-end close',
      'Prepare monthly financial statements and management reporting',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the external audit and auditor/tax-advisor relationships',
      'Lead and develop a small accounting team',
    ],
    requirements: [
      'CPA designation with 5+ years of progressive accounting experience',
      'Strong knowledge of ASPE/IFRS and internal controls',
      'Experience owning the month-end close',
      'Advanced Excel and ERP experience',
      'Experience leading or mentoring staff',
    ],
    createdAt: new Date('2026-10-29T18:39:33.000Z').toISOString(),
  },
  {
    id: 'financial-controller-ottawa',
    ref: 'CG-2026-066',
    discipline: 'corporate',
    title: 'Financial Controller',
    location: 'Ottawa, ON',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$110,000 - $125,000 CAD',
    summary:
      'Financial Controller for an established organization in Ottawa. Own the month-end close, financial reporting, budgeting, and internal controls, and lead a small accounting team.',
    description: `A growing, established organization in Ottawa is hiring a Financial Controller to lead its accounting function. You would report to the CFO or VP of Finance and own the month-end close, financial reporting, and the controls behind them.

**Schedule & location**

Permanent, full-time. Hybrid, based in Ottawa, ON.

**What you'll be doing**

- Own full-cycle accounting and a timely, accurate month-end and year-end close
- Prepare monthly financial statements and management reporting
- Lead the annual budget, forecasts, and cash-flow management
- Maintain internal controls and accounting policies, and improve processes
- Manage the external audit and work with auditors and tax advisors
- Lead and develop a small accounting team

**What we're looking for**

- CPA designation with 5+ years of progressive accounting experience
- Strong working knowledge of ASPE/IFRS and internal controls
- Experience owning the month-end close
- Advanced Excel and experience with an ERP system
- Prior experience leading or mentoring staff
- Clear communicator who works well across departments

**Compensation & benefits**

- $110,000 - $125,000 CAD
- Performance bonus
- Health, dental, and vision benefits
- RRSP matching
- Hybrid schedule`,
    responsibilities: [
      'Own full-cycle accounting and the month-end and year-end close',
      'Prepare monthly financial statements and management reporting',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the external audit and auditor/tax-advisor relationships',
      'Lead and develop a small accounting team',
    ],
    requirements: [
      'CPA designation with 5+ years of progressive accounting experience',
      'Strong knowledge of ASPE/IFRS and internal controls',
      'Experience owning the month-end close',
      'Advanced Excel and ERP experience',
      'Experience leading or mentoring staff',
    ],
    createdAt: new Date('2026-10-29T18:38:33.000Z').toISOString(),
  },
  {
    id: 'financial-controller-montreal',
    ref: 'CG-2026-067',
    discipline: 'corporate',
    title: 'Financial Controller',
    location: 'Montreal, QC',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$115,000 - $130,000 CAD',
    summary:
      'Financial Controller for an established organization in Montreal. Own the month-end close, financial reporting, budgeting, and internal controls, and lead a small accounting team.',
    description: `A growing, established organization in Montreal is hiring a Financial Controller to lead its accounting function. You would report to the CFO or VP of Finance and own the month-end close, financial reporting, and the controls behind them.

**Schedule & location**

Permanent, full-time. Hybrid, based in Montreal, QC.

**What you'll be doing**

- Own full-cycle accounting and a timely, accurate month-end and year-end close
- Prepare monthly financial statements and management reporting
- Lead the annual budget, forecasts, and cash-flow management
- Maintain internal controls and accounting policies, and improve processes
- Manage the external audit and work with auditors and tax advisors
- Lead and develop a small accounting team

**What we're looking for**

- CPA designation with 5+ years of progressive accounting experience
- Strong working knowledge of ASPE/IFRS and internal controls
- Experience owning the month-end close
- Advanced Excel and experience with an ERP system
- Prior experience leading or mentoring staff
- Clear communicator who works well across departments

**Compensation & benefits**

- $115,000 - $130,000 CAD
- Performance bonus
- Health, dental, and vision benefits
- RRSP matching
- Hybrid schedule`,
    responsibilities: [
      'Own full-cycle accounting and the month-end and year-end close',
      'Prepare monthly financial statements and management reporting',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the external audit and auditor/tax-advisor relationships',
      'Lead and develop a small accounting team',
    ],
    requirements: [
      'CPA designation with 5+ years of progressive accounting experience',
      'Strong knowledge of ASPE/IFRS and internal controls',
      'Experience owning the month-end close',
      'Advanced Excel and ERP experience',
      'Experience leading or mentoring staff',
    ],
    createdAt: new Date('2026-10-29T18:37:33.000Z').toISOString(),
  },
  {
    id: 'financial-controller-vancouver',
    ref: 'CG-2026-068',
    discipline: 'corporate',
    title: 'Financial Controller',
    location: 'Vancouver, BC',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$120,000 - $135,000 CAD',
    summary:
      'Financial Controller for an established organization in Vancouver. Own the month-end close, financial reporting, budgeting, and internal controls, and lead a small accounting team.',
    description: `A growing, established organization in Vancouver is hiring a Financial Controller to lead its accounting function. You would report to the CFO or VP of Finance and own the month-end close, financial reporting, and the controls behind them.

**Schedule & location**

Permanent, full-time. Hybrid, based in Vancouver, BC.

**What you'll be doing**

- Own full-cycle accounting and a timely, accurate month-end and year-end close
- Prepare monthly financial statements and management reporting
- Lead the annual budget, forecasts, and cash-flow management
- Maintain internal controls and accounting policies, and improve processes
- Manage the external audit and work with auditors and tax advisors
- Lead and develop a small accounting team

**What we're looking for**

- CPA designation with 5+ years of progressive accounting experience
- Strong working knowledge of ASPE/IFRS and internal controls
- Experience owning the month-end close
- Advanced Excel and experience with an ERP system
- Prior experience leading or mentoring staff
- Clear communicator who works well across departments

**Compensation & benefits**

- $120,000 - $135,000 CAD
- Performance bonus
- Health, dental, and vision benefits
- RRSP matching
- Hybrid schedule`,
    responsibilities: [
      'Own full-cycle accounting and the month-end and year-end close',
      'Prepare monthly financial statements and management reporting',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the external audit and auditor/tax-advisor relationships',
      'Lead and develop a small accounting team',
    ],
    requirements: [
      'CPA designation with 5+ years of progressive accounting experience',
      'Strong knowledge of ASPE/IFRS and internal controls',
      'Experience owning the month-end close',
      'Advanced Excel and ERP experience',
      'Experience leading or mentoring staff',
    ],
    createdAt: new Date('2026-10-29T18:36:33.000Z').toISOString(),
  },
  {
    id: 'financial-controller-edmonton',
    ref: 'CG-2026-069',
    discipline: 'corporate',
    title: 'Financial Controller',
    location: 'Edmonton, AB',
    type: 'Full-time · Onsite · Permanent',
    salary: '$110,000 - $125,000 CAD',
    summary:
      'Financial Controller for an established organization in Edmonton. Own the month-end close, financial reporting, budgeting, and internal controls, and lead a small accounting team.',
    description: `A growing, established organization in Edmonton is hiring a Financial Controller to lead its accounting function. You would report to the CFO or VP of Finance and own the month-end close, financial reporting, and the controls behind them.

**Schedule & location**

Permanent, full-time. Onsite, based in Edmonton, AB.

**What you'll be doing**

- Own full-cycle accounting and a timely, accurate month-end and year-end close
- Prepare monthly financial statements and management reporting
- Lead the annual budget, forecasts, and cash-flow management
- Maintain internal controls and accounting policies, and improve processes
- Manage the external audit and work with auditors and tax advisors
- Lead and develop a small accounting team

**What we're looking for**

- CPA designation with 5+ years of progressive accounting experience
- Strong working knowledge of ASPE/IFRS and internal controls
- Experience owning the month-end close
- Advanced Excel and experience with an ERP system
- Prior experience leading or mentoring staff
- Clear communicator who works well across departments

**Compensation & benefits**

- $110,000 - $125,000 CAD
- Performance bonus
- Health, dental, and vision benefits
- RRSP matching
- Onsite, full-time`,
    responsibilities: [
      'Own full-cycle accounting and the month-end and year-end close',
      'Prepare monthly financial statements and management reporting',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the external audit and auditor/tax-advisor relationships',
      'Lead and develop a small accounting team',
    ],
    requirements: [
      'CPA designation with 5+ years of progressive accounting experience',
      'Strong knowledge of ASPE/IFRS and internal controls',
      'Experience owning the month-end close',
      'Advanced Excel and ERP experience',
      'Experience leading or mentoring staff',
    ],
    createdAt: new Date('2026-10-29T18:35:33.000Z').toISOString(),
  },
  {
    id: 'financial-controller-winnipeg',
    ref: 'CG-2026-070',
    discipline: 'corporate',
    title: 'Financial Controller',
    location: 'Winnipeg, MB',
    type: 'Full-time · Onsite · Permanent',
    salary: '$110,000 - $120,000 CAD',
    summary:
      'Financial Controller for an established organization in Winnipeg. Own the month-end close, financial reporting, budgeting, and internal controls, and lead a small accounting team.',
    description: `A growing, established organization in Winnipeg is hiring a Financial Controller to lead its accounting function. You would report to the CFO or VP of Finance and own the month-end close, financial reporting, and the controls behind them.

**Schedule & location**

Permanent, full-time. Onsite, based in Winnipeg, MB.

**What you'll be doing**

- Own full-cycle accounting and a timely, accurate month-end and year-end close
- Prepare monthly financial statements and management reporting
- Lead the annual budget, forecasts, and cash-flow management
- Maintain internal controls and accounting policies, and improve processes
- Manage the external audit and work with auditors and tax advisors
- Lead and develop a small accounting team

**What we're looking for**

- CPA designation with 5+ years of progressive accounting experience
- Strong working knowledge of ASPE/IFRS and internal controls
- Experience owning the month-end close
- Advanced Excel and experience with an ERP system
- Prior experience leading or mentoring staff
- Clear communicator who works well across departments

**Compensation & benefits**

- $110,000 - $120,000 CAD
- Performance bonus
- Health, dental, and vision benefits
- RRSP matching
- Onsite, full-time`,
    responsibilities: [
      'Own full-cycle accounting and the month-end and year-end close',
      'Prepare monthly financial statements and management reporting',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the external audit and auditor/tax-advisor relationships',
      'Lead and develop a small accounting team',
    ],
    requirements: [
      'CPA designation with 5+ years of progressive accounting experience',
      'Strong knowledge of ASPE/IFRS and internal controls',
      'Experience owning the month-end close',
      'Advanced Excel and ERP experience',
      'Experience leading or mentoring staff',
    ],
    createdAt: new Date('2026-10-29T18:34:33.000Z').toISOString(),
  },
  {
    id: 'financial-controller-halifax',
    ref: 'CG-2026-071',
    discipline: 'corporate',
    title: 'Financial Controller',
    location: 'Halifax, NS',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$110,000 - $125,000 CAD',
    summary:
      'Financial Controller for an established organization in Halifax. Own the month-end close, financial reporting, budgeting, and internal controls, and lead a small accounting team.',
    description: `A growing, established organization in Halifax is hiring a Financial Controller to lead its accounting function. You would report to the CFO or VP of Finance and own the month-end close, financial reporting, and the controls behind them.

**Schedule & location**

Permanent, full-time. Hybrid, based in Halifax, NS.

**What you'll be doing**

- Own full-cycle accounting and a timely, accurate month-end and year-end close
- Prepare monthly financial statements and management reporting
- Lead the annual budget, forecasts, and cash-flow management
- Maintain internal controls and accounting policies, and improve processes
- Manage the external audit and work with auditors and tax advisors
- Lead and develop a small accounting team

**What we're looking for**

- CPA designation with 5+ years of progressive accounting experience
- Strong working knowledge of ASPE/IFRS and internal controls
- Experience owning the month-end close
- Advanced Excel and experience with an ERP system
- Prior experience leading or mentoring staff
- Clear communicator who works well across departments

**Compensation & benefits**

- $110,000 - $125,000 CAD
- Performance bonus
- Health, dental, and vision benefits
- RRSP matching
- Hybrid schedule`,
    responsibilities: [
      'Own full-cycle accounting and the month-end and year-end close',
      'Prepare monthly financial statements and management reporting',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the external audit and auditor/tax-advisor relationships',
      'Lead and develop a small accounting team',
    ],
    requirements: [
      'CPA designation with 5+ years of progressive accounting experience',
      'Strong knowledge of ASPE/IFRS and internal controls',
      'Experience owning the month-end close',
      'Advanced Excel and ERP experience',
      'Experience leading or mentoring staff',
    ],
    createdAt: new Date('2026-10-29T18:33:33.000Z').toISOString(),
  },
  {
    id: 'financial-controller-chicago',
    ref: 'CG-2026-072',
    discipline: 'corporate',
    title: 'Financial Controller',
    location: 'Chicago, IL',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$120,000 - $135,000',
    summary:
      'Financial Controller for an established organization in Chicago. Own the month-end close, financial reporting, budgeting, and internal controls, and lead a small accounting team.',
    description: `A growing, established organization in Chicago is hiring a Financial Controller to lead its accounting function. You would report to the CFO or VP of Finance and own the month-end close, financial reporting, and the controls behind them.

**Schedule & location**

Permanent, full-time. Hybrid, based in Chicago, IL.

**What you'll be doing**

- Own full-cycle accounting and a timely, accurate month-end and year-end close
- Prepare monthly financial statements and management reporting
- Lead the annual budget, forecasts, and cash-flow management
- Maintain internal controls and accounting policies, and improve processes
- Manage the external audit and work with auditors and tax advisors
- Lead and develop a small accounting team

**What we're looking for**

- CPA (or working toward it) with 5+ years of progressive accounting experience
- Strong working knowledge of U.S. GAAP and internal controls
- Experience owning the month-end close
- Advanced Excel and experience with an ERP system
- Prior experience leading or mentoring staff
- Clear communicator who works well across departments

**Compensation & benefits**

- $120,000 - $135,000
- Performance bonus
- Health, dental, and vision benefits
- 401(k) with company match
- Hybrid schedule`,
    responsibilities: [
      'Own full-cycle accounting and the month-end and year-end close',
      'Prepare monthly financial statements and management reporting',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the external audit and auditor/tax-advisor relationships',
      'Lead and develop a small accounting team',
    ],
    requirements: [
      'CPA (or working toward it) with 5+ years of progressive accounting experience',
      'Strong knowledge of U.S. GAAP and internal controls',
      'Experience owning the month-end close',
      'Advanced Excel and ERP experience',
      'Experience leading or mentoring staff',
    ],
    createdAt: new Date('2026-10-29T18:32:33.000Z').toISOString(),
  },
  {
    id: 'financial-controller-dallas',
    ref: 'CG-2026-073',
    discipline: 'corporate',
    title: 'Financial Controller',
    location: 'Dallas, TX',
    type: 'Full-time · Onsite · Permanent',
    salary: '$115,000 - $130,000',
    summary:
      'Financial Controller for an established organization in Dallas. Own the month-end close, financial reporting, budgeting, and internal controls, and lead a small accounting team.',
    description: `A growing, established organization in Dallas is hiring a Financial Controller to lead its accounting function. You would report to the CFO or VP of Finance and own the month-end close, financial reporting, and the controls behind them.

**Schedule & location**

Permanent, full-time. Onsite, based in Dallas, TX.

**What you'll be doing**

- Own full-cycle accounting and a timely, accurate month-end and year-end close
- Prepare monthly financial statements and management reporting
- Lead the annual budget, forecasts, and cash-flow management
- Maintain internal controls and accounting policies, and improve processes
- Manage the external audit and work with auditors and tax advisors
- Lead and develop a small accounting team

**What we're looking for**

- CPA (or working toward it) with 5+ years of progressive accounting experience
- Strong working knowledge of U.S. GAAP and internal controls
- Experience owning the month-end close
- Advanced Excel and experience with an ERP system
- Prior experience leading or mentoring staff
- Clear communicator who works well across departments

**Compensation & benefits**

- $115,000 - $130,000
- Performance bonus
- Health, dental, and vision benefits
- 401(k) with company match
- Onsite, full-time`,
    responsibilities: [
      'Own full-cycle accounting and the month-end and year-end close',
      'Prepare monthly financial statements and management reporting',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the external audit and auditor/tax-advisor relationships',
      'Lead and develop a small accounting team',
    ],
    requirements: [
      'CPA (or working toward it) with 5+ years of progressive accounting experience',
      'Strong knowledge of U.S. GAAP and internal controls',
      'Experience owning the month-end close',
      'Advanced Excel and ERP experience',
      'Experience leading or mentoring staff',
    ],
    createdAt: new Date('2026-10-29T18:31:33.000Z').toISOString(),
  },
  {
    id: 'financial-controller-atlanta',
    ref: 'CG-2026-074',
    discipline: 'corporate',
    title: 'Financial Controller',
    location: 'Atlanta, GA',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$115,000 - $130,000',
    summary:
      'Financial Controller for an established organization in Atlanta. Own the month-end close, financial reporting, budgeting, and internal controls, and lead a small accounting team.',
    description: `A growing, established organization in Atlanta is hiring a Financial Controller to lead its accounting function. You would report to the CFO or VP of Finance and own the month-end close, financial reporting, and the controls behind them.

**Schedule & location**

Permanent, full-time. Hybrid, based in Atlanta, GA.

**What you'll be doing**

- Own full-cycle accounting and a timely, accurate month-end and year-end close
- Prepare monthly financial statements and management reporting
- Lead the annual budget, forecasts, and cash-flow management
- Maintain internal controls and accounting policies, and improve processes
- Manage the external audit and work with auditors and tax advisors
- Lead and develop a small accounting team

**What we're looking for**

- CPA (or working toward it) with 5+ years of progressive accounting experience
- Strong working knowledge of U.S. GAAP and internal controls
- Experience owning the month-end close
- Advanced Excel and experience with an ERP system
- Prior experience leading or mentoring staff
- Clear communicator who works well across departments

**Compensation & benefits**

- $115,000 - $130,000
- Performance bonus
- Health, dental, and vision benefits
- 401(k) with company match
- Hybrid schedule`,
    responsibilities: [
      'Own full-cycle accounting and the month-end and year-end close',
      'Prepare monthly financial statements and management reporting',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the external audit and auditor/tax-advisor relationships',
      'Lead and develop a small accounting team',
    ],
    requirements: [
      'CPA (or working toward it) with 5+ years of progressive accounting experience',
      'Strong knowledge of U.S. GAAP and internal controls',
      'Experience owning the month-end close',
      'Advanced Excel and ERP experience',
      'Experience leading or mentoring staff',
    ],
    createdAt: new Date('2026-10-29T18:30:33.000Z').toISOString(),
  },
  {
    id: 'financial-controller-phoenix',
    ref: 'CG-2026-075',
    discipline: 'corporate',
    title: 'Financial Controller',
    location: 'Phoenix, AZ',
    type: 'Full-time · Onsite · Permanent',
    salary: '$110,000 - $125,000',
    summary:
      'Financial Controller for an established organization in Phoenix. Own the month-end close, financial reporting, budgeting, and internal controls, and lead a small accounting team.',
    description: `A growing, established organization in Phoenix is hiring a Financial Controller to lead its accounting function. You would report to the CFO or VP of Finance and own the month-end close, financial reporting, and the controls behind them.

**Schedule & location**

Permanent, full-time. Onsite, based in Phoenix, AZ.

**What you'll be doing**

- Own full-cycle accounting and a timely, accurate month-end and year-end close
- Prepare monthly financial statements and management reporting
- Lead the annual budget, forecasts, and cash-flow management
- Maintain internal controls and accounting policies, and improve processes
- Manage the external audit and work with auditors and tax advisors
- Lead and develop a small accounting team

**What we're looking for**

- CPA (or working toward it) with 5+ years of progressive accounting experience
- Strong working knowledge of U.S. GAAP and internal controls
- Experience owning the month-end close
- Advanced Excel and experience with an ERP system
- Prior experience leading or mentoring staff
- Clear communicator who works well across departments

**Compensation & benefits**

- $110,000 - $125,000
- Performance bonus
- Health, dental, and vision benefits
- 401(k) with company match
- Onsite, full-time`,
    responsibilities: [
      'Own full-cycle accounting and the month-end and year-end close',
      'Prepare monthly financial statements and management reporting',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the external audit and auditor/tax-advisor relationships',
      'Lead and develop a small accounting team',
    ],
    requirements: [
      'CPA (or working toward it) with 5+ years of progressive accounting experience',
      'Strong knowledge of U.S. GAAP and internal controls',
      'Experience owning the month-end close',
      'Advanced Excel and ERP experience',
      'Experience leading or mentoring staff',
    ],
    createdAt: new Date('2026-10-29T18:29:33.000Z').toISOString(),
  },
  {
    id: 'financial-controller-denver',
    ref: 'CG-2026-076',
    discipline: 'corporate',
    title: 'Financial Controller',
    location: 'Denver, CO',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$120,000 - $135,000',
    summary:
      'Financial Controller for an established organization in Denver. Own the month-end close, financial reporting, budgeting, and internal controls, and lead a small accounting team.',
    description: `A growing, established organization in Denver is hiring a Financial Controller to lead its accounting function. You would report to the CFO or VP of Finance and own the month-end close, financial reporting, and the controls behind them.

**Schedule & location**

Permanent, full-time. Hybrid, based in Denver, CO.

**What you'll be doing**

- Own full-cycle accounting and a timely, accurate month-end and year-end close
- Prepare monthly financial statements and management reporting
- Lead the annual budget, forecasts, and cash-flow management
- Maintain internal controls and accounting policies, and improve processes
- Manage the external audit and work with auditors and tax advisors
- Lead and develop a small accounting team

**What we're looking for**

- CPA (or working toward it) with 5+ years of progressive accounting experience
- Strong working knowledge of U.S. GAAP and internal controls
- Experience owning the month-end close
- Advanced Excel and experience with an ERP system
- Prior experience leading or mentoring staff
- Clear communicator who works well across departments

**Compensation & benefits**

- $120,000 - $135,000
- Performance bonus
- Health, dental, and vision benefits
- 401(k) with company match
- Hybrid schedule`,
    responsibilities: [
      'Own full-cycle accounting and the month-end and year-end close',
      'Prepare monthly financial statements and management reporting',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the external audit and auditor/tax-advisor relationships',
      'Lead and develop a small accounting team',
    ],
    requirements: [
      'CPA (or working toward it) with 5+ years of progressive accounting experience',
      'Strong knowledge of U.S. GAAP and internal controls',
      'Experience owning the month-end close',
      'Advanced Excel and ERP experience',
      'Experience leading or mentoring staff',
    ],
    createdAt: new Date('2026-10-29T18:28:33.000Z').toISOString(),
  },
  {
    id: 'financial-controller-nashville',
    ref: 'CG-2026-077',
    discipline: 'corporate',
    title: 'Financial Controller',
    location: 'Nashville, TN',
    type: 'Full-time · Onsite · Permanent',
    salary: '$110,000 - $125,000',
    summary:
      'Financial Controller for an established organization in Nashville. Own the month-end close, financial reporting, budgeting, and internal controls, and lead a small accounting team.',
    description: `A growing, established organization in Nashville is hiring a Financial Controller to lead its accounting function. You would report to the CFO or VP of Finance and own the month-end close, financial reporting, and the controls behind them.

**Schedule & location**

Permanent, full-time. Onsite, based in Nashville, TN.

**What you'll be doing**

- Own full-cycle accounting and a timely, accurate month-end and year-end close
- Prepare monthly financial statements and management reporting
- Lead the annual budget, forecasts, and cash-flow management
- Maintain internal controls and accounting policies, and improve processes
- Manage the external audit and work with auditors and tax advisors
- Lead and develop a small accounting team

**What we're looking for**

- CPA (or working toward it) with 5+ years of progressive accounting experience
- Strong working knowledge of U.S. GAAP and internal controls
- Experience owning the month-end close
- Advanced Excel and experience with an ERP system
- Prior experience leading or mentoring staff
- Clear communicator who works well across departments

**Compensation & benefits**

- $110,000 - $125,000
- Performance bonus
- Health, dental, and vision benefits
- 401(k) with company match
- Onsite, full-time`,
    responsibilities: [
      'Own full-cycle accounting and the month-end and year-end close',
      'Prepare monthly financial statements and management reporting',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the external audit and auditor/tax-advisor relationships',
      'Lead and develop a small accounting team',
    ],
    requirements: [
      'CPA (or working toward it) with 5+ years of progressive accounting experience',
      'Strong knowledge of U.S. GAAP and internal controls',
      'Experience owning the month-end close',
      'Advanced Excel and ERP experience',
      'Experience leading or mentoring staff',
    ],
    createdAt: new Date('2026-10-29T18:27:33.000Z').toISOString(),
  },
  {
    id: 'financial-controller-charlotte',
    ref: 'CG-2026-078',
    discipline: 'corporate',
    title: 'Financial Controller',
    location: 'Charlotte, NC',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$115,000 - $130,000',
    summary:
      'Financial Controller for an established organization in Charlotte. Own the month-end close, financial reporting, budgeting, and internal controls, and lead a small accounting team.',
    description: `A growing, established organization in Charlotte is hiring a Financial Controller to lead its accounting function. You would report to the CFO or VP of Finance and own the month-end close, financial reporting, and the controls behind them.

**Schedule & location**

Permanent, full-time. Hybrid, based in Charlotte, NC.

**What you'll be doing**

- Own full-cycle accounting and a timely, accurate month-end and year-end close
- Prepare monthly financial statements and management reporting
- Lead the annual budget, forecasts, and cash-flow management
- Maintain internal controls and accounting policies, and improve processes
- Manage the external audit and work with auditors and tax advisors
- Lead and develop a small accounting team

**What we're looking for**

- CPA (or working toward it) with 5+ years of progressive accounting experience
- Strong working knowledge of U.S. GAAP and internal controls
- Experience owning the month-end close
- Advanced Excel and experience with an ERP system
- Prior experience leading or mentoring staff
- Clear communicator who works well across departments

**Compensation & benefits**

- $115,000 - $130,000
- Performance bonus
- Health, dental, and vision benefits
- 401(k) with company match
- Hybrid schedule`,
    responsibilities: [
      'Own full-cycle accounting and the month-end and year-end close',
      'Prepare monthly financial statements and management reporting',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the external audit and auditor/tax-advisor relationships',
      'Lead and develop a small accounting team',
    ],
    requirements: [
      'CPA (or working toward it) with 5+ years of progressive accounting experience',
      'Strong knowledge of U.S. GAAP and internal controls',
      'Experience owning the month-end close',
      'Advanced Excel and ERP experience',
      'Experience leading or mentoring staff',
    ],
    createdAt: new Date('2026-10-29T18:26:33.000Z').toISOString(),
  },
  {
    id: 'financial-controller-minneapolis',
    ref: 'CG-2026-079',
    discipline: 'corporate',
    title: 'Financial Controller',
    location: 'Minneapolis, MN',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$115,000 - $130,000',
    summary:
      'Financial Controller for an established organization in Minneapolis. Own the month-end close, financial reporting, budgeting, and internal controls, and lead a small accounting team.',
    description: `A growing, established organization in Minneapolis is hiring a Financial Controller to lead its accounting function. You would report to the CFO or VP of Finance and own the month-end close, financial reporting, and the controls behind them.

**Schedule & location**

Permanent, full-time. Hybrid, based in Minneapolis, MN.

**What you'll be doing**

- Own full-cycle accounting and a timely, accurate month-end and year-end close
- Prepare monthly financial statements and management reporting
- Lead the annual budget, forecasts, and cash-flow management
- Maintain internal controls and accounting policies, and improve processes
- Manage the external audit and work with auditors and tax advisors
- Lead and develop a small accounting team

**What we're looking for**

- CPA (or working toward it) with 5+ years of progressive accounting experience
- Strong working knowledge of U.S. GAAP and internal controls
- Experience owning the month-end close
- Advanced Excel and experience with an ERP system
- Prior experience leading or mentoring staff
- Clear communicator who works well across departments

**Compensation & benefits**

- $115,000 - $130,000
- Performance bonus
- Health, dental, and vision benefits
- 401(k) with company match
- Hybrid schedule`,
    responsibilities: [
      'Own full-cycle accounting and the month-end and year-end close',
      'Prepare monthly financial statements and management reporting',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the external audit and auditor/tax-advisor relationships',
      'Lead and develop a small accounting team',
    ],
    requirements: [
      'CPA (or working toward it) with 5+ years of progressive accounting experience',
      'Strong knowledge of U.S. GAAP and internal controls',
      'Experience owning the month-end close',
      'Advanced Excel and ERP experience',
      'Experience leading or mentoring staff',
    ],
    createdAt: new Date('2026-10-29T18:25:33.000Z').toISOString(),
  },
  {
    id: 'analytics-engineer-mississauga',
    ref: 'CG-2026-064',
    discipline: 'corporate',
    title: 'Analytics Engineer',
    location: 'Mississauga, ON (Hybrid)',
    type: 'Full-time · Hybrid · Permanent',
    salary: '$117,000 - $120,000 CAD',
    summary:
      'Full-stack data role for a leading Canadian supply chain and logistics provider. Own the flow of data from ingestion and transformation through modelling to the Power BI dashboards that Supply Chain, Operations and Finance run on. Azure, Snowflake, SQL and Python.',
    description: `An Analytics Engineer role with a leading Canadian supply chain and logistics provider. You would own the full lifecycle of the business's data - from raw ingestion and transformation through modelling, analysis and insight delivery.

The role blends the strengths of a Data Analyst and a Data Engineer. You would make sure the business has clean, reliable, analytics-ready data, build the models the BI team works from, and partner directly with stakeholders to turn raw data into decisions.

**Schedule & location**

Permanent, full-time. Hybrid, based out of Mississauga, Ontario.

**What you'll be doing**

- Extract, clean, transform and validate datasets across systems
- Build robust, reusable ELT/ETL pipelines with modern tools
- Support the cloud data platform (Azure, Snowflake) and deliver analytics-ready datasets for BI and business teams
- Build and maintain scalable data models and the semantic layer - business-friendly metrics, dimensions and standardized logic
- Document data lineage and transformation logic for transparency and governance
- Analyze data to identify trends, diagnose performance issues and support decision making
- Automate recurring analysis with Python and SQL, and support forecasting and trend detection where needed
- Build, maintain and optimize Power BI dashboards and reports
- Partner with stakeholders across Supply Chain, Operations and Finance, and with Data Engineers on reliability and scale
- Take part in agile ceremonies, sprint reviews and data governance activities

**What we're looking for**

- 3-5 years of experience in analytics engineering, data engineering or advanced analytics
- Degree in Data Science, Analytics, Software Engineering, Computer Science, Math or a related field
- Strong SQL for data extraction and transformation
- Python or R for scripting, automation and exploratory analysis
- Experience with BI tools - Power BI preferred; Tableau or Looker considered
- Understanding of ETL/ELT concepts, cloud data platforms and data modelling
- Certifications in Power BI, SQL, Azure, Snowflake or Python are an asset
- Strong communication skills - you will explain findings to technical and non-technical audiences

**Compensation**

- $117,000 - $120,000 CAD
- Permanent, full-time
- Hybrid out of Mississauga`,
    responsibilities: [
      'Build and maintain ELT/ETL pipelines on Azure and Snowflake',
      'Design scalable data models and a business-friendly semantic layer',
      'Document data lineage and transformation logic',
      'Build and optimize Power BI dashboards and reports',
      'Automate recurring analysis with Python and SQL',
      'Partner with Supply Chain, Operations and Finance stakeholders',
    ],
    requirements: [
      '3-5 years in analytics engineering, data engineering or advanced analytics',
      'Degree in Data Science, Analytics, Computer Science, Math or related field',
      'Strong SQL; Python or R for scripting and automation',
      'BI tool experience - Power BI preferred',
      'Understanding of ELT/ETL, cloud data platforms and data modelling',
      'Power BI, Azure, Snowflake, SQL or Python certifications an asset',
    ],
    createdAt: new Date('2026-10-02T13:00:00.000Z').toISOString(),
  },
  {
    id: 'hse-specialist-gta',
    ref: 'CG-2026-063',
    discipline: 'corporate',
    title: 'Health, Safety & Environmental Specialist',
    location: 'Remote (GTA-based)',
    type: 'Full-time \u00b7 Remote \u00b7 Permanent',
    salary: '$80,000 - $90,000 CAD',
    summary:
      'HSE specialist owning the Ontario region for a material-handling and warehouse-automation provider. Rolling out safety initiatives, training technicians and leading safety talks - a practitioner role, not an administrative one. Remote, but GTA-based to attend the Mississauga office a few times a month.',
    description: `A Health, Safety and Environmental Specialist role covering the Central region - Ontario - for a material-handling, storage and warehouse-automation provider. You would join a team of three specialists reporting to the Director of Health, Safety & Environment, each owning their own region.

This is a hands-on practitioner role. You would spend your time rolling out safety initiatives, delivering training to technicians and leading safety talks - not maintaining a binder.

**Schedule & location**

Monday to Friday, 8:00am-5:00pm. Remote, but you must be GTA-based and able to attend the Mississauga head office roughly three to four times a month or as needed.

**What you'll be doing**

- Identify health and safety training needs, then develop, source and deliver the training - in person or virtually
- Guide and support managers on safety programs, policies and procedures to ensure legislative compliance
- Act as a resource for Joint Health and Safety Committees across the region
- Support compliance with provincial environmental legislation, including waste and hazardous waste management and emergency response protocols
- Administer WCB claims and coordinate with the third-party provider and management
- Perform internal health and safety audits and gap analysis against applicable standards
- Oversee the contractor management program - pre-qualification, monitoring and reporting
- Assist with accident, incident and illness investigations and track corrective actions to closure
- Monitor health and safety system performance and report against targets monthly

**What we're looking for**

- 3-5 years in a health and safety role - a practitioner, not solely an administrator
- Strong communication skills; you will be training technicians and advising managers directly
- Working knowledge of OHSA and provincial environmental regulations
- OH&S diploma or certificate is a strong asset, but candidates who have worked their way up are welcome
- CRSP or CRST designation is an asset
- GTA-based, with a valid driver's licence

Multi-site experience is not required, and the employer is open to most industries - blue-collar environments such as warehousing, distribution, manufacturing, construction or transportation are ideal.

**Compensation & benefits**

- $80,000 - $90,000 CAD
- Competitive benefits package
- Incentive program
- Learning and development support`,
    responsibilities: [
      'Develop, source and deliver EHS training for technicians and managers',
      'Guide managers on safety programs, policies and legislative compliance',
      'Act as a resource for Joint Health and Safety Committees across Ontario',
      'Run internal health and safety audits and gap analysis',
      'Oversee contractor pre-qualification, monitoring and reporting',
      'Administer WCB claims and support incident investigations',
      'Report health and safety performance against monthly targets',
    ],
    requirements: [
      '3-5 years in a health and safety role, as a practitioner rather than an administrator',
      'Strong communication skills - training delivery and management advisory',
      'Working knowledge of OHSA and provincial environmental legislation',
      'OH&S diploma or certificate an asset; equivalent hands-on experience welcome',
      'CRSP or CRST designation an asset',
      'GTA-based and able to attend a Mississauga office a few times a month',
    ],
    createdAt: new Date('2026-08-29T09:00:00.000Z').toISOString(),
  },
  {
    id: 'hr-manager-columbus',
    ref: 'CG-2026-033',
    discipline: 'corporate',
    title: 'Human Resources Manager',
    location: 'Columbus, OH',
    type: 'Full-time · Onsite',
    salary: '$100,000 - $110,000 + up to 10% bonus',
    summary:
      'Near-standalone HR Manager for a newly launched 3PL distribution site (~150 employees, two accounts, 7-day operation). Owns employee relations, talent, performance, compliance, and engagement, supported by an onsite HR admin. Reports to the GM and Director of US HR.',
    description: `A senior-leadership-team HR Manager role at a newly launched third-party logistics distribution site. Reports to the General Manager and the Director of US Human Resources. Near-standalone (supported by one onsite HR admin), owning generalist HR across employee relations, talent management, performance, compensation and benefits, and engagement. This is a challenging, change-heavy new site with great people — it needs a hands-on leader who can drive change.

**Site at a glance**

- ~150 employees (peaks up to ~250 with seasonal temps), supporting two accounts
- Large-scale, 7-day distribution operation across two shift patterns
- Non-union; diverse, multilingual workforce
- Roughly 80% office / 20% on the warehouse floor

**What you'll own**

- A positive employee-relations climate: open-door, investigations, counseling, and fair, consistent policy application
- Performance management: coaching leaders, action plans, corrective action, and documentation
- Compliance with federal and state law (ADA/ADEA, EEO, FLSA, FMLA, HIPAA, wage & hour, immigration)
- Recruitment, orientation, and temporary-staffing/vendor management within budget
- Compensation, benefits communication, recognition, and engagement programs
- Workers' compensation, OSHA support, and accident investigations
- HR reporting and trend analysis (turnover, retention, time-to-fill) with action plans
- Site training programs and supervisor/team-member coaching

**What we're looking for**

- 5-7+ years of HR experience in an exempt leadership role in distribution or manufacturing
- Strong knowledge of US employment law (ADA/ADEA, EEO, FLSA, FMLA, HIPAA, wage & hour, immigration)
- Proven employee-relations, investigations, and performance-management experience
- Strong consulting, problem-solving, and project-management skills; decisive in implementing solutions
- Comfortable in a fast-paced, high-change, high-volume environment
- Intermediate-to-advanced MS Office and HRIS experience (ADP Workforce Now a plus)
- Spanish language ability is an asset given the workforce
- Bachelor's degree preferred; PHR or SPHR preferred

**Compensation & benefits**

- $100,000 - $110,000 + up to 10% bonus
- 401(k) match (dollar-for-dollar on the first 3%, 50% on the next 2%)
- 3 weeks PTO
- Medical, dental, and vision
- Able to work extended hours as needed`,
    responsibilities: [
      'Maintain a positive employee-relations climate through fair, consistent policy application',
      'Coach leaders on performance management, corrective action, and documentation',
      'Ensure compliance with federal and state employment law',
      'Manage recruitment, orientation, and temporary-staffing/vendor relationships within budget',
      'Administer compensation, benefits communication, recognition, and engagement programs',
      'Manage workers’ compensation, OSHA support, and accident investigations',
      'Provide HR reporting and trend analysis with action plans',
      'Deliver site training and coach supervisors and team members',
    ],
    requirements: [
      '5-7+ years of HR experience in an exempt leadership role in distribution or manufacturing',
      'Strong knowledge of US employment law (ADA/ADEA, EEO, FLSA, FMLA, HIPAA, wage & hour, immigration)',
      'Proven employee-relations, investigations, and performance-management experience',
      'Strong consulting, problem-solving, and project-management skills',
      'Intermediate-to-advanced MS Office and HRIS experience (ADP Workforce Now a plus)',
      'Bachelor’s degree preferred; PHR or SPHR preferred',
    ],
    createdAt: new Date('2026-08-26T12:21:00.000Z').toISOString(),
  },
  {
    id: 'hr-generalist-york-pa',
    ref: 'CG-2026-032',
    discipline: 'corporate',
    title: 'HR Generalist (Bilingual English/Spanish)',
    location: 'York, PA',
    type: 'Full-time · Onsite · Permanent',
    salary: '$70,000 - $75,000',
    summary:
      'Standalone site HR Generalist for a non-union, multi-client distribution/warehouse operation (~50-60 employees). Owns the full HR cycle on the floor — employee relations, recruitment, payroll, benefits, leave, and compliance. Fluent Spanish required.',
    description: `A standalone HR Generalist role supporting a non-union, multi-client distribution/warehouse site of roughly 50-60 employees. Maintains a strong presence on the warehouse floor and serves as the primary HR partner to employees and site leadership. A mature, calm, solutions-driven generalist who can run the site's HR independently.

**What you'll own**

- Employee relations, workplace investigations, attendance, performance, and policy interpretation
- Recruitment and selection: screening, interviews, post-offer physicals, background checks, onboarding, and orientation
- Weekly payroll processing and audits; payroll records and corrections
- Benefits administration: enrollments, qualifying life events, terminations, and open enrollment
- Leave administration: FMLA, ADA accommodations, parental leave, and STD/LTD
- Compliance with federal, state, and local employment law; personnel records and HR documentation
- Health & safety support: investigations, training, and OSHA compliance alongside operations
- Employee engagement, recognition, and retention programs

**What we're looking for**

- 4+ years of HR experience, ideally supporting a warehouse, distribution, logistics, or manufacturing workforce
- Bilingual in English and Spanish (verbal and written) — required
- Knowledge of FMLA, ADA, EEOC, wage-and-hour, workers' compensation, and leave administration
- Experience with HRIS, payroll, and timekeeping systems (ADP and/or UKG preferred)
- Prior payroll-processing experience preferred
- Strong employee-relations, conflict-resolution, and judgment; able to maintain confidentiality
- Bachelor's in HR or related field preferred; HS diploma/GED required

**Compensation & benefits**

- $70,000 - $75,000
- Medical, dental, and vision; life and disability insurance
- 401(k) with company match
- 3 weeks PTO
- Wellness programs`,
    responsibilities: [
      'Serve as the standalone HR resource on the warehouse floor for employees and leaders',
      'Handle employee relations, investigations, attendance, and performance matters',
      'Run recruitment, selection, onboarding, and orientation',
      'Process and audit weekly payroll; maintain payroll records',
      'Administer benefits and leave (FMLA, ADA, parental, STD/LTD)',
      'Ensure compliance with federal, state, and local employment law',
      'Support health & safety investigations, training, and OSHA compliance',
      'Drive employee engagement, recognition, and retention',
    ],
    requirements: [
      '4+ years of HR experience, ideally in warehouse, distribution, logistics, or manufacturing',
      'Bilingual in English and Spanish (verbal and written) — required',
      'Knowledge of FMLA, ADA, EEOC, wage-and-hour, workers’ comp, and leave administration',
      'Experience with HRIS, payroll, and timekeeping systems (ADP and/or UKG preferred)',
      'Strong employee-relations, conflict-resolution, and confidentiality',
      'Bachelor’s in HR or related field preferred; HS diploma/GED required',
    ],
    createdAt: new Date('2026-08-25T13:28:00.000Z').toISOString(),
  },
  {
    id: 'cad-designer-montreal',
    ref: 'CG-2026-031',
    discipline: 'corporate',
    title: 'Designer — Storage Systems (CAD)',
    location: 'South Shore Montreal, QC',
    type: 'Full-time · Remote (onsite training) · Permanent',
    salary: '$58,000 - $75,000 CAD',
    summary:
      'Produce 2D CAD warehouse and storage-system layouts from concept through installation for an industrial storage-solutions manufacturer. Owns drawings, bills of materials, costing, and stakeholder coordination. Bilingual French/English required (French-first).',
    description: `Reporting to the Design Manager, the Designer works on storage-system designs from concept through installation and certification. The role involves constant communication with customers, vendors, installers, and internal teams (engineering, sales, manufacturing).

**Location & schedule**

Primarily remote/work-from-home after an initial onsite training period (~1-2 months) at the local Montreal-area office. Occasional travel to South Shore site meetings as needed. Candidates should be local to the Montreal area.

**What you'll be doing**

- Interpret customer requirements and convert them into storage-system design proposals that optimize warehouse space
- Prepare complete, accurate CAD drawings (presentation, installation, permit/PSR, and fabrication) in AutoCAD to company and engineering standards
- Prepare detailed bills of materials and project costing; source approved suppliers and obtain valid BOMs
- Coordinate purchase orders, material orders, and supplier quotations
- Manage projects start to finish with strong follow-up across stakeholders
- Act as the design SME during installation, resolving technical issues onsite with the sales rep or project manager
- Support peer reviews and occasional site evaluations and measurements

**What we're looking for**

- Post-secondary technical education (DEP/DEC, degree, or diploma) in industrial drafting, mechanical engineering technology, civil, structural, or architecture
- 2-5 years of 2D CAD experience (AutoCAD or equivalent), ideally in an industrial or manufacturing environment
- Combined drafting and project-coordination experience is a strong asset
- Strong organization, time management, and follow-up; comfortable with frequent revisions
- Bilingual French and English required — strong command of French (the majority of work is in French)
- Knowledge of pallet racking, warehouse layout, material flow, and load capacities is a major asset (no P.Eng required — engineers stamp the drawings)

**Compensation & benefits**

- $58,000 - $75,000 CAD (commensurate with experience)
- Remote after the initial onsite training period
- Permanent, full-time`,
    responsibilities: [
      'Convert customer requirements into optimized storage-system design proposals',
      'Prepare presentation, installation, permit/PSR, and fabrication drawings in AutoCAD',
      'Build detailed bills of materials and project costing; source approved suppliers',
      'Coordinate purchase orders, material orders, and supplier quotations',
      'Manage projects start to finish with strong stakeholder follow-up',
      'Act as the design SME during installation and resolve onsite technical issues',
    ],
    requirements: [
      'Post-secondary technical education in drafting, mechanical/civil/structural tech, or architecture',
      '2-5 years of 2D CAD (AutoCAD or equivalent), ideally industrial/manufacturing',
      'Bilingual French and English — strong French command required',
      'Strong organization, time management, and follow-up across stakeholders',
      'Knowledge of pallet racking, warehouse layout, and material flow is a major asset',
    ],
    createdAt: new Date('2026-08-23T15:42:00.000Z').toISOString(),
  },
  {
    id: 'it-account-exec-gta',
    ref: 'CG-2026-009',
    discipline: 'corporate',
    title: 'Account Executive — IT Infrastructure (Reseller)',
    location: 'Mississauga, ON',
    type: 'Full-time · Hybrid',
    salary: '$100,000 - $120,000 base + variable',
    summary:
      'Outside IT infrastructure sales for a Canadian reseller expanding its Ontario presence. Three openings: two in the GTA and one covering Northern Ontario (Barrie / Sudbury / Sault Ste. Marie / Timmins).',
    description: `Outside sales role on a growing Ontario team. Three openings: two GTA-based, one covering Northern Ontario (local to Barrie / Sudbury / Sault Ste. Marie / Timmins preferred). Hybrid — Tuesday to Thursday in office, flexible based on territory and ramp-up.

**What you'll be doing**

- Sell IT infrastructure: cloud, data centre, security, networking, Microsoft, Dell server/storage
- Manage existing accounts and drive new business across private and public sector verticals (legal, manufacturing, healthcare, municipal)
- Lead RFP-driven and consultative solution sales; transaction sizes from ~$20K services through multi-million-dollar contracts
- Build deep partner relationships (Cisco, Dell, Microsoft, Arctic Wolf, and others)
- Bring and grow your own book; reps can retain unassigned existing accounts they bring

**What we're looking for**

- 5+ years of IT sales experience in the GTA (or Northern Ontario, for that territory)
- Reseller / VAR background — not OEM direct
- Strong track record of self-built deals, not just RFP responses
- Existing book of business and trusted customer relationships
- Consultative, entrepreneurial, comfortable with long sales cycles and RFP processes

**Compensation & benefits**

- $100,000 - $120,000 base (flexible for strong performers and bridging existing comp)
- Variable comp tied to gross margin: 10% to first 50% of $500K target, 15% to next 50%, 20% above target
- Signing bonus available for the right candidate
- RRSP matching after one year
- Health and dental after three months
- Car allowance negotiable`,
    responsibilities: [
      'Sell IT infrastructure: cloud, data centre, security, networking, Microsoft, Dell server/storage',
      'Drive new business across private and public sector verticals (legal, manufacturing, healthcare, municipal)',
      'Lead RFP-driven and consultative solution sales',
      'Build and maintain partner relationships (Cisco, Dell, Microsoft, Arctic Wolf, others)',
      'Grow your own book of business and retain unassigned accounts you bring',
    ],
    requirements: [
      '5+ years of IT sales experience in the GTA (or Northern Ontario for that territory)',
      'Reseller / VAR background — not OEM direct',
      'Track record of self-built deals, not only RFP responses',
      'Existing book of business and trusted customer relationships',
      'Consultative, entrepreneurial selling style; comfortable with long sales cycles',
    ],
    createdAt: new Date('2026-08-17T13:24:00.000Z').toISOString(),
  },
  {
    id: 'bilingual-hr-admin-lachine',
    ref: 'CG-2026-008',
    discipline: 'corporate',
    title: 'Bilingual HR Administrator & Compliance Coordinator',
    location: 'Lachine, QC',
    type: 'Full-time · Onsite · Permanent',
    salary: '$60,000 - $65,000 CAD',
    summary:
      'HR administration and compliance support across Canada and the US for an established logistics organization. Owns HR data in D365, internal SharePoint content, onboarding/offboarding, and H&S compliance tracking. Bilingual French/English required.',
    description: `Provides day-to-day HR administration and compliance support across Canada and the United States. Reports to the HR Manager. Ensures HR activities are accurate, consistent, and executed on time across North American locations.

**What you'll be doing**

- HR administration and compliance support across Canada and the US; consistent application of HR procedures
- Maintain and update employee data in Dynamics 365 (D365); support reporting, audits, and compliance documentation
- Prepare and maintain HR documentation: hiring, terminations, employee letters, SOPs; filing and version control
- Coordinate onboarding and offboarding using established checklists; follow up on completion, update records, coordinate system access
- Own HR content on internal SharePoint sites; maintain accuracy and coordinate company-wide updates
- Support the review, updating, tracking, and communication of HR policies
- Support administrative and compliance activities for Health & Safety across all North American locations; track mandatory training and maintain records
- Provide admin support for HR projects and process updates as assigned

**What we're looking for**

- HR education
- Minimum 1 year of HR administration or coordinator-level experience
- Bilingual French and English — required
- Highly organized; able to meet tight deadlines
- Strong communication and active listening skills
- Comfortable using a variety of systems and platforms (D365 and SharePoint experience an asset)
- Resourceful and flexible; thrives in dynamic environments

**Compensation & benefits**

- $60,000 - $65,000 CAD
- Health, dental, and vision coverage (after 3 months)
- Fitness reimbursement program
- 2 weeks vacation
- Flexible start time (7, 8, or 9am)
- Equal opportunity employer`,
    responsibilities: [
      'Provide HR administration and compliance support across Canada and the US',
      'Maintain and update employee data in Dynamics 365',
      'Prepare and maintain HR documentation (hiring, terminations, employee letters, SOPs)',
      'Coordinate onboarding and offboarding using established checklists',
      'Own HR content on internal SharePoint sites and coordinate company-wide updates',
      'Support review, updating, tracking, and communication of HR policies',
      'Support H&S administrative and compliance activities across all North American locations',
      'Provide admin support for HR projects and process updates as assigned',
    ],
    requirements: [
      'HR education',
      'Minimum 1 year of HR administration or coordinator-level experience',
      'Bilingual French and English — required',
      'Strong organizational skills and ability to meet tight deadlines',
      'Comfortable with a variety of systems and platforms (D365 and SharePoint an asset)',
    ],
    createdAt: new Date('2026-08-16T14:31:00.000Z').toISOString(),
  },
  {
    id: 'hs-compliance-manager-us',
    ref: 'CG-2026-007',
    discipline: 'corporate',
    title: 'Health, Safety & Compliance Manager (U.S. Region)',
    location: 'Carlisle, PA or Columbus, OH',
    type: 'Full-time · Onsite · 30% travel',
    salary: '$100,000 - $125,000',
    summary:
      'Newly created, single-contributor role owning health, safety, and regulatory compliance across a multi-site U.S. warehousing and distribution network. Standardizes safety programs while allowing site-specific adaptations; Cal-OSHA experience required for the California site. Open to candidates in Carlisle, PA or Columbus, OH.',
    description: `A newly created Health, Safety & Compliance Manager role owning safety and regulatory compliance across a U.S. network of warehousing, packaging, and distribution sites. Reports to the VP / regional business leader. This is a manager role with no direct reports — the central SME and point of contact for all sites, working through on-site safety champions and partnering with each site's GM, who owns day-to-day safety.

**Locations & travel**

Fully onsite, based in Carlisle, PA or Columbus, OH. Approximately 30% travel for quarterly site visits across the network, with multi-week stints during new-site start-ups. The network spans multiple states including a California site — Cal-OSHA experience is essential.

**What you'll own**

- Design, implement, and continuously improve safety programs across all U.S. sites, allowing for site-specific adaptations
- Ensure compliance with OSHA / Cal-OSHA, DOT, EPA, and applicable federal, state, and local regulations
- Lead site audits, inspections, and compliance reviews; drive corrective action to closure
- Oversee incident investigations, root-cause analysis, and corrective-action implementation
- Develop SOPs, training programs, and safety communications; standardize onboarding safety training
- Conduct risk assessments, job hazard analyses, and ergonomic evaluations
- Serve as the primary safety advisor to operations, HR, engineering, and senior leadership
- Support new-site launches, equipment installs, and process changes with safety expertise
- Track and analyze safety metrics to drive continuous improvement
- Coach and guide site-level safety coordinators / champions

**What we're looking for**

- 5+ years of safety leadership in warehousing, packaging, distribution, or manufacturing
- Experience managing safety programs across multiple locations
- Strong knowledge of OSHA / Cal-OSHA regulations and industry best practices (Cal-OSHA experience required)
- Familiarity with EPA and hazardous-materials regulations
- Demonstrated ability to conduct investigations, risk assessments, and compliance audits
- Bachelor's in Occupational Safety, Environmental Health, Industrial Engineering, or related field (or equivalent experience)
- Excellent communication, facilitation, and relationship-building; able to influence without authority

**Preferred**

- CSP, ASP, CHMM, or OSHA 30/50 certifications
- Experience with automated warehousing / material-handling equipment or packaging lines
- Experience implementing safety management systems (SMS) or continuous-improvement frameworks

**Compensation & benefits**

- $100,000 - $125,000 (no bonus)
- Travel expenses fully covered
- 401(k) match (dollar-for-dollar on the first 3%, 50% on the next 2%)
- 3 weeks PTO
- Benefits effective the first of the month ~30 days after start`,
    responsibilities: [
      'Design, implement, and improve safety programs across all U.S. sites',
      'Ensure compliance with OSHA/Cal-OSHA, DOT, EPA, and federal/state/local regulations',
      'Lead site audits, inspections, and compliance reviews with corrective action to closure',
      'Oversee incident investigations, root-cause analysis, and corrective action',
      'Develop SOPs, training programs, and standardized onboarding safety training',
      'Conduct risk assessments, job hazard analyses, and ergonomic evaluations',
      'Serve as primary safety advisor to operations, HR, engineering, and leadership',
      'Support new-site launches and coach site-level safety champions',
    ],
    requirements: [
      '5+ years of safety leadership in warehousing, packaging, distribution, or manufacturing',
      'Experience managing safety programs across multiple locations',
      'Strong OSHA/Cal-OSHA knowledge — Cal-OSHA experience required',
      'Familiarity with EPA and hazardous-materials regulations',
      'Bachelor’s in Occupational Safety, Environmental Health, or related field (or equivalent)',
      'CSP, ASP, CHMM, or OSHA 30/50 certifications preferred',
    ],
    createdAt: new Date('2026-08-15T15:38:00.000Z').toISOString(),
  },
  {
    id: 'bilingual-hr-specialist-lachine',
    ref: 'CG-2026-006',
    discipline: 'corporate',
    title: 'Bilingual HR Recruitment & Operations Specialist',
    location: 'Lachine, QC',
    type: 'Full-time · Onsite',
    salary: '$80,000 - $90,000 CAD',
    summary:
      'Joins the North American HR team of a global freight forwarding and logistics organization. Owns junior and operational recruitment, day-to-day HR support across Canada and the US, and process-improvement initiatives. Bilingual French/English required.',
    description: `Joining the North American HR team of a global freight forwarding and logistics organization based in Lachine, QC. Supports both Canadian and US operations with strong exposure across recruitment, employee relations, HR operations, and process improvement.

**What you'll be doing**

- Manage full-cycle recruitment for junior and operational positions: postings, resume screening, interviews, reference/background checks, offer coordination
- Run onboarding, orientation, and offboarding
- Provide day-to-day HR support to managers and employees across Canada and the US
- Assist with performance management, progressive discipline, investigations, and employee relations
- Support HR reporting and compliance: WSIB, CNESST, workplace accommodations, leaves of absence, and incidents
- Support annual performance reviews, service awards, and HR communications
- Contribute to HR projects and continuous improvement work across office and warehouse operations
- Identify opportunities to improve HR processes through automation, technology, and AI-driven efficiencies

**What we're looking for**

- Bachelor's degree in Human Resources, Industrial Relations, or related field
- 1-3 years of recruitment and/or HR experience
- Bilingual in English and French (written and verbal) — required
- Strong organizational and multitasking skills with high attention to detail
- Professional, adaptable, eager to learn in a fast-paced environment
- General knowledge of Canadian and/or US employment legislation is an asset

**Compensation & benefits**

- $80,000 - $90,000 CAD
- Health and dental benefits
- Tuition reimbursement
- Flexible schedule
- On-site parking
- Paid time off
- Full-time, onsite in Lachine`,
    responsibilities: [
      'Manage full-cycle recruitment for junior and operational positions',
      'Run onboarding, orientation, and offboarding',
      'Provide day-to-day HR support to managers and employees in Canada and the US',
      'Assist with performance management, progressive discipline, investigations, and ER matters',
      'Support WSIB, CNESST, workplace accommodations, leaves, and incident reporting',
      'Support annual performance reviews, service awards, and HR communications',
      'Contribute to HR projects and continuous improvement initiatives',
      'Identify HR process improvements through automation, technology, and AI tools',
    ],
    requirements: [
      "Bachelor's degree in Human Resources, Industrial Relations, or related field",
      '1-3 years of recruitment and/or HR experience',
      'Bilingual in English and French (written and verbal) — required',
      'Strong organizational and multitasking skills, high attention to detail',
      'General knowledge of Canadian and/or US employment legislation is an asset',
    ],
    createdAt: new Date('2026-08-14T16:45:00.000Z').toISOString(),
  },
  {
    id: 'hr-coordinator-brantford',
    ref: 'CG-2026-005',
    discipline: 'corporate',
    title: 'Human Resources Coordinator',
    location: 'Brantford, ON',
    type: 'Full-time · Onsite',
    salary: '$58,000 - $60,000 CAD',
    summary:
      'HR Coordinator for an established Canadian manufacturing site. Broad exposure across recruitment, employee relations, onboarding, payroll support, and engagement. Reports to the Senior Manager of HR; partners closely with the onsite HRBP.',
    description: `An established Canadian manufacturing organization is adding an HR Coordinator to support its Brantford plant. Reports to the Senior Manager of HR and partners with the onsite HRBP. Supports both hourly and salaried employees in a fast-paced plant environment. Strong fit for someone continuing to build a career in HR with broad operational exposure.

**What you'll be doing**

- Support full-cycle recruitment: resume review, interview coordination, onboarding admin, background checks, agency communication
- Run onboarding and orientation for new hires
- Serve as a point of contact for employees and supervisors on HR policies and day-to-day questions
- Support attendance tracking, weekly payroll audits, and reporting
- Assist with employee relations, documentation, and disciplinary administration under HR leadership
- Maintain HR files, records, employee documentation, and reporting databases
- Coordinate service awards, engagement initiatives, training, and social events
- Support benefits administration and third-party provider communication
- Support compliance administration, audits, and workplace documentation

**What we're looking for**

- Diploma or degree in HR, Business, or related field
- 1-3 years of HR experience, ideally in manufacturing, industrial, warehousing, or production
- Strong organizational skills; comfortable juggling priorities in a fast-paced setting
- Comfortable interacting with employees and leadership at all levels
- Professional, approachable, highly discreet with sensitive information
- HRIS and timekeeping system familiarity (ADP Workforce Now is an asset)
- CHRP designation (or working toward it) is an asset

**Compensation & benefits**

- $58,000 - $60,000 CAD
- Health and dental benefits
- Company pension program
- Paid time off
- On-site parking
- Full-time, onsite, Monday to Friday`,
    responsibilities: [
      'Support full-cycle recruitment: resume review, interview coordination, onboarding, background checks',
      'Run onboarding and orientation for new hires',
      'Be the point of contact for employees and supervisors on HR policies and day-to-day questions',
      'Support attendance tracking, weekly payroll audits, and reporting',
      'Assist with employee relations, documentation, and disciplinary administration',
      'Maintain HR files, records, documentation, and reporting databases',
      'Coordinate service awards, engagement initiatives, training, and social events',
      'Support benefits administration and third-party provider communication',
      'Support compliance administration, audits, and workplace documentation',
    ],
    requirements: [
      'Diploma or degree in HR, Business, or related field',
      '1-3 years of HR experience (manufacturing or industrial environment preferred)',
      'Strong organizational skills and ability to manage multiple priorities',
      'Professional, approachable, discreet with sensitive information',
      'HRIS / timekeeping familiarity (ADP Workforce Now is an asset)',
      'CHRP designation or working toward it is an asset',
    ],
    createdAt: new Date('2026-08-13T09:52:00.000Z').toISOString(),
  },
  {
    id: 'hr-ops-manager-mississauga',
    ref: 'CG-2026-004',
    discipline: 'corporate',
    title: 'HR Operations Manager',
    location: 'Mississauga, ON',
    type: 'Full-time · Permanent',
    salary: '$85,000 - $90,000 + 10-15% bonus + 3% DPSP match',
    summary:
      'New HR leadership seat reporting to the CHRO of a growing supply chain / transportation organization. Owns employee relations, benefits administration, HRIS, and HR reporting across a ~250-person workforce.',
    description: `Reports to the CHRO. This is a newly-created HR leadership seat for an established supply chain and transportation organization that has never previously had a functional HR manager — strong opportunity to build out the function. The role covers employee relations, benefits administration (US + Canada), HRIS ownership, and HR reporting. Workforce is approximately 250 across office, drivers, and agency staff.

**What you'll own**

- Employee relations strategy: trust, accountability, retention, and day-to-day investigations
- Functional lead on employee relations matters; documenting and supporting leaders through corrective action
- Manage the US and Canadian benefits programs and work with partners on improvements
- HRIS and talent management system ownership; partner across the business to improve them
- Regular and ad-hoc HR reporting and dashboards for leadership
- Annual budgeting headcount template and ongoing budget-to-actual review with Finance
- Vendor management for HR partnerships
- Lead the company social committee and contribute to other HR committees as time permits

**What we're looking for**

- 2+ years in the supply chain, transportation, warehouse, distribution, or logistics industry (blue-collar environment experience preferred)
- HRIS experience required
- Strong working knowledge of employment law: Canada Labour Code and provincial standards
- Bachelor's degree or equivalent; working toward formal HR accreditation
- Excellent organizational, analytical, and communication skills
- Comfortable handling confidential information
- Proficient with Microsoft Office and able to learn new HR systems quickly

**Compensation & benefits**

- $85,000 - $90,000 base
- 10-15% bonus depending on experience
- 3% DPSP matching
- Equal opportunity employer

**Reporting & team**

Reports to the CHRO. No direct reports; works closely with the HR Coordinator and other HR team members.`,
    responsibilities: [
      'Lead employee relations strategy and act as the functional lead on day-to-day ER matters',
      'Manage US and Canadian benefits programs and partner on plan improvements',
      'Own HRIS and talent management systems; identify and drive improvements',
      'Provide regular HR reports and ad-hoc dashboards to leadership',
      'Prepare annual budgeting headcount templates and review budget-to-actual with Finance',
      'Manage HR vendor relationships',
      'Support investigations and ensure they are well-documented and timely',
      'Lead the company social committee and contribute to other HR committees',
    ],
    requirements: [
      '2+ years in supply chain, transportation, warehouse, distribution, or logistics',
      'Blue-collar / operational environment experience preferred',
      'HRIS experience required',
      'Working knowledge of CLC and provincial employment standards',
      "Bachelor's degree or equivalent; working toward formal HR accreditation",
      'Strong analytical, organizational, and communication skills',
      'Ability to handle confidential information with discretion',
    ],
    createdAt: new Date('2026-08-12T10:59:00.000Z').toISOString(),
  },
  {
    id: 'sales-coordinator-hamilton',
    ref: 'CG-2026-003',
    discipline: 'corporate',
    title: 'Sales Coordinator',
    location: 'Hamilton, ON',
    type: 'Full-time · Onsite',
    salary: '$55,000 - $65,000 CAD',
    summary:
      'Coordinator role supporting the sales team of an established organization. Manages pipeline data, CRM, proposals, and client communication end-to-end.',
    description: `Working with an established and growing organization. The Sales Coordinator joins the sales team to support pipeline management, client communication, and deal coordination across a high-volume slate of active opportunities. Strong long-term growth and mentorship environment.

**What you'll be doing**

- Support the sales team across the full cycle, from lead intake to close
- Maintain CRM data, pipeline hygiene, and sales reporting
- Prepare quotes, proposals, and contract documentation
- Serve as a point of contact between clients, sales reps, and internal teams
- Track opportunities, milestones, and follow-ups in CRM and Excel
- Coordinate meetings, demos, and client communications
- Support order processing and hand-off to delivery teams
- Handle high volumes of email, phone, and Teams communication

**What we're looking for**

- Experience in sales support, inside sales, or coordination (B2B an asset)
- Strong organizational and multitasking skills; able to manage competing priorities
- High attention to detail and problem-solving ability
- Professional written and verbal communication
- Customer-focused, proactive mindset
- Comfortable with CRM tools in a fast-paced, team-oriented environment

**Compensation & benefits**

- $55,000 - $65,000 CAD
- Medical, dental, vision, disability, and life insurance
- Paid vacation plus additional personal time
- On-site parking
- Training, mentorship, and long-term growth opportunities
- Full-time, permanent, onsite in Hamilton`,
    responsibilities: [
      'Support the sales team across the full cycle, from lead intake to close',
      'Maintain CRM data, pipeline hygiene, and sales reporting',
      'Prepare quotes, proposals, and contract documentation',
      'Serve as a point of contact between clients, sales reps, and internal teams',
      'Track opportunities, milestones, and follow-ups in CRM and Excel',
      'Coordinate meetings, demos, and client communications',
      'Support order processing and hand-off to delivery teams',
    ],
    requirements: [
      'Experience in sales support, inside sales, or coordination (B2B an asset)',
      'Strong organizational and multitasking skills',
      'High attention to detail and problem-solving ability',
      'Professional written and verbal communication',
      'Customer-focused, proactive mindset',
      'Comfortable with CRM tools in a fast-paced, team-oriented environment',
    ],
    createdAt: new Date('2026-08-11T11:06:00.000Z').toISOString(),
  },
  {
    id: 'ap-specialist-sarnia',
    ref: 'CG-2026-002',
    discipline: 'corporate',
    title: 'Accounts Payable Specialist',
    location: 'Sarnia, ON',
    type: 'Full-time · Onsite',
    salary: '$50,000 - $60,000 CAD',
    summary:
      'Full-cycle accounts payable supporting the accounting team — invoice processing, payment runs, and vendor reconciliation. Open to candidates in Sarnia, Windsor, or Mississauga.',
    description: `Reporting to the Accounting Manager. The Accounts Payable Specialist handles full-cycle AP — verifying and coding invoices, entering them into the accounting system, processing payment runs, and reconciling vendor statements. The role coordinates with vendors and works closely with the internal finance and procurement teams.

**Locations**

Open to candidates in Sarnia (preferred), Windsor, or Mississauga, ON. Full-time onsite, Monday to Friday, day shift.

**What you'll do**

- Verify, code, and enter vendor invoices into the accounting system
- Process weekly payment runs (EFT, cheque, wire) and resolve discrepancies
- Reconcile vendor statements and maintain accurate AP records
- Manage expense reports and corporate card reconciliations
- Support month-end close, accruals, and AP reporting
- Coordinate with vendors and internal finance/procurement teams

**What we're looking for**

- Minimum 1 year of accounts payable or accounting experience
- Working knowledge of full-cycle AP and general accounting
- Experience with an ERP/accounting system (Sage, Dynamics, NetSuite)
- Strong data entry, accuracy, and attention to detail
- Proficiency with Excel
- Candidates must be based in Canada

**Compensation & benefits**

- $50,000 - $60,000 CAD
- Comprehensive health and dental
- Equal opportunity employer`,
    responsibilities: [
      'Verify, code, and enter vendor invoices into the accounting system',
      'Process weekly payment runs (EFT, cheque, wire) and resolve discrepancies',
      'Reconcile vendor statements and maintain accurate AP records',
      'Manage expense reports and corporate card reconciliations',
      'Support month-end close, accruals, and AP reporting',
      'Coordinate with vendors and internal finance/procurement teams',
    ],
    requirements: [
      'Minimum 1 year of accounts payable or accounting experience',
      'Working knowledge of full-cycle AP and general accounting',
      'Experience with an ERP/accounting system (Sage, Dynamics, NetSuite)',
      'Strong data entry, accuracy, and attention to detail',
      'Proficiency with Excel',
      'Based in Canada — Sarnia, Windsor, or Mississauga preferred',
    ],
    createdAt: new Date('2026-08-10T12:13:00.000Z').toISOString(),
  },
  {
    id: 'lrm-monroe',
    ref: 'CG-2026-001',
    discipline: 'corporate',
    title: 'Labor Relations Manager',
    location: 'Monroe, OH',
    type: 'Full-time',
    salary: '$120,000 - $140,000 + up to 10% bonus',
    summary:
      'Sole HR and labor relations leader for a single unionized site. Manages a team of three onsite HR reps and serves as the SME for collective bargaining, grievances, and NLRA compliance.',
    description: `Sole HR and labor relations leader for a single unionized site in Monroe, OH. Onsite five days a week, managing three HR representatives and acting as the organization's primary expert on labor relations.

**What you'll own**

- Day-to-day HR leadership for the site: employee relations, performance management, investigations, policy
- Full grievance lifecycle from intake through arbitration, including evidence prep and collaboration with legal counsel
- Collective bargaining support: research, costing, proposal development, ratification
- Interpretation and consistent administration of the collective agreement
- Compliance across NLRA, FLSA, Title VII, ADA, FMLA, and related state law
- Coaching site leaders on labor relations best practices and union interactions

**What we're looking for**

- 7-10 years of progressive HR experience with significant labor relations responsibility
- Proven experience in unionized environments, including grievance handling and collective bargaining
- Strong working knowledge of U.S. labor and employment law
- Teamsters experience a strong asset
- Bachelor's in HR, Industrial/Labor Relations, Business, or related field
- PHR, SPHR, SHRM-CP, or SHRM-SCP preferred
- Manufacturing, logistics, healthcare, or utilities background is an asset

**Compensation & benefits**

- $120,000 - $140,000 base + up to 10% bonus
- Full benefits and 401(k) matching
- 3 weeks PTO
- Onsite, 5 days a week
- Occasional travel for bargaining sessions and hearings`,
    responsibilities: [
      'Lead all HR operations for the site, managing 3 onsite HR representatives',
      'Serve as SME for collective agreement interpretation and administration',
      'Manage the full grievance process from intake through arbitration',
      'Support collective bargaining: research, costing, proposal development, negotiations',
      'Investigate complex employee relations matters and advise on corrective action',
      'Build and maintain constructive relationships with union leaders and stewards',
      'Ensure compliance with NLRA, FLSA, Title VII, ADA, and FMLA',
      'Coach site leaders on labor relations best practices and union interactions',
    ],
    requirements: [
      "Bachelor's in HR, Industrial/Labor Relations, Business, or related field",
      '7-10 years of progressive HR experience with significant labor relations responsibility',
      'Proven experience in unionized environments, including grievance handling and collective bargaining',
      'Strong working knowledge of U.S. labor and employment law',
      'Teamsters experience a strong asset',
      'PHR, SPHR, SHRM-CP, or SHRM-SCP preferred',
    ],
    createdAt: new Date('2026-08-09T13:20:00.000Z').toISOString(),
  },
  {
    id: 'controller-calgary',
    ref: 'CG-2026-010',
    discipline: 'corporate',
    title: 'Controller',
    location: 'Calgary, AB',
    type: 'Full-time · Hybrid',
    salary: '$110,000 - $130,000 CAD',
    summary:
      'Lead the accounting function for a growing Alberta organization — full-cycle accounting, month-end close, and financial reporting.',
    description: `An established and growing Calgary organization is adding a Controller to lead its accounting function. Reports to the VP of Finance and partners closely with operations leadership. Owns the full accounting cycle, financial reporting, and the systems and controls behind them.

**What you'll own**

- Full-cycle accounting and a timely, accurate month-end close
- Monthly financial statements and management reporting packages
- Budgeting, forecasting, and cash-flow management
- Internal controls, accounting policies, and process improvement
- The annual external audit and relationships with auditors and tax advisors
- Mentoring and developing a small accounting team

**What we're looking for**

- CPA designation with 5+ years of progressive accounting experience
- Strong technical knowledge of ASPE/IFRS and internal controls
- Proven experience owning month-end close in a mid-sized organization
- Advanced Excel; experience with a mid-market ERP
- High attention to detail and a continuous-improvement mindset
- Clear communicator able to partner across departments

**Compensation & benefits**

- $110,000 - $130,000 CAD
- Performance bonus
- Health, dental, and vision coverage
- RRSP matching
- Hybrid schedule (3 days in office)`,
    responsibilities: [
      'Own full-cycle accounting and a timely, accurate month-end close',
      'Prepare monthly financial statements and management reporting packages',
      'Lead budgeting, forecasting, and cash-flow management',
      'Maintain internal controls, accounting policies, and process improvements',
      'Manage the annual external audit and auditor/tax-advisor relationships',
      'Mentor and develop a small accounting team',
    ],
    requirements: [
      'CPA designation with 5+ years of progressive accounting experience',
      'Strong knowledge of ASPE/IFRS and internal controls',
      'Proven experience owning month-end close in a mid-sized organization',
      'Advanced Excel and mid-market ERP experience',
      'High attention to detail and a continuous-improvement mindset',
    ],
    createdAt: new Date('2026-08-02T12:09:00.000Z').toISOString(),
  },
  {
    id: 'director-sales-vancouver',
    ref: 'CG-2026-011',
    discipline: 'corporate',
    title: 'Director of Sales',
    location: 'Vancouver, BC',
    type: 'Full-time · Hybrid',
    salary: '$130,000 - $155,000 CAD',
    summary:
      'Own sales strategy, pipeline, and team leadership for a growing organization across the West Coast and Western Canada.',
    description: `A growing organization is hiring a Director of Sales to own revenue strategy and lead its West Coast sales team. Reports to the VP of Sales / GM and is responsible for pipeline, forecasting, key accounts, and building a high-performing sales organization.

**What you'll own**

- Regional sales strategy, targets, and revenue growth
- Pipeline development, forecasting, and CRM discipline
- Leading, coaching, and developing a team of account executives
- Key account relationships and strategic/enterprise deals
- Go-to-market, pricing, and territory planning with leadership
- Sales process, enablement, and performance metrics

**What we're looking for**

- 8+ years in B2B sales with progressive leadership responsibility
- Proven track record exceeding revenue targets and building pipeline
- Experience hiring, coaching, and leading sales teams
- Strong consultative and enterprise/strategic selling skills
- Excellent forecasting and CRM (e.g., Salesforce) discipline
- Comfortable owning a number in a fast-paced environment

**Compensation & benefits**

- $130,000 - $155,000 CAD base + commission/variable
- Performance bonus
- Extended health, dental, and vision
- RRSP matching
- Hybrid schedule`,
    responsibilities: [
      'Own regional sales strategy, targets, and revenue growth',
      'Drive pipeline development, forecasting, and CRM discipline',
      'Lead, coach, and develop a team of account executives',
      'Own key account relationships and strategic/enterprise deals',
      'Partner with leadership on go-to-market, pricing, and territory planning',
      'Own sales process, enablement, and performance metrics',
    ],
    requirements: [
      '8+ years in B2B sales with progressive leadership responsibility',
      'Proven track record exceeding revenue targets and building pipeline',
      'Experience hiring, coaching, and leading sales teams',
      'Strong consultative and enterprise/strategic selling skills',
      'Excellent forecasting and CRM (e.g., Salesforce) discipline',
    ],
    createdAt: new Date('2026-08-01T13:16:00.000Z').toISOString(),
  },
  {
    id: 'vp-finance-seattle',
    ref: 'CG-2026-012',
    discipline: 'corporate',
    title: 'VP of Finance',
    location: 'Seattle, WA',
    type: 'Full-time · Onsite',
    salary: '$180,000 - $220,000 + bonus',
    summary:
      'Senior finance leadership seat owning FP&A, accounting, and strategic finance for a scaling Pacific Northwest company.',
    description: `A scaling Pacific Northwest company is hiring a VP of Finance to lead FP&A, accounting, and strategic finance. Reports to the CFO and partners with the executive team on planning, performance, and capital allocation.

**What you'll own**

- FP&A, financial reporting, and strategic finance across the business
- Annual planning, forecasting, and long-range financial modeling
- Partnering with the executive team on capital allocation and growth
- Scalable finance processes, systems, and controls
- Board and investor reporting in partnership with the CFO
- Leading and developing the finance and accounting team

**What we're looking for**

- 10+ years of progressive finance leadership experience
- CPA and/or MBA preferred
- Strong FP&A, modeling, and strategic-finance background
- Experience scaling finance functions in growth environments
- Excellent business partnering and communication skills
- Comfortable operating with both detail and executive altitude

**Compensation & benefits**

- $180,000 - $220,000 + bonus
- Equity participation
- Full medical, dental, and vision
- 401(k) with matching
- Hybrid schedule`,
    responsibilities: [
      'Own FP&A, financial reporting, and strategic finance',
      'Lead annual planning, forecasting, and long-range modeling',
      'Partner with the executive team on capital allocation and growth',
      'Build scalable finance processes, systems, and controls',
      'Support board and investor reporting alongside the CFO',
      'Lead and develop the finance and accounting team',
    ],
    requirements: [
      '10+ years of progressive finance leadership experience',
      'CPA and/or MBA preferred',
      'Strong FP&A, modeling, and strategic-finance background',
      'Experience scaling finance functions in growth environments',
      'Excellent business partnering and communication skills',
    ],
    createdAt: new Date('2026-07-31T14:23:00.000Z').toISOString(),
  },
  {
    id: 'hr-business-partner-winnipeg',
    ref: 'CG-2026-013',
    discipline: 'corporate',
    title: 'HR Business Partner',
    location: 'Winnipeg, MB',
    type: 'Full-time · Onsite',
    salary: '$80,000 - $95,000 CAD',
    summary:
      'Partner with business leaders on employee relations, talent, and HR strategy across a Manitoba operation.',
    description: `A Manitoba operation is adding an HR Business Partner to support its leaders and employees. Reports to the HR Manager and acts as the trusted, day-to-day HR partner across employee relations, talent, performance, and engagement.

**What you'll be doing**

- Advise people leaders on employee relations, performance, and engagement
- Support full-cycle talent: recruitment, onboarding, and workforce planning
- Coach managers through performance management and progressive discipline
- Run HR programs (reviews, engagement, recognition) and communications
- Maintain HR records and ensure compliance with employment standards
- Partner on HR projects and continuous-improvement initiatives

**What we're looking for**

- 5+ years as an HRBP or HR generalist with leadership-facing experience
- Working knowledge of Canadian employment legislation
- Strong employee-relations and coaching skills
- Highly organized; able to manage multiple priorities
- Discreet and professional with sensitive information
- CPHR designation (or working toward it) an asset

**Compensation & benefits**

- $80,000 - $95,000 CAD
- Health and dental benefits
- RRSP matching
- Paid time off
- On-site, Monday to Friday`,
    responsibilities: [
      'Advise people leaders on employee relations, performance, and engagement',
      'Support full-cycle talent, onboarding, and workforce planning',
      'Coach managers through performance management and progressive discipline',
      'Run HR programs and communications (reviews, engagement, recognition)',
      'Maintain HR records and ensure compliance with employment standards',
      'Contribute to HR projects and continuous-improvement initiatives',
    ],
    requirements: [
      '5+ years as an HRBP or generalist with leadership-facing experience',
      'Working knowledge of Canadian employment legislation',
      'Strong employee-relations and coaching skills',
      'Highly organized and discreet with sensitive information',
      'CPHR designation (or working toward it) an asset',
    ],
    createdAt: new Date('2026-07-30T15:30:00.000Z').toISOString(),
  },
  {
    id: 'cfo-nyc',
    ref: 'CG-2026-014',
    discipline: 'corporate',
    title: 'Chief Financial Officer',
    location: 'New York, NY',
    type: 'Full-time · Hybrid',
    salary: '$250,000 - $300,000 + equity',
    summary:
      'Executive finance leader to own strategy, capital, and reporting for a high-growth New York organization.',
    description: `A high-growth New York organization is hiring a Chief Financial Officer as its senior-most finance executive. Reports to the CEO and partners with the board on strategy, capital structure, and growth. Leads the entire finance organization.

**What you'll own**

- Financial strategy, capital allocation, and capital structure
- Finance, accounting, FP&A, treasury, and tax across the organization
- Fundraising, investor relations, and board reporting
- Long-range planning, forecasting, and operating performance
- M&A evaluation, diligence, and integration
- Building, scaling, and developing the finance leadership team

**What we're looking for**

- 15+ years of finance leadership, including CFO or VP Finance roles
- CPA and/or MBA
- Experience with fundraising, investor relations, and board reporting
- Track record scaling finance in high-growth companies
- Strong M&A and capital-markets exposure
- Executive presence and a strategic, hands-on operating style

**Compensation & benefits**

- $250,000 - $300,000 + equity
- Executive bonus plan
- Full medical, dental, and vision
- 401(k) with matching
- Hybrid schedule`,
    responsibilities: [
      'Own financial strategy, capital allocation, and capital structure',
      'Lead finance, accounting, FP&A, treasury, and tax across the organization',
      'Drive fundraising, investor relations, and board reporting',
      'Own long-range planning, forecasting, and operating performance',
      'Lead M&A evaluation, diligence, and integration',
      'Build, scale, and develop the finance leadership team',
    ],
    requirements: [
      '15+ years of finance leadership, including CFO or VP Finance roles',
      'CPA and/or MBA',
      'Experience with fundraising, investor relations, and board reporting',
      'Track record scaling finance in high-growth companies',
      'Strong M&A and capital-markets exposure',
    ],
    createdAt: new Date('2026-07-29T16:37:00.000Z').toISOString(),
  },
  {
    id: 'fpa-manager-alpharetta',
    ref: 'CG-2026-015',
    discipline: 'corporate',
    title: 'FP&A Manager',
    location: 'Alpharetta, GA',
    type: 'Full-time · Hybrid',
    salary: '$120,000 - $140,000',
    summary:
      'Own financial planning, budgeting, and analysis for a growing organization in metro Atlanta.',
    description: `A growing organization in metro Atlanta is hiring an FP&A Manager to own its planning and analysis function. Reports to the Director of Finance and partners with operational leaders to drive budgeting, forecasting, and performance.

**What you'll be doing**

- Lead annual budgeting, reforecasting, and the monthly forecast cycle
- Own variance analysis and management reporting against plan
- Build and maintain financial models, dashboards, and KPIs
- Partner with department leaders on their budgets and performance
- Support capital planning, ROI analysis, and ad-hoc decision support
- Improve planning processes, tools, and reporting automation

**What we're looking for**

- 6+ years in FP&A or corporate finance
- Advanced Excel and financial-modeling skills
- Experience with BI tools (Power BI, Tableau) and ERP data
- Strong business partnering and communication skills
- Detail-oriented with the ability to tell the story behind the numbers
- CPA/CFA/MBA preferred

**Compensation & benefits**

- $120,000 - $140,000
- Annual bonus
- Medical, dental, and vision
- 401(k) with matching
- Hybrid schedule`,
    responsibilities: [
      'Lead annual budgeting, reforecasting, and the monthly forecast cycle',
      'Own variance analysis and management reporting against plan',
      'Build and maintain financial models, dashboards, and KPIs',
      'Partner with department leaders on budgets and performance',
      'Support capital planning, ROI analysis, and decision support',
      'Improve planning processes, tools, and reporting automation',
    ],
    requirements: [
      '6+ years in FP&A or corporate finance',
      'Advanced Excel and financial-modeling skills',
      'Experience with BI tools (Power BI, Tableau) and ERP data',
      'Strong business partnering and communication skills',
      'CPA/CFA/MBA preferred',
    ],
    createdAt: new Date('2026-07-28T09:44:00.000Z').toISOString(),
  },
  {
    id: 'director-hr-tampa',
    ref: 'CG-2026-016',
    discipline: 'corporate',
    title: 'Director of Human Resources',
    location: 'Tampa, FL',
    type: 'Full-time · Onsite',
    salary: '$130,000 - $150,000',
    summary:
      'Lead the HR function — talent, employee relations, total rewards, and culture — for a Florida-based organization.',
    description: `A Florida-based organization is hiring a Director of Human Resources to lead its people function. Reports to the COO/President and owns HR strategy and operations across talent, employee relations, total rewards, and culture.

**What you'll own**

- HR strategy and operations across the organization
- Full-cycle talent acquisition, onboarding, and workforce planning
- Employee relations, investigations, and performance management
- Total rewards: compensation, benefits, and recognition programs
- HR compliance, policy, and HRIS ownership
- Building, developing, and leading the HR team

**What we're looking for**

- 10+ years of progressive HR experience, including leadership
- Strong knowledge of US federal and state employment law
- Proven experience building HR programs and teams
- Strong employee-relations and business-partnering skills
- Comfortable operating both strategically and hands-on
- SHRM-CP/SHRM-SCP or PHR/SPHR preferred

**Compensation & benefits**

- $130,000 - $150,000
- Annual bonus
- Medical, dental, and vision
- 401(k) with matching
- On-site`,
    responsibilities: [
      'Own HR strategy and operations across the organization',
      'Lead full-cycle talent acquisition, onboarding, and workforce planning',
      'Manage employee relations, investigations, and performance management',
      'Own total rewards: compensation, benefits, and recognition programs',
      'Ensure HR compliance and own policy and HRIS',
      'Build, develop, and lead the HR team',
    ],
    requirements: [
      '10+ years of progressive HR experience, including leadership',
      'Strong knowledge of US federal and state employment law',
      'Proven experience building HR programs and teams',
      'Strong employee-relations and business-partnering skills',
      'SHRM-CP/SHRM-SCP or PHR/SPHR preferred',
    ],
    createdAt: new Date('2026-07-27T10:51:00.000Z').toISOString(),
  },
  {
    id: 'regional-sales-manager-chattanooga',
    ref: 'CG-2026-017',
    discipline: 'corporate',
    title: 'Regional Sales Manager',
    location: 'Chattanooga, TN',
    type: 'Full-time · Onsite',
    salary: '$95,000 - $115,000',
    summary:
      'Drive regional revenue, manage key accounts, and develop new business across the Southeast for a growing organization.',
    description: `A growing organization is hiring a Regional Sales Manager to drive revenue across the Southeast from its Chattanooga base. Reports to the Director of Sales and owns the regional pipeline, key accounts, and new-business development.

**What you'll be doing**

- Own the regional sales target and drive new-business development
- Manage and grow a portfolio of key accounts
- Build and maintain a healthy pipeline with disciplined CRM use
- Run the full sales cycle from prospecting through close
- Partner with marketing and operations on territory and delivery
- Provide accurate forecasting and reporting to leadership

**What we're looking for**

- 5+ years of B2B sales experience with a track record of hitting quota
- Experience managing key accounts and developing new business
- Strong consultative selling and negotiation skills
- Disciplined pipeline management and CRM (e.g., Salesforce) use
- Self-motivated, hands-on, and comfortable owning a number
- Willingness to travel within the region

**Compensation & benefits**

- $95,000 - $115,000 base + commission
- Annual bonus
- Medical, dental, and vision
- 401(k) with matching
- Onsite + regional travel`,
    responsibilities: [
      'Own the regional sales target and drive new-business development',
      'Manage and grow a portfolio of key accounts',
      'Build and maintain a healthy pipeline with disciplined CRM use',
      'Run the full sales cycle from prospecting through close',
      'Partner with marketing and operations on territory and delivery',
      'Provide accurate forecasting and reporting to leadership',
    ],
    requirements: [
      '5+ years of B2B sales experience with a track record of hitting quota',
      'Experience managing key accounts and developing new business',
      'Strong consultative selling and negotiation skills',
      'Disciplined pipeline management and CRM (e.g., Salesforce) use',
      'Willingness to travel within the region',
    ],
    createdAt: new Date('2026-07-26T11:58:00.000Z').toISOString(),
  },
  {
    id: 'finance-manager-buffalo',
    ref: 'CG-2026-018',
    discipline: 'corporate',
    title: 'Finance Manager',
    location: 'Buffalo, NY',
    type: 'Full-time · Hybrid',
    salary: '$100,000 - $120,000',
    summary:
      'Own accounting operations, reporting, and analysis for an established organization in Western New York.',
    description: `An established Western New York organization is hiring a Finance Manager to lead day-to-day finance and accounting operations, reporting, and analysis. Reports to the Controller / VP Finance.

**What you'll be doing**

- Manage month-end close, journal entries, and reconciliations
- Prepare monthly financial statements and management reporting
- Support budgeting, forecasting, and financial analysis
- Oversee AP/AR, billing, and cash management
- Maintain internal controls and support the annual audit
- Supervise and develop a small accounting team

**What we're looking for**

- 6+ years of progressive accounting/finance experience
- Strong US GAAP and financial-reporting knowledge
- Experience managing month-end close and a small team
- Advanced Excel; ERP experience (e.g., NetSuite, Sage, Dynamics)
- Detail-oriented, organized, and deadline-driven
- CPA preferred

**Compensation & benefits**

- $100,000 - $120,000
- Annual bonus
- Medical, dental, and vision
- 401(k) with matching
- Hybrid schedule`,
    responsibilities: [
      'Manage month-end close, journal entries, and reconciliations',
      'Prepare monthly financial statements and management reporting',
      'Support budgeting, forecasting, and financial analysis',
      'Oversee AP/AR, billing, and cash management',
      'Maintain internal controls and support the annual audit',
      'Supervise and develop a small accounting team',
    ],
    requirements: [
      '6+ years of progressive accounting/finance experience',
      'Strong US GAAP and financial-reporting knowledge',
      'Experience managing month-end close and a small team',
      'Advanced Excel and ERP experience',
      'CPA preferred',
    ],
    createdAt: new Date('2026-07-25T12:05:00.000Z').toISOString(),
  },
  {
    id: 'vp-hr-nyc',
    ref: 'CG-2026-019',
    discipline: 'corporate',
    title: 'VP, Human Resources',
    location: 'New York, NY',
    type: 'Full-time · Hybrid',
    salary: '$190,000 - $230,000 + bonus',
    summary:
      'Executive HR leader owning people strategy, talent, and total rewards for a high-growth New York organization.',
    description: `A high-growth New York organization is hiring a VP, Human Resources to lead the people function. Reports to the CEO and partners with the executive team on talent, employee experience, total rewards, and culture.

**What you'll own**

- People strategy across talent, employee experience, and total rewards
- Talent acquisition, leadership development, and succession planning
- Employee relations, performance, and organizational design
- Compensation, benefits, and equity program strategy
- HR compliance, HRIS, and people analytics
- Building, scaling, and leading the HR/people team

**What we're looking for**

- 12+ years of HR leadership, including VP/Director-level roles
- Strong knowledge of US employment law and total rewards
- Experience scaling people functions in high-growth environments
- Proven org-design, talent, and culture-building track record
- Executive presence and strong business partnering
- SHRM-SCP/SPHR preferred

**Compensation & benefits**

- $190,000 - $230,000 + bonus
- Equity participation
- Full medical, dental, and vision
- 401(k) with matching
- Hybrid schedule`,
    responsibilities: [
      'Own people strategy across talent, employee experience, and total rewards',
      'Lead talent acquisition, leadership development, and succession planning',
      'Oversee employee relations, performance, and organizational design',
      'Own compensation, benefits, and equity program strategy',
      'Lead HR compliance, HRIS, and people analytics',
      'Build, scale, and lead the HR/people team',
    ],
    requirements: [
      '12+ years of HR leadership, including VP/Director-level roles',
      'Strong knowledge of US employment law and total rewards',
      'Experience scaling people functions in high-growth environments',
      'Proven org-design, talent, and culture-building track record',
      'SHRM-SCP/SPHR preferred',
    ],
    createdAt: new Date('2026-07-24T13:12:00.000Z').toISOString(),
  },
  {
    id: 'assistant-controller-chicago',
    ref: 'CG-2026-020',
    discipline: 'corporate',
    title: 'Assistant Controller',
    location: 'Chicago, IL',
    type: 'Full-time · Hybrid',
    salary: '$95,000 - $115,000',
    summary:
      'Support the accounting function for a growing Chicago organization — month-end close, reporting, and controls. Reports to the Controller.',
    description: `An established and growing Chicago organization is adding an Assistant Controller to support its accounting function. Reports to the Controller and partners with FP&A and operations. Owns key parts of the close, reporting, and the controls behind them.

**What you'll own**

- Support a timely, accurate month-end and year-end close
- Prepare financial statements, reconciliations, and management reporting
- Maintain internal controls, accounting policies, and documentation
- Assist with budgeting, forecasting, and audit preparation
- Supervise and mentor staff accountants
- Drive process and systems improvements across accounting

**What we're looking for**

- CPA (or working toward it) with 4+ years of progressive accounting experience
- Strong US GAAP, close, and reconciliation knowledge
- Experience in a multi-entity or mid-market environment
- Advanced Excel; ERP experience (NetSuite, Sage, or Dynamics)
- High attention to detail and a continuous-improvement mindset
- Clear communicator who partners well across teams

**Compensation & benefits**

- $95,000 - $115,000
- Annual bonus
- Medical, dental, and vision
- 401(k) with matching
- Hybrid schedule`,
    responsibilities: [
      'Support a timely, accurate month-end and year-end close',
      'Prepare financial statements, reconciliations, and management reporting',
      'Maintain internal controls, accounting policies, and documentation',
      'Assist with budgeting, forecasting, and audit preparation',
      'Supervise and mentor staff accountants',
      'Drive process and systems improvements across accounting',
    ],
    requirements: [
      'CPA (or working toward it) with 4+ years of progressive accounting experience',
      'Strong US GAAP, close, and reconciliation knowledge',
      'Experience in a multi-entity or mid-market environment',
      'Advanced Excel and ERP experience (NetSuite, Sage, Dynamics)',
      'High attention to detail and a continuous-improvement mindset',
    ],
    createdAt: new Date('2026-07-23T14:19:00.000Z').toISOString(),
  },
  {
    id: 'enterprise-ae-chicago',
    ref: 'CG-2026-021',
    discipline: 'corporate',
    title: 'Enterprise Account Executive',
    location: 'Chicago, IL',
    type: 'Full-time · Hybrid',
    salary: '$90,000 - $110,000 base + commission (OTE ~$180k)',
    summary:
      'Own a Midwest enterprise territory — net-new acquisition and expansion of strategic accounts for a growing organization.',
    description: `A growing organization is hiring an Enterprise Account Executive to own its Midwest enterprise territory from Chicago. Reports to the Director of Sales and is responsible for net-new acquisition, expansion, and strategic relationships with large accounts.

**What you'll be doing**

- Own a quota for net-new enterprise acquisition and expansion
- Build and manage a healthy pipeline with disciplined CRM use
- Run complex, multi-stakeholder sales cycles from prospecting to close
- Develop strategic account plans and executive relationships
- Partner with marketing, solutions, and leadership on deals
- Forecast accurately and report on pipeline and performance

**What we're looking for**

- 5+ years of B2B sales, including enterprise/strategic accounts
- Proven track record of exceeding quota on complex deals
- Strong consultative, value-based selling skills
- Disciplined pipeline management and CRM (e.g., Salesforce) use
- Executive presence and strong negotiation skills
- Willingness to travel within the region

**Compensation & benefits**

- $90,000 - $110,000 base + commission (OTE ~$180k)
- Accelerators above quota
- Medical, dental, and vision
- 401(k) with matching
- Hybrid schedule`,
    responsibilities: [
      'Own a quota for net-new enterprise acquisition and expansion',
      'Build and manage a healthy pipeline with disciplined CRM use',
      'Run complex, multi-stakeholder sales cycles from prospecting to close',
      'Develop strategic account plans and executive relationships',
      'Partner with marketing, solutions, and leadership on deals',
      'Forecast accurately and report on pipeline and performance',
    ],
    requirements: [
      '5+ years of B2B sales, including enterprise/strategic accounts',
      'Proven track record of exceeding quota on complex deals',
      'Strong consultative, value-based selling skills',
      'Disciplined pipeline management and CRM (e.g., Salesforce) use',
      'Executive presence and strong negotiation skills',
    ],
    createdAt: new Date('2026-07-22T15:26:00.000Z').toISOString(),
  },
  {
    id: 'talent-acquisition-manager-boston',
    ref: 'CG-2026-022',
    discipline: 'corporate',
    title: 'Talent Acquisition Manager',
    location: 'Boston, MA',
    type: 'Full-time · Hybrid',
    salary: '$110,000 - $130,000',
    summary:
      'Lead full-cycle recruiting and employer brand for a growing Boston organization. Builds and manages a small TA team.',
    description: `A growing Boston organization is hiring a Talent Acquisition Manager to lead full-cycle recruiting across the business. Reports to the Director of HR and owns hiring strategy, candidate experience, employer brand, and a small recruiting team.

**What you'll own**

- Full-cycle recruiting strategy across corporate and operational roles
- Sourcing, pipelines, and candidate experience end-to-end
- Employer brand, careers presence, and recruitment marketing
- Hiring-manager partnership, intake, and interview process design
- Recruiting metrics, ATS hygiene, and reporting
- Building, coaching, and managing a small TA team

**What we're looking for**

- 6+ years of full-cycle recruiting, including team leadership
- Proven sourcing and pipeline-building across functions
- Experience owning candidate experience and employer brand
- Strong ATS (e.g., Greenhouse, Lever) and recruiting analytics
- Excellent stakeholder management and communication
- SHRM/AIRS or similar an asset

**Compensation & benefits**

- $110,000 - $130,000
- Annual bonus
- Medical, dental, and vision
- 401(k) with matching
- Hybrid schedule`,
    responsibilities: [
      'Own full-cycle recruiting strategy across corporate and operational roles',
      'Lead sourcing, pipelines, and candidate experience end-to-end',
      'Own employer brand, careers presence, and recruitment marketing',
      'Partner with hiring managers on intake and interview design',
      'Maintain recruiting metrics, ATS hygiene, and reporting',
      'Build, coach, and manage a small TA team',
    ],
    requirements: [
      '6+ years of full-cycle recruiting, including team leadership',
      'Proven sourcing and pipeline-building across functions',
      'Experience owning candidate experience and employer brand',
      'Strong ATS (Greenhouse, Lever) and recruiting analytics',
      'Excellent stakeholder management and communication',
    ],
    createdAt: new Date('2026-07-21T16:33:00.000Z').toISOString(),
  },
  {
    id: 'coo-boston',
    ref: 'CG-2026-023',
    discipline: 'corporate',
    title: 'Chief Operating Officer',
    location: 'Boston, MA',
    type: 'Full-time · Onsite',
    salary: '$220,000 - $280,000 + bonus + equity',
    summary:
      'Senior executive to own day-to-day operations, scale, and execution for a high-growth Boston organization. Reports to the CEO.',
    description: `A high-growth Boston organization is hiring a Chief Operating Officer to own day-to-day operations and execution. Reports to the CEO and partners with the leadership team on scaling the business, operational performance, and organizational design.

**What you'll own**

- Day-to-day operations and execution across the business
- Operational strategy, planning, and performance management
- Scaling teams, processes, and systems for growth
- Cross-functional alignment across sales, finance, and delivery
- Org design, hiring, and leadership development
- KPIs, operating cadence, and board-level reporting

**What we're looking for**

- 12+ years of progressive operations leadership, including COO/VP Ops
- Proven track record scaling a high-growth organization
- Strong financial and operational acumen
- Experience building teams, processes, and operating systems
- Executive presence and strong cross-functional leadership
- MBA an asset

**Compensation & benefits**

- $220,000 - $280,000 + bonus
- Equity participation
- Full medical, dental, and vision
- 401(k) with matching
- Onsite`,
    responsibilities: [
      'Own day-to-day operations and execution across the business',
      'Set operational strategy, planning, and performance management',
      'Scale teams, processes, and systems for growth',
      'Drive cross-functional alignment across sales, finance, and delivery',
      'Lead org design, hiring, and leadership development',
      'Own KPIs, operating cadence, and board-level reporting',
    ],
    requirements: [
      '12+ years of progressive operations leadership, including COO/VP Ops',
      'Proven track record scaling a high-growth organization',
      'Strong financial and operational acumen',
      'Experience building teams, processes, and operating systems',
      'Executive presence and strong cross-functional leadership',
    ],
    createdAt: new Date('2026-07-20T09:40:00.000Z').toISOString(),
  },
  {
    id: 'director-finance-dallas',
    ref: 'CG-2026-024',
    discipline: 'corporate',
    title: 'Director of Finance',
    location: 'Dallas, TX',
    type: 'Full-time · Hybrid',
    salary: '$150,000 - $175,000 + bonus',
    summary:
      'Lead FP&A, reporting, and finance operations for a growing Dallas organization. Reports to the CFO.',
    description: `A growing Dallas organization is hiring a Director of Finance to lead FP&A, reporting, and finance operations. Reports to the CFO and partners with business leaders on planning, performance, and decision support.

**What you'll own**

- FP&A, financial reporting, and finance operations
- Annual budgeting, forecasting, and long-range planning
- Management and board reporting packages
- Business partnering on performance and capital decisions
- Finance process, systems, and controls improvement
- Leading and developing the finance team

**What we're looking for**

- 8+ years of progressive finance experience, including leadership
- Strong FP&A, modeling, and reporting background
- CPA and/or MBA preferred
- Experience partnering with business and executive leaders
- Advanced systems and analytical skills
- Excellent communication and leadership

**Compensation & benefits**

- $150,000 - $175,000 + bonus
- Medical, dental, and vision
- 401(k) with matching
- Hybrid schedule`,
    responsibilities: [
      'Lead FP&A, financial reporting, and finance operations',
      'Own annual budgeting, forecasting, and long-range planning',
      'Prepare management and board reporting packages',
      'Partner with business leaders on performance and capital decisions',
      'Drive finance process, systems, and controls improvement',
      'Lead and develop the finance team',
    ],
    requirements: [
      '8+ years of progressive finance experience, including leadership',
      'Strong FP&A, modeling, and reporting background',
      'CPA and/or MBA preferred',
      'Experience partnering with business and executive leaders',
      'Advanced systems and analytical skills',
    ],
    createdAt: new Date('2026-07-19T10:47:00.000Z').toISOString(),
  },
  {
    id: 'regional-sales-director-dallas',
    ref: 'CG-2026-025',
    discipline: 'corporate',
    title: 'Regional Sales Director',
    location: 'Dallas, TX',
    type: 'Full-time · Hybrid',
    salary: '$130,000 - $150,000 base + commission',
    summary:
      'Lead the South-Central sales region — team, pipeline, and revenue growth — for a growing organization. Reports to the VP of Sales.',
    description: `A growing organization is hiring a Regional Sales Director to lead its South-Central region from Dallas. Reports to the VP of Sales and owns the regional number, the team, and key account relationships.

**What you'll own**

- Regional revenue targets and growth strategy
- Leading, coaching, and developing a team of account executives
- Pipeline, forecasting, and CRM discipline across the region
- Key account and strategic deal involvement
- Territory planning and go-to-market execution
- Sales enablement and performance management

**What we're looking for**

- 8+ years in B2B sales, including team leadership
- Proven track record exceeding regional revenue targets
- Experience hiring, coaching, and managing sellers
- Strong forecasting and CRM (e.g., Salesforce) discipline
- Consultative, value-based selling background
- Willingness to travel within the region

**Compensation & benefits**

- $130,000 - $150,000 base + commission
- Accelerators above target
- Medical, dental, and vision
- 401(k) with matching
- Hybrid schedule`,
    responsibilities: [
      'Own regional revenue targets and growth strategy',
      'Lead, coach, and develop a team of account executives',
      'Drive pipeline, forecasting, and CRM discipline across the region',
      'Engage on key accounts and strategic deals',
      'Own territory planning and go-to-market execution',
      'Lead sales enablement and performance management',
    ],
    requirements: [
      '8+ years in B2B sales, including team leadership',
      'Proven track record exceeding regional revenue targets',
      'Experience hiring, coaching, and managing sellers',
      'Strong forecasting and CRM (e.g., Salesforce) discipline',
      'Consultative, value-based selling background',
    ],
    createdAt: new Date('2026-07-18T11:54:00.000Z').toISOString(),
  },
  {
    id: 'hr-director-denver',
    ref: 'CG-2026-026',
    discipline: 'corporate',
    title: 'HR Director',
    location: 'Denver, CO',
    type: 'Full-time · Onsite',
    salary: '$130,000 - $155,000',
    summary:
      'Lead the HR function — talent, employee relations, and total rewards — for a growing Denver organization. Reports to the President.',
    description: `A growing Denver organization is hiring an HR Director to lead its people function. Reports to the President and owns HR strategy and operations across talent, employee relations, total rewards, and culture.

**What you'll own**

- HR strategy and operations across the organization
- Talent acquisition, onboarding, and workforce planning
- Employee relations, performance, and organizational design
- Total rewards: compensation, benefits, and recognition
- HR compliance, policy, and HRIS ownership
- Building, developing, and leading the HR team

**What we're looking for**

- 10+ years of progressive HR experience, including leadership
- Strong knowledge of US federal and state employment law
- Proven experience building HR programs and teams
- Strong employee-relations and business-partnering skills
- Comfortable operating both strategically and hands-on
- SHRM-CP/SHRM-SCP or PHR/SPHR preferred

**Compensation & benefits**

- $130,000 - $155,000
- Annual bonus
- Medical, dental, and vision
- 401(k) with matching
- Onsite`,
    responsibilities: [
      'Own HR strategy and operations across the organization',
      'Lead talent acquisition, onboarding, and workforce planning',
      'Manage employee relations, performance, and organizational design',
      'Own total rewards: compensation, benefits, and recognition',
      'Ensure HR compliance and own policy and HRIS',
      'Build, develop, and lead the HR team',
    ],
    requirements: [
      '10+ years of progressive HR experience, including leadership',
      'Strong knowledge of US federal and state employment law',
      'Proven experience building HR programs and teams',
      'Strong employee-relations and business-partnering skills',
      'SHRM-CP/SHRM-SCP or PHR/SPHR preferred',
    ],
    createdAt: new Date('2026-07-17T12:01:00.000Z').toISOString(),
  },
  {
    id: 'bdm-denver',
    ref: 'CG-2026-027',
    discipline: 'corporate',
    title: 'Business Development Manager',
    location: 'Denver, CO',
    type: 'Full-time · Hybrid',
    salary: '$80,000 - $100,000 base + commission',
    summary:
      'Drive new business and partnerships across the Mountain West for a growing organization. Hunter role focused on pipeline and growth.',
    description: `A growing organization is hiring a Business Development Manager to drive new business across the Mountain West from Denver. Reports to the Director of Sales. A hunter role focused on prospecting, partnerships, and pipeline generation.

**What you'll be doing**

- Prospect and develop new business across the region
- Build and qualify pipeline through outbound and partnerships
- Run discovery and early-stage sales cycles to qualified opportunity
- Develop channel and referral partnerships
- Maintain disciplined CRM hygiene and reporting
- Partner with sales and marketing on go-to-market

**What we're looking for**

- 3+ years of B2B business development or sales experience
- Proven prospecting and pipeline-generation track record
- Strong communication and relationship-building skills
- Disciplined CRM (e.g., Salesforce) and outbound habits
- Self-motivated, hunter mentality
- Willingness to travel within the region

**Compensation & benefits**

- $80,000 - $100,000 base + commission
- Accelerators above target
- Medical, dental, and vision
- 401(k) with matching
- Hybrid schedule`,
    responsibilities: [
      'Prospect and develop new business across the region',
      'Build and qualify pipeline through outbound and partnerships',
      'Run discovery and early-stage sales cycles to qualified opportunity',
      'Develop channel and referral partnerships',
      'Maintain disciplined CRM hygiene and reporting',
      'Partner with sales and marketing on go-to-market',
    ],
    requirements: [
      '3+ years of B2B business development or sales experience',
      'Proven prospecting and pipeline-generation track record',
      'Strong communication and relationship-building skills',
      'Disciplined CRM (e.g., Salesforce) and outbound habits',
      'Self-motivated, hunter mentality',
    ],
    createdAt: new Date('2026-07-16T13:08:00.000Z').toISOString(),
  },
  {
    id: 'controller-charlotte',
    ref: 'CG-2026-028',
    discipline: 'corporate',
    title: 'Controller',
    location: 'Charlotte, NC',
    type: 'Full-time · Hybrid',
    salary: '$120,000 - $140,000',
    summary:
      'Lead the accounting function for an established Charlotte organization — close, reporting, controls, and team. Reports to the VP of Finance.',
    description: `An established Charlotte organization is hiring a Controller to lead its accounting function. Reports to the VP of Finance and owns the full accounting cycle, reporting, and the controls and team behind them.

**What you'll own**

- Full-cycle accounting and a timely, accurate close
- Monthly financial statements and management reporting
- Budgeting support, cash management, and forecasting inputs
- Internal controls, accounting policies, and audit
- Tax and compliance coordination with external advisors
- Leading and developing the accounting team

**What we're looking for**

- CPA with 7+ years of progressive accounting experience
- Strong US GAAP, close, and internal-controls knowledge
- Experience leading an accounting team
- Advanced systems (ERP) and Excel skills
- High attention to detail and a process-improvement mindset
- Strong communication across the business

**Compensation & benefits**

- $120,000 - $140,000
- Annual bonus
- Medical, dental, and vision
- 401(k) with matching
- Hybrid schedule`,
    responsibilities: [
      'Own full-cycle accounting and a timely, accurate close',
      'Prepare monthly financial statements and management reporting',
      'Support budgeting, cash management, and forecasting inputs',
      'Maintain internal controls, accounting policies, and audit',
      'Coordinate tax and compliance with external advisors',
      'Lead and develop the accounting team',
    ],
    requirements: [
      'CPA with 7+ years of progressive accounting experience',
      'Strong US GAAP, close, and internal-controls knowledge',
      'Experience leading an accounting team',
      'Advanced ERP and Excel skills',
      'High attention to detail and a process-improvement mindset',
    ],
    createdAt: new Date('2026-07-15T14:15:00.000Z').toISOString(),
  },
  {
    id: 'cro-charlotte',
    ref: 'CG-2026-029',
    discipline: 'corporate',
    title: 'Chief Revenue Officer',
    location: 'Charlotte, NC',
    type: 'Full-time · Hybrid',
    salary: '$220,000 - $260,000 + equity',
    summary:
      'Executive owner of revenue — sales, marketing, and growth strategy — for a scaling Charlotte organization. Reports to the CEO.',
    description: `A scaling Charlotte organization is hiring a Chief Revenue Officer to own the entire revenue engine. Reports to the CEO and is accountable for sales, marketing, and revenue strategy across the business.

**What you'll own**

- Company-wide revenue strategy, targets, and growth
- Sales, marketing, and revenue operations leadership
- Go-to-market strategy, pricing, and segmentation
- Pipeline, forecasting, and predictable revenue
- Building, scaling, and developing the revenue org
- Board-level reporting on revenue and growth

**What we're looking for**

- 15+ years of revenue leadership, including CRO/VP Sales roles
- Proven track record scaling revenue in a growth company
- Strong command of sales, marketing, and rev-ops
- Excellent forecasting and operating discipline
- Executive presence and board-level communication
- MBA an asset

**Compensation & benefits**

- $220,000 - $260,000 + equity
- Executive bonus plan
- Full medical, dental, and vision
- 401(k) with matching
- Hybrid schedule`,
    responsibilities: [
      'Own company-wide revenue strategy, targets, and growth',
      'Lead sales, marketing, and revenue operations',
      'Set go-to-market strategy, pricing, and segmentation',
      'Drive pipeline, forecasting, and predictable revenue',
      'Build, scale, and develop the revenue org',
      'Provide board-level reporting on revenue and growth',
    ],
    requirements: [
      '15+ years of revenue leadership, including CRO/VP Sales roles',
      'Proven track record scaling revenue in a growth company',
      'Strong command of sales, marketing, and rev-ops',
      'Excellent forecasting and operating discipline',
      'Executive presence and board-level communication',
    ],
    createdAt: new Date('2026-07-14T15:22:00.000Z').toISOString(),
  },
  {
    id: 'bi-analyst-gta',
    ref: 'CG-2026-046',
    discipline: 'corporate',
    title: 'Business Intelligence Analyst',
    location: 'Remote (GTA-based)',
    type: 'Full-time · Remote · Permanent',
    salary: '$80,000 - $90,000 CAD',
    summary:
      'Techno-functional BI analyst on a national IT team for a material-handling and automation provider. You will sit between business users and the data — gathering requirements, writing SQL against an ERP, modelling data, and building and enhancing Power BI dashboards. Remote, but GTA-based to attend the Mississauga office as needed.',
    description: `A techno-functional Business Intelligence Analyst role on the national IT team of a material-handling and warehouse-automation provider. This is deliberately not a data scientist or data engineer position — the emphasis is on someone who understands the business problem first, then builds the reporting solution.

Your day looks like talking to business users, writing SQL, extracting data from an ERP, building dashboards, and translating requirements into reports that people actually use.

**Schedule & location**

Monday to Friday, 8:00am-5:00pm. Remote, but you must be GTA-based and able to attend the Mississauga office from time to time as required.

**What you'll be doing**

- Work directly with business stakeholders to understand reporting requirements
- Extract data from legacy systems and ERP platforms
- Write SQL queries and develop data models
- Build and enhance dashboards and reports in Power BI
- Ensure data quality and troubleshoot reporting issues
- Support integrations between the ERP and other applications
- Train end users and document reporting solutions

**What we're looking for**

- 3-5 years with Power BI and very strong SQL (minimum 3 years in a similar capacity)
- Data modelling, ETL, Power Query and DAX
- Advanced Microsoft Excel and solid database fundamentals
- ERP reporting experience — any major platform transfers (SAP, Oracle, Dynamics, Epicor, Infor, NetSuite, Sage, JD Edwards)
- Requirements gathering, stakeholder management and business analysis
- Comfortable running user training and writing documentation

**Compensation & benefits**

- $80,000 - $90,000 CAD
- 2-3 weeks vacation
- Benefits after 3 months
- Pension plan after 24 months`,
    responsibilities: [
      'Gather reporting requirements directly from business stakeholders',
      'Write SQL and build data models against ERP and legacy systems',
      'Build and enhance Power BI dashboards and reports',
      'Ensure data quality and troubleshoot reporting issues',
      'Support ERP integrations with other applications',
      'Train end users and document reporting solutions',
    ],
    requirements: [
      '3-5 years of Power BI development and very strong SQL',
      'Data modelling, ETL, Power Query and DAX',
      'Advanced Excel and solid database fundamentals',
      'ERP reporting experience on any major platform',
      'Strong requirements gathering and stakeholder management',
      'GTA-based and able to attend a Mississauga office as needed',
    ],
    createdAt: new Date('2026-07-13T16:29:00.000Z').toISOString(),
  },
  {
    id: 'pm-automated-systems-gta',
    ref: 'CG-2026-047',
    discipline: 'corporate',
    title: 'Project Manager — Automated Systems',
    location: 'Remote / Field (GTA)',
    type: 'Full-time · Remote · Permanent',
    salary: '$85,000 - $90,000 CAD',
    summary:
      'Customer-facing Project Manager delivering warehouse automation and material-handling projects from kickoff to closeout for a national provider. Multiple concurrent projects, full budget and schedule ownership, vendor and subcontractor coordination, and regular travel to customer sites. Company vehicle, gas card and overtime on top of base.',
    description: `A customer-facing Project Manager role delivering warehouse automation and material-handling projects end to end — kickoff through completion — for a national provider. This is explicitly not an engineering or design role; it suits someone who wants to build a long-term career in automation delivery rather than move toward a P.Eng. designation.

**Schedule & location**

Monday to Friday, 8:00am-5:00pm. Remote and field-based across the GTA, with travel to customer sites throughout project execution.

**What you'll be doing**

- Manage multiple concurrent projects of varying sizes
- Serve as the primary customer contact throughout delivery
- Coordinate vendors, subcontractors and internal departments daily
- Own budgets, schedules, scope, change orders and project documentation
- Lead meetings and present project updates
- Troubleshoot issues and manage project risk
- Work within an established PMO methodology and governance model

**What we're looking for**

- 4-5 years of project management experience running multiple concurrent projects
- Strong budget, schedule, scope and change-order management
- Genuinely strong customer-facing skills — running meetings, managing expectations, handling difficult conversations and escalations
- Daily coordination across vendors, subcontractors, sales, operations, installation, service and health & safety
- Comfortable with project schedules, action logs, meeting minutes, status reports, PM software, Teams and Excel
- Ideal backgrounds: warehouse automation, intralogistics, material handling, conveyors, robotics or ASRS. Also strong: industrial construction, mechanical or electrical contracting, industrial installations. Also considered: manufacturing, facilities, capital equipment and packaging

**Compensation & benefits**

- $85,000 - $90,000 CAD depending on experience
- Overtime on top of base (typically $5,000-$6,000 annually)
- Company vehicle, insurance and gas card, with reasonable personal use
- Benefits after 3 months
- Pension plan after 24 months`,
    responsibilities: [
      'Deliver multiple concurrent automation projects from kickoff to closeout',
      'Act as the primary customer contact throughout delivery',
      'Coordinate vendors, subcontractors and internal departments',
      'Own budgets, schedules, scope, change orders and documentation',
      'Lead meetings, present updates and manage escalations',
      'Travel to customer sites throughout project execution',
    ],
    requirements: [
      '4-5 years of project management on concurrent projects',
      'Budget, schedule, scope and change-order management',
      'Excellent customer-facing and escalation-handling skills',
      'Experience coordinating vendors and subcontractors',
      'Automation, intralogistics, material handling or industrial construction background preferred',
      'Willing to travel to customer sites across the GTA',
    ],
    createdAt: new Date('2026-07-12T09:36:00.000Z').toISOString(),
  },
  {
    id: 'national-buyer-gta',
    ref: 'CG-2026-048',
    discipline: 'corporate',
    title: 'National Buyer',
    location: 'Greater Toronto Area',
    type: 'Full-time · Hybrid · Permanent',
    salary: 'Competitive',
    summary:
      'National Buyer leading the full procurement process for assigned categories at a well-established material-handling company. Strategic sourcing, RFQs/RFIs/RFPs, vendor performance and cost-saving programs supporting branches across Canada, with scope to help shape an evolving national procurement function.',
    description: `A National Buyer role owning the end-to-end procurement process for assigned categories at a well-established material-handling company. You'll lead strategic sourcing to deliver cost effectiveness and best overall value, while supporting branches across Canada — and you'll have real input into how the national procurement function evolves.

**What you'll be doing**

- Lead strategic sourcing for goods and services within assigned categories
- Develop and execute procurement programs aligned to company objectives
- Manage the procurement process for products and services for accuracy and timeliness
- Analyze quotes for best terms, conditions and cost
- Submit RFQs, RFIs and national RFPs as required
- Monitor vendor performance and compliance, and identify improvement and cost-saving opportunities
- Perform market research and benchmarking
- Maintain cooperative internal and supplier relationships
- Receive, monitor and track products and deliveries for employees across all Canadian branches

**What we're looking for**

- Solid grounding in procurement fundamentals and methodologies, with a feel for where the pitfalls are
- Strong analytical skills and a detail-oriented, organized approach
- An effective communicator able to manage multiple requests and corporate projects at once
- Ready to step up a level and take on national scope

**What's on offer**

- A stable, well-established business with a long track record
- Competitive compensation
- Work/life balance
- Room to expand your professional and personal skills with a national leader in material handling`,
    responsibilities: [
      'Lead strategic sourcing for assigned product and service categories',
      'Develop and execute procurement programs aligned to company objectives',
      'Submit and evaluate RFQs, RFIs and national RFPs',
      'Monitor vendor performance, compliance and cost-saving opportunities',
      'Perform market research and benchmarking',
      'Track products and deliveries across all Canadian branches',
    ],
    requirements: [
      'Strong grounding in procurement fundamentals and methodologies',
      'Analytical, organized and detail-oriented',
      'Effective communicator across internal teams and suppliers',
      'Able to manage multiple concurrent requests and projects',
      'Ready for national-scope category ownership',
    ],
    createdAt: new Date('2026-07-11T10:43:00.000Z').toISOString(),
  },
  {
    id: 'accountant-lachine',
    ref: 'CG-2026-049',
    discipline: 'corporate',
    title: 'Accountant / Senior Accountant',
    location: 'Lachine, QC',
    type: 'Full-time · Onsite · Permanent',
    salary: '$65,000 - $85,000 CAD',
    summary:
      'Newly created accounting role at a growing transportation company, reporting to the Controller. Month-end close, reconciliations, fixed assets, intercompany and government remittances — no AP/AR ownership. Open at either Accountant or Senior Accountant level depending on experience. Fully onsite in Lachine.',
    description: `A newly created position on a growing finance team at a transportation company, reporting directly to the Controller. The role can be filled at either Accountant or Senior Accountant level depending on your experience and ability to work independently.

The finance function today runs VP of Finance, Controller, Accounts Payable, Accounts Receivable and an Accounting Technician. This role is being added so the Controller can delegate more of the work they currently handle personally — you would work closely with the Accounting Technician, who is earlier in their career.

**Schedule & location**

Monday to Friday, fully onsite at Lachine, QC. Not a hybrid role, though there's reasonable flexibility for the occasional exception.

**What you'll be doing**

- Month-end close, including preparing the groundwork the Controller currently owns
- Accruals, amortization and depreciation
- General ledger reconciliations
- Fixed assets and intercompany accounting
- Government remittances
- Audit preparation and financial reporting support

You would not own Accounts Payable or Accounts Receivable, beyond occasional support if needed.

**What we're looking for**

- Solid accounting fundamentals across month-end, reconciliations and reporting
- Comfortable working onsite as part of a small, collaborative finance team
- You don't need to arrive fully independent — the Controller is looking for someone who wants to learn, is willing to ask questions, and grows into more responsibility over time

**Compensation**

- $65,000 - $75,000 CAD at the Accountant level
- $75,000 - $85,000 CAD at the Senior Accountant level`,
    responsibilities: [
      'Prepare and support month-end close',
      'Handle accruals, amortization and depreciation',
      'Complete general ledger reconciliations',
      'Maintain fixed assets and intercompany accounting',
      'Prepare government remittances',
      'Support audit preparation and financial reporting',
    ],
    requirements: [
      'Accounting experience covering month-end, reconciliations and reporting',
      'Able to work fully onsite in Lachine, QC',
      'Willingness to learn and grow into greater responsibility',
      'Collaborative approach working alongside an Accounting Technician',
    ],
    createdAt: new Date('2026-07-10T11:50:00.000Z').toISOString(),
  },
];

// Mock data for LinkedIn Posts
const MOCK_POSTS: LinkedInPost[] = [
  {
    id: 'li-freight-forwarding-bde',
    author: 'The Certus Group',
    role: 'Supply Chain Search & Specialized Recruitment',
    content: `Hiring: Freight Forwarding Business Development Executives

Seeking experienced sales professionals within:
✈️ Air Freight
🚢 Ocean Freight
📦 Import/Export
🌍 International Logistics

Successful people in this space understand that clients aren't just buying rates.
They're buying responsiveness, reliability, trust, and execution when timelines matter most.

Hiring across Canada.
Confidential conversations welcomed.`,
    date: 'Just now',
    avatar: 'https://corp.certusgroup.com/CertusLOGO_green_circle.png',
    image: '/linkedin-freight-forwarding-bde.jpg',
    createdAt: new Date().toISOString()
  },
  {
    id: 'li-hr-coordinator-brantford',
    author: 'The Certus Group',
    role: 'Supply Chain Search & Specialized Recruitment',
    content: `HR Coordinator Opportunity - Brantford, ON (onsite role)

The Certus Group is currently working with a well-established and growing manufacturing organization (200+ employees) to identify an HR Coordinator to join their team.

This is an excellent opportunity for someone looking to build a long-term career in Human Resources and gain hands-on exposure across multiple areas of HR, including recruitment, onboarding, employee relations, HR administration, health & safety, payroll support, and employee engagement.

$60,000 + Benefits + Pension Plan

The organization offers a stable work environment, strong leadership, and the opportunity to develop your HR career while working closely with experienced HR professionals.

If you're interested in learning more, please feel free to reach out directly for a confidential conversation.

#certusgroup #hiringHR #humanresourcesjobs #brantford`,
    date: 'Just now',
    avatar: 'https://corp.certusgroup.com/CertusLOGO_green_circle.png',
    image: '/linkedin-hr-coordinator-brantford.jpg',
    createdAt: new Date().toISOString()
  }
];

// Job and post content is hardcoded above. To add, edit, or remove a listing,
// update the MOCK_JOBS / MOCK_POSTS arrays directly. These getters stay async
// so the calling components don't need to change.
export const getJobs = async (): Promise<JobPosting[]> => MOCK_JOBS;

export const getJobsByDomain = async (): Promise<JobPosting[]> => MOCK_JOBS;

export const getLinkedInPosts = async (): Promise<LinkedInPost[]> => MOCK_POSTS;
