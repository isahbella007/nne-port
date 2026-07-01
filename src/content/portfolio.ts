/**
 * ┌─────────────────────────────────────────────────────────────────┐
 * │  EDIT EVERYTHING HERE.                                            │
 * │  This is the only file you need to touch to make the site hers.   │
 * │  Replace each TODO value with real content. Add/remove projects   │
 * │  and ecosystems freely — the layout adapts.                       │
 * └─────────────────────────────────────────────────────────────────┘
 */

export type Ecosystem = {
  /** Two-digit tag shown in mono, e.g. "01" */
  id: string;
  title: string;
  /** A sentence of context explaining what she does in this area. */
  description: string;
  /** Label for the stack line — e.g. "Tech", "Tools", "Frameworks". */
  stackLabel: string;
  stack: string[];
};

export type Project = {
  /** Two-digit tag shown in mono, e.g. "01" */
  id: string;
  /** Emoji icon shown in the card badge. */
  icon: string;
  title: string;
  /** Optional status chip, e.g. "In progress" or "Phase 1 complete". */
  status?: string;
  /** Tech stack chips, e.g. ["Python", "SQL", "GA4"] */
  stack: string[];
  description: string;
  /** Optional impact bullets — the recruiter-facing wins. */
  highlights?: string[];
};

export type Portfolio = {
  name: string;
  role: string;
  /** Short experience stat shown next to the status pill, e.g. "9+ years". */
  experience: string;
  /** Toggles the "Available" status pill text. */
  available: boolean;
  /** 1–2 sentence summary that sits under the name. */
  summary: string;
  /** Phrases inside `summary` to colour-highlight. Each must match exactly. */
  summaryHighlights: string[];
  /** Core capability pills shown above the Value Map. */
  capabilities: string[];
  /** The Strategy Map — exactly four quadrants (top-left, top-right, bottom-left, bottom-right). */
  valueMap: {
    label: string;
    groups: { title: string; points: string[] }[];
    /** Optional tag pills shown at the bottom of the quadrant. */
    pills?: string[];
  }[];
  /** Certifications grouped by category. Rendered as a dated timeline per category. */
  certifications: {
    category: string;
    items: { name: string; issuer?: string; year: string }[];
  }[];
  /** Training she has delivered, shown on the Certificates page. */
  training: { title: string; role?: string; audience: string[]; topics: string[] }[];
  /** CV page content: core skills + professional experience timeline. */
  cv: {
    coreSkills: { label: string; skills: string }[];
    experience: {
      title: string;
      org: string;
      location: string;
      dates: string;
      groups: { title?: string; points: string[] }[];
    }[];
  };
  links: {
    cv: string; // TODO: "/cv.pdf" (drop the file in /public) or an external URL
    linkedin: string;
    email?: string;
    phone?: string;
  };
  ecosystems: Ecosystem[];
  projects: Project[];
};

export const portfolio: Portfolio = {
  name: "Nnenna Kalu Alie",
  role: "Business Process & Data Analyst",
  experience: "9+ years",
  available: true,
  summary:
    "I turn fragmented operations and manual reporting into automated data pipelines, BI dashboards, and standardized processes leadership can actually trust.",
  summaryHighlights: [
    "automated data pipelines",
    "BI dashboards",
    "standardized processes",
  ],
  capabilities: [
    "Enterprise Architecture",
    "Data Engineering & BI",
    "Digital Transformation",
    "Data Governance",
    "Vendor Management",
  ],
  valueMap: [
    {
      label: "Core Analytical Identity",
      groups: [
        {
          title: "9+ Years Crossing the Business-Data Gap",
          points: [
            "Business Process & Data Analyst (2025–Present)",
            "HR Operations & Workforce Data Specialist (2017–2025)",
          ],
        },
        {
          title: "The Analytical Stack",
          points: [
            "Data: SQL, Python, PostgreSQL, Power BI, Metabase",
            "Process: AS-IS/TO-BE Workflows, Visio, Draw.io, Jira",
          ],
        },
      ],
      pills: ["BPDA", "HR Analytics", "ETL", "Power BI"],
    },
    {
      label: "Business Process & Systems (BPDA)",
      groups: [
        {
          title: "The HR Lifecycle Portal Project (The Ultimate Hybrid Win)",
          points: [
            "Mapped end-to-end employee lifecycles to design the company's automated Recruitment Portal.",
            "Translated HR workflows into strict developer requirements.",
          ],
        },
        {
          title: "Enterprise-Wide Process Mapping",
          points: [
            "Documented and standardized operations for 10+ core business functions to prepare for Oracle ERP migration.",
          ],
        },
      ],
      pills: ["Process Mapping", "Oracle ERP", "Requirements", "Jira"],
    },
    {
      label: "Advanced Workforce & HR Analytics",
      groups: [
        {
          title: "HR Operations & MIS Oversight",
          points: [
            "Managed headcount tracking, attendance validation, and automated payroll inputs for massive regional operations.",
          ],
        },
        {
          title: "Centralized Platform Automation",
          points: [
            "Engineered an automated GA4 + Python + PostgreSQL pipeline to eliminate manual web reporting.",
            "Built a 5-page Metabase dashboard monitoring user acquisition and product interest.",
          ],
        },
      ],
      pills: ["MIS", "Payroll", "GA4", "Metabase"],
    },
    {
      label: "Governance, Scale & Compliance",
      groups: [
        {
          title: "Large-Scale Data Quality Auditing",
          points: [
            "Audited IT support data to identify systemic quality gaps, establishing the metrics needed for real SLA tracking.",
            "Authored Oracle ERP data readiness frameworks.",
          ],
        },
        {
          title: "Operational Risk & Audit Scale",
          points: [
            "Managed and reconciled 500+ corporate assets/telecom lines, completely cutting data leakage.",
            "Certified ISO 9001:2015 Quality Management Internal Auditor.",
          ],
        },
      ],
      pills: ["ISO 9001", "Data Quality", "SLA", "Reconciliation"],
    },
  ],
  certifications: [
    {
      category: "Data Analytics, Engineering & AI",
      items: [
        { name: "ALX Data Analytics", issuer: "ALX Africa", year: "2026" },
        { name: "AWS AI Practitioner Challenge", issuer: "Udacity", year: "2026" },
        { name: "Practical SQL Bootcamp for Data Analysts", issuer: "Udemy", year: "2025" },
        { name: "Diploma in Data Engineering", issuer: "AltSchool Africa", year: "2024" },
        { name: "Google Data Analytics Professional Certificate", issuer: "Google", year: "2022" },
      ],
    },
    {
      category: "Quality, Audit & Compliance",
      items: [
        { name: "ISO 9001:2015 Quality Management Internal Auditor", issuer: "PECB", year: "2022" },
        { name: "ISO 9001:2015 Quality Management Systems Certified", issuer: "PECB", year: "2022" },
        { name: "ISO 14001:2015 Environmental Management Systems Certified", issuer: "G. Pastures", year: "2022" },
      ],
    },
    {
      category: "Business Analysis & Project Management",
      items: [
        { name: "Planning & Scheduling: Be the Professional from Scratch", issuer: "Udemy", year: "2020" },
        { name: "Certified Project Manager (CPM)", issuer: "IIPMP", year: "2015" },
      ],
    },
    {
      category: "HR & People",
      items: [
        { name: "HR Analytics Using MS Excel", issuer: "Udemy", year: "2023" },
        { name: "Student Member", issuer: "CIPM (Chartered Institute of Personnel Management)", year: "Ongoing" },
      ],
    },
  ],
  training: [
    {
      title: "Microsoft Loop Adoption Training",
      role: "Co-Facilitator",
      audience: ["Heads of Department", "Deputy Sales Leads", "Regional Managers"],
      topics: ["Loop Fundamentals", "Collaborative Workspaces", "Process Documentation Management"],
    },
  ],
  cv: {
    coreSkills: [
      {
        label: "Business Analysis",
        skills:
          "Process mapping, AS-IS analysis, requirements gathering, gap analysis, workflow documentation, SOP development, business rules documentation, stakeholder management",
      },
      {
        label: "Data Analysis & BI",
        skills:
          "SQL, Python, PostgreSQL, Power BI, Metabase, Excel (VLOOKUP, Pivot Tables, Power Query), KPI development, dashboard design, data cleaning, data validation",
      },
      {
        label: "HR & Workforce",
        skills:
          "HR operations, employee lifecycle management, payroll data preparation, attendance reporting, workforce records management, HMO administration, HR MIS",
      },
      {
        label: "Data Governance",
        skills: "Data dictionaries, data mapping tables, naming conventions, data quality assessment",
      },
      {
        label: "ETL & APIs",
        skills:
          "Python ETL pipelines, Google Analytics 4 API, Meta Graph API, LinkedIn API, TikTok API, YouTube Data API, psycopg2",
      },
      {
        label: "Systems & Tools",
        skills:
          "Oracle Cloud ERP, Google Analytics 4, Jira, Microsoft Loop, Microsoft Teams, SharePoint, Git, GitHub, Biometric Attendance System, Senri",
      },
    ],
    experience: [
      {
        title: "Business Process & Data Analyst",
        org: "DAG Industries Nigeria Limited",
        location: "Lagos, Nigeria",
        dates: "November 2025 – Present",
        groups: [
          {
            title: "Business Process Analysis & Documentation",
            points: [
              "Ran process discovery sessions with department heads and process owners across 10+ business functions, including HR, Payroll, Administration, Sales (2W & 3W), Production (2W & 3W), IT, Spare Parts, and Tyre operations.",
              "Documented current-state (AS-IS) workflows, built process flowcharts, and produced data mapping tables covering data elements, naming conventions, and standards for each department.",
              "Flagged process gaps, bottlenecks, and improvement opportunities, and wrote up recommendations for each function.",
              "Mapped the employee lifecycle and recruitment workflow, then handed off process maps and functional requirements that the developer used to build the company's HR recruitment portal.",
              "Wrote the Finance SOP for Purchase Order creation and payment processing in Oracle Cloud ERP, covering 2-way, 3-way, and 4-way matching, VAT treatment, and payment authorization.",
              "Set up and maintain a Microsoft Loop repository of process documentation that the company is using as its baseline for digital transformation work.",
            ],
          },
          {
            title: "Data Analysis & Business Intelligence",
            points: [
              "Built the company's first website analytics setup from scratch: a Python pipeline pulling data from the GA4 API into PostgreSQL, feeding a five-page Metabase dashboard for traffic, audience, content, and growth.",
              "Built the company's first IT service desk dashboard in Power BI from 83 raw support tickets, and flagged missing resolution dates, inconsistent status naming, and mixed date formats that were blocking SLA tracking.",
              "Wrote up data quality fixes for the IT ticket data — status standardization, mandatory fields, validation rules at entry point.",
              "Working with a Data Engineer on a social media analytics setup pulling Facebook, Instagram, LinkedIn, TikTok, and YouTube data into one PostgreSQL database for Power BI dashboards.",
              "Defined the KPIs and reporting requirements for the website, IT, and social media dashboards, and turned business asks into specs the dashboards could actually be built from.",
            ],
          },
          {
            title: "Data Governance & Training",
            points: [
              "Developed data quality and Oracle ERP readiness training materials covering data quality dimensions (accuracy, completeness, validity, consistency, timeliness, uniqueness), naming conventions, and data entry standards.",
              "Built data governance and Oracle ERP compliance awareness materials for Finance and HR staff, including scenario cards and an ERP audit trail walkthrough (materials prepared; rollout pending).",
              "Co-facilitated Microsoft Loop adoption training for Heads of Department, Deputy Sales Leads, and Regional Managers across the organization.",
            ],
          },
        ],
      },
      {
        title: "Human Resource Executive — HR Operations & Workforce Data Management",
        org: "DAG Industries Nigeria Limited",
        location: "Lagos, Nigeria",
        dates: "February 2017 – October 2025",
        groups: [
          {
            title: "HR Operations & Employee Lifecycle",
            points: [
              "Handled onboarding end to end — employment documentation, guarantor forms, academic credentials, payroll setup, and employee files — for a multi-site workforce.",
              "Kept employee records accurate and current in the HR MIS from onboarding through exit.",
              "Coordinated leave processing, HMO administration, and routine employee documentation requests across departments.",
            ],
          },
          {
            title: "Workforce Data Management & Reporting",
            points: [
              "Prepared monthly payroll input by pulling together biometric attendance data, checking line manager submissions, and reconciling leave, deductions, and allowances before salary processing.",
              "Put together monthly workforce and attendance reports in Excel that fed into payroll processing and workforce planning.",
              "Used VLOOKUP, pivot tables, and validation checks to keep payroll, attendance, HMO, and pension data clean and reconciled.",
            ],
          },
          {
            title: "Telecom Administration & Vendor Management",
            points: [
              "Managed around 500 corporate Airtel lines and was the company's main point of contact with the Airtel account management team.",
              "Prepared monthly telecom payment schedules and reconciled recharge allocations in Excel to keep payments accurate.",
              "Sorted out network, connectivity, and service issues to keep field and office teams running.",
              "Processed weekly allowances for Area Sales Managers and Area Service Managers through the Senri app, checking supporting records before payment.",
            ],
          },
        ],
      },
      {
        title: "Teaching Intern (NYSC)",
        org: "National Youth Service Corps",
        location: "Ebonyi State, Nigeria",
        dates: "November 2014 – November 2015",
        groups: [
          {
            points: [
              "Taught Accounting, Commerce, ICT, and Home Economics; prepared lesson plans and class materials.",
              "Planned and ran a three-day skills acquisition programme for the community.",
            ],
          },
        ],
      },
      {
        title: "Assistant Inventory Officer (Internship)",
        org: "Global Investment & Communication",
        location: "Lagos, Nigeria",
        dates: "July 2012 – December 2012",
        groups: [
          {
            points: [
              "Checked stock against purchase orders and supplier invoices, and kept inventory records up to date.",
            ],
          },
        ],
      },
    ],
  },
  links: {
    cv: "/NneOma%20Gibson.pdf", // file lives at public/NneOma Gibson.pdf
    linkedin: "https://www.linkedin.com/in/nnenna-gibson-365600108", // TODO: full https://linkedin.com/in/... URL
    email: "nnennak641@outlook.com",
    phone: "+2348169328534",
  },
  ecosystems: [
    {
      id: "01",
      title: "Data Pipeline Engineering",
      description:
        "Building scalable ETL frameworks that extract and clean raw company data for reliable, automated reporting.",
      stackLabel: "Tech",
      stack: ["Python", "SQL", "PostgreSQL", "GA4"],
    },
    {
      id: "02",
      title: "Business Intelligence",
      description:
        "Translating complex datasets into clean, interactive executive dashboards for real-time decision tracking.",
      stackLabel: "Tech",
      stack: ["Power BI", "Metabase", "Excel"],
    },
    {
      id: "03",
      title: "Process Architecture",
      description:
        "Mapping end-to-end workflows, eliminating operational bottlenecks, and designing standard operating procedures.",
      stackLabel: "Tools",
      stack: ["Visio", "Draw.io", "MS Loop"],
    },
    {
      id: "04",
      title: "Governance & Compliance",
      description:
        "Designing data dictionaries and standard naming conventions to ensure company-wide data quality.",
      stackLabel: "Frameworks",
      stack: ["ISO 9001", "Oracle ERP"],
    },
  ],
  projects: [
    {
      id: "01",
      icon: "📈",
      title: "Website Marketing Analytics Platform",
      status: "Phase 1 complete · Phase 2 planned",
      stack: ["Python", "GA4 API", "PostgreSQL", "Metabase", "SQL"],
      description:
        "Built the organization's first centralized website analytics platform — an end-to-end ETL pipeline that pulls Google Analytics 4 data into PostgreSQL and surfaces it through a five-page executive dashboard, replacing manual reporting with a single source of truth.",
      highlights: [
        "Automated GA4 → Python ETL → PostgreSQL → Metabase, eliminating manual reporting effort",
        "Five-page executive dashboard: performance, acquisition, audience, content & growth",
        "Surfaced that organic search drove ~57% of traffic and Two-Wheeler products led customer interest",
      ],
    },
    {
      id: "02",
      icon: "📱",
      title: "Enterprise Social Media Analytics Platform",
      status: "In progress",
      stack: ["Python", "PostgreSQL", "Power BI", "Meta / LinkedIn / TikTok / YouTube APIs"],
      description:
        "Collaborating with a data engineer to consolidate Facebook, Instagram, LinkedIn, TikTok and YouTube metrics into one PostgreSQL warehouse and Power BI dashboard. Defined the KPI framework and reporting requirements across all five channels.",
      highlights: [
        "Unified five social platforms into a single reporting environment",
        "Defined KPIs for follower growth, reach, engagement and content performance",
      ],
    },
    {
      id: "03",
      icon: "🗂️",
      title: "Enterprise Process Documentation & Improvement",
      status: "Ongoing",
      stack: ["Microsoft Loop", "Visio", "Oracle ERP", "Jira", "Excel"],
      description:
        "Documented and standardized AS-IS business processes across 10+ departments — HR, Payroll, Sales, Production, IT and more — to ready the organization for Oracle ERP and digital transformation.",
      highlights: [
        "Process docs, flowcharts and data mapping tables for 10+ business functions",
        "Established a centralized process repository as the baseline for future automation",
      ],
    },
    {
      id: "04",
      icon: "🎫",
      title: "IT Service Desk Analytics & Data Quality",
      stack: ["Power BI", "Power Query", "Excel"],
      description:
        "Transformed raw IT ticket data into an interactive Power BI dashboard and a data-quality assessment, giving the IT department its first consolidated view of support performance.",
      highlights: [
        "Analyzed 83 tickets across volume, category, priority and resolution status",
        "Identified data-quality gaps blocking reliable SLA and turnaround-time measurement",
      ],
    },
    {
      id: "05",
      icon: "👥",
      title: "HR Lifecycle & Recruitment Portal Requirements",
      stack: ["Draw.io", "Microsoft Loop", "Jira", "Excel"],
      description:
        "Mapped the end-to-end employee lifecycle from recruitment to exit and authored the functional requirements that guided development of the company's HR recruitment portal.",
      highlights: [
        "End-to-end lifecycle maps, business rules and functional requirements documentation",
        "Aligned HR operations with system design working directly with the developer",
      ],
    },
  ],
};
