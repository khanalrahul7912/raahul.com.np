/**
 * js/data.js — SECTION CONTENT
 * ==============================
 * Edit this file to update the content of each section.
 * Personal info (name, email, links) lives in js/config.js.
 * No need to touch HTML or CSS for text/list updates.
 *
 * Sections:
 *   HERO         → Hero stats counter and description
 *   TYPEWRITER   → Rotating phrases in the hero terminal
 *   ABOUT        → About section paragraphs, terminal lines, skill tags
 *   EXPERIENCE   → Work experience (companies + roles)
 *   SKILLS       → Technical skill cards
 *   TOOLS        → Tools & Technologies grid
 *   EDUCATION    → Academic background cards
 *   TRAINING     → Training & certificates attended (combined — each entry has year + certDriveId)
 *
 * NOTE: Fields marked "supports basic HTML" may contain
 *       <strong>, <em>, and <a href="..."> tags.
 *       All other fields are plain text only.
 */

/* ─────────────────────────────────────────────────────
   HERO
───────────────────────────────────────────────────── */
const HERO = {
  /** Plain-text description shown below the terminal prompt. */
  description:
    'I look after identity, monitoring and vulnerability work on the security team at one of ' +
    'Nepal\'s largest ISPs, and help the server team with Linux, Xen and day-to-day operations.',

  /** Stats counters shown in the hero. target = number, suffix = unit string. */
  stats: [
    { target: 4,    suffix: '+ yrs', label: 'In IT & ISP Ops' },
    { target: 2,    suffix: '+ yrs', label: 'In InfoSec'      },
    { target: 5000, suffix: '+',     label: 'AD Users Managed' },
    { target: 25,   suffix: '+',     label: 'Team Led'        },
  ],
};

/* ─────────────────────────────────────────────────────
   TYPEWRITER PHRASES
   Rotating lines typed out in the hero terminal.
───────────────────────────────────────────────────── */
const TYPEWRITER_PHRASES = [
  'Information Security Analyst',
  'Defensive Security & SIEM',
  'Linux & Active Directory Admin',
  'Vulnerability Management & Compliance',
];

/* ─────────────────────────────────────────────────────
   ABOUT
───────────────────────────────────────────────────── */
const ABOUT = {
  /**
   * Paragraphs shown in the About section.
   * Supports basic HTML: <strong>, <em>, <a href="...">.
   * Each string is one paragraph.
   */
  intro: [
    'Most of my day goes to Active Directory and Group Policy for about 5,000 staff accounts, ' +
    'Wazuh and Guardsix alerts, OpenVAS and Nessus scans across 100+ servers, and CIS hardening. ' +
    'I have worked on two external and four internal NTA audit cycles, and I also take server team ' +
    'work: Linux, Xen clusters, physical servers, firewall rules and DNS.',

    'I started at WorldLink in March 2022 on the support desk, hired through its vendor Kalash ' +
    'Services. I became a team leader, moved to L2 network monitoring, and joined the information ' +
    'security team in January 2025. In 2026 I was part of the team that moved WorldLink\'s servers ' +
    'and services to another data centre, and received a Token of Recognition for it.',

    'Outside WorldLink I work part-time as a technical officer at ' +
    '<a href="https://tech.nepodium.com">Podium Technology</a>, a small IT services startup. ' +
    'I have a BCA from Pokhara University. I am now learning the basics of penetration testing, ' +
    'mainly to understand the attacks I defend against.',
  ],

  /**
   * Lines shown inside the terminal card in the About section.
   * Each line has a cmd (green prompt text) and output (response text).
   * Add className: 't-success' to make the output text green.
   */
  terminalLines: [
    { cmd: '$ whoami',             output: 'Rahul Khanal — Information Security Analyst' },
    { cmd: '$ cat focus.txt',      output: 'Defensive Security | IAM | SIEM | Compliance | SysAdmin' },
    { cmd: '$ cat learning.txt',   output: 'Penetration testing fundamentals' },
    { cmd: '$ cat location.txt',   output: 'Kalanki, Kathmandu, Nepal 🇳🇵' },
    { cmd: '$ echo $STATUS',       output: 'Open for opportunities ✓', className: 't-success' },
  ],

  /**
   * Small pill-shaped tags shown below the terminal card.
   * Plain text only.
   */
  tags: [
    'Active Directory', 'Group Policy', 'Wazuh', 'Guardsix SIEM', 'OpenVAS / Nessus',
    'CIS Hardening', 'Linux', 'Xen', 'NTA Compliance', 'Team Leadership',
  ],
};

/* ─────────────────────────────────────────────────────
   EXPERIENCE
   Each company has:
     company     – display name
     logo        – 2-3 char abbreviation shown in badge
     color       – badge background color (hex)
     type        – employment type
     duration    – total duration string
     url         – company website (use '#' if none)
     roles[]     – list of roles at this company
       .title        – job title
       .period       – date range string
       .duration     – duration string
       .location     – location string
       .current      – true/false (shows "Current" badge)
       .description  – short paragraph
       .responsibilities[] – bullet points
       .tags[]       – skill tags
───────────────────────────────────────────────────── */
const EXPERIENCE = [
  {
    company: 'WorldLink Communications',
    logo: 'WL',
    color: '#0060AF',
    logoUrl: 'assets/logos/worldlink.svg',
    type: 'Full-time',
    duration: '4 yrs 9 mos',
    startDate: '2022-03',   /* ← enables dynamic company-total duration */
    location: 'Jawalakhel, Lalitpur, Nepal',
    url: 'https://worldlink.com.np',
    roles: [
      {
        title: 'Assistant Information Security Analyst',
        period: 'Jan 2026 – Present',
        duration: '1 yr',
        startDate: '2026-01',   /* ← enables dynamic role duration */
        location: 'Jawalakhel, Lalitpur · On-site',
        current: true,
        description:
          'Information security team, with regular server team duties.',
        responsibilities: [
          'Manage Active Directory and Group Policy for 5,000+ users, including access requests and permissions. Also Microsoft Entra ID and Exchange (ECP).',
          'Built a Flask web app that HR and administrators use to create and manage AD user accounts.',
          'Monitor alerts in Wazuh (100+ endpoints) and Guardsix (formerly LogPoint) SIEM.',
          'Run OpenVAS and Nessus scans on 100+ servers, triage the findings and follow up on patching. Use an AI agent to automate routine checks and look up fixes.',
          'Harden Linux and Windows servers to CIS benchmarks.',
          'Worked on NTA (Nepal Telecommunications Authority) audit reports and evidence for 2 external and 4+ internal audit cycles. Help draft technical security policies aligned with ISO 27001.',
          'Part of the team that migrated WorldLink\'s servers and services to another data centre; received a Token of Recognition (Aug 2026).',
          'Server team: physical server installation and RAM/CPU/storage upgrades, Xen HA clusters, Linux troubleshooting, Palo Alto security rules, Imperva WAF, nginx/cPanel hosting, Cloudflare DNS and Extreme switch VLAN/port changes.',
        ],
        tags: ['Active Directory', 'Group Policy', 'Wazuh', 'Guardsix SIEM', 'OpenVAS', 'Nessus', 'CIS Benchmarks', 'Linux', 'Xen', 'NTA Compliance'],
      },
      {
        title: 'Junior Information Security Analyst',
        period: 'Jan 2025 – Jan 2026',
        duration: '1 yr',
        location: 'Jawalakhel, Lalitpur · On-site',
        current: false,
        description:
          'Joined the security team from network operations and learned the work on the job.',
        responsibilities: [
          'Managed AD user accounts, group memberships and GPOs.',
          'Ran scheduled vulnerability scans and reported findings to the senior analyst.',
          'Documented incidents and troubleshooting steps; supported audits and policy updates.',
          'Supported the server team with Linux and Windows administration, mail, web and DNS.',
        ],
        tags: ['Access Management', 'Vulnerability Scanning', 'Linux', 'Windows Server', 'Documentation'],
      },
      {
        title: 'Team Leader – L2 Support & Retail Monitoring',
        period: 'Sep 2023 – Jan 2025',
        duration: '1 yr 5 mos',
        location: 'Lalitpur, Nepal',
        current: false,
        description:
          'Led L2 support and monitoring of OLT/GPON outages with nationwide operations teams.',
        responsibilities: [
          'Monitored OLT, master and distribution outages and assigned them to branch ONM teams.',
          'Coordinated with nationwide ONM teams on OLT, GPON and MS/DS issues; escalated to NOC, server and programming teams.',
          'Kept affected customers updated by SMS, push notification and email; maintained daily reports.',
        ],
        tags: ['Network Monitoring', 'OLT / GPON', 'L2 Troubleshooting', 'Incident Coordination', 'Team Leadership'],
      },
      {
        title: 'Team Leader – WorldLink Support',
        period: 'Feb 2023 – Sep 2023',
        duration: '8 mos',
        location: 'Lalitpur, Nepal',
        current: false,
        description:
          'Employed through Kalash Services Pvt. Ltd., WorldLink\'s outsourced support vendor. ' +
          'Led a team of 25–30 representatives handling WorldLink customer support.',
        responsibilities: [
          'Coached the team on technical and soft skills to meet daily, weekly and monthly KPIs.',
          'Escalated mass technical issues to the L2 team and gave product retraining where needed.',
        ],
        tags: ['Team Leadership', 'Coaching', 'KPI Management', 'Technical Support'],
      },
      {
        title: 'IT Support Representative (L1)',
        period: 'Mar 2022 – Feb 2023',
        duration: '11 mos',
        location: 'Lalitpur, Nepal · Hybrid',
        current: false,
        description:
          'Employed through Kalash Services Pvt. Ltd., WorldLink\'s outsourced support vendor. ' +
          'Inbound technical and customer support for WorldLink internet subscribers.',
        responsibilities: [
          'Resolved internet connectivity and service issues by phone; escalated unresolved cases.',
          'Mentored newly hired agents.',
        ],
        tags: ['Technical Support', 'Internet Troubleshooting', 'Customer Service'],
      },
    ],
  },
  {
    company: 'Podium Technology',
    logo: 'PT',
    color: '#7c3aed',
    type: 'Part-time',
    duration: '2 mos',
    startDate: '2026-10',
    location: 'Kathmandu, Nepal · Sydney, Australia',
    url: 'https://tech.nepodium.com',
    roles: [
      {
        title: 'Technical Officer (part-time)',
        period: 'Oct 2026 – Present',
        duration: '2 mos',
        startDate: '2026-10',
        location: 'Kathmandu · Remote',
        current: true,
        description:
          'Part-time technical role at a small IT services startup (websites, hosting, email, IT support).',
        responsibilities: [
          'Handle technical work and manage regular day-to-day operations.',
          'Build internal tools for the business: CRM, ERP, LMS and a bulk-mail system.',
          'Look after hosting, domains, email and security basics for client sites.',
        ],
        tags: ['Operations', 'Python', 'Web Hosting', 'Internal Tools'],
      },
    ],
  },
  {
    company: 'Earlier experience',
    logo: '…',
    color: '#64748b',
    type: 'Part-time / Full-time',
    duration: '2018 – 2021',
    location: 'Kathmandu, Nepal',
    url: '#',
    roles: [
      {
        title: 'Part-Time Math & Science Tutor (self-employed)',
        period: 'Aug 2018 – Aug 2021',
        duration: '3 yrs',
        location: 'Kathmandu, Nepal',
        current: false,
        description: 'Tutored SEE (Grade 10) and lower-level students in mathematics and science.',
        responsibilities: [],
        tags: ['Teaching', 'Mentoring'],
      },
      {
        title: 'Waiter – Woodapple Hotel',
        period: 'Jul 2020 – Aug 2021',
        duration: '1 yr 2 mos',
        location: 'Kathmandu, Nepal',
        current: false,
        description: 'Served international guests in the cafeteria and dining hall.',
        responsibilities: [],
        tags: ['Customer Service'],
      },
      {
        title: 'Field Sales Representative – HariOm Emporium',
        period: 'May 2019 – Jul 2020',
        duration: '1 yr 3 mos',
        location: 'New Road, Kathmandu',
        current: false,
        description: 'Visited wholesale clothing clients across several districts of Nepal.',
        responsibilities: [],
        tags: ['Sales', 'Customer Relations'],
      },
    ],
  },
];

/* ─────────────────────────────────────────────────────
   SKILLS
───────────────────────────────────────────────────── */
const SKILLS = [
  {
    icon: '🛡️',
    title: 'Security Operations',
    sub: 'Monitoring | Vulnerability Management',
    items: ['Wazuh (100+ endpoints)', 'Guardsix (LogPoint) SIEM', 'OpenVAS', 'Nessus', 'Vulnerability Triage & Patch Tracking', 'CIS Benchmark Hardening', 'Incident Documentation'],
  },
  {
    icon: '🔑',
    title: 'Identity & Access',
    sub: 'Directory | Mail',
    items: ['Active Directory', 'Group Policy', 'Access Management (5,000+ users)', 'Microsoft Entra ID (basic)', 'Exchange (ECP)'],
  },
  {
    icon: '📋',
    title: 'Governance & Compliance',
    sub: 'Audit | Policy',
    items: ['NTA Audits (2 external, 4+ internal)', 'ISO 27001-aligned Policies', 'Technical Security Policy Drafting'],
  },
  {
    icon: '🖥️',
    title: 'Systems & Infrastructure',
    sub: 'Linux | Virtualisation | Hosting',
    items: ['Linux Server Administration', 'Xen Hypervisor (HA clusters)', 'Physical Servers (install & upgrades)', 'nginx', 'cPanel', 'Cloudflare DNS', 'MySQL (queries)'],
  },
  {
    icon: '🌐',
    title: 'Network & Perimeter',
    sub: 'Firewall | WAF | Switching',
    items: ['Palo Alto Security Rules', 'Imperva WAF', 'Extreme Switches (VLAN, ports, FDB)', 'tcpdump', 'TCP/IP', 'OLT / GPON (ISP ops)'],
  },
  {
    icon: '⌨️',
    title: 'Scripting & Development',
    sub: 'Automation | Internal Tools',
    items: ['Bash', 'PowerShell (basic)', 'Python (Flask)', 'PHP (Laravel)', 'Git', 'vim / tmux', 'AI-assisted Automation'],
  },
  {
    icon: '🤝',
    title: 'Leadership',
    sub: 'Teams | Operations',
    items: ['Team Leadership (25–30)', 'Coaching', 'Incident Coordination'],
  },
];

/* ─────────────────────────────────────────────────────
   TOOLS
   Each entry:
     name   – display name
     si     – Simple Icons slug (https://simpleicons.org), or '' for emoji fallback
     abbr   – 2-char fallback abbreviation if no SI icon
     color  – hex color for SI icon (without #), also used for abbr badge
     emoji  – emoji shown when no SI icon (if si is '')
   To add a new tool: copy a line and fill in the fields.
───────────────────────────────────────────────────── */
const TOOLS = [
  // ── Security ──────────────────────────────────────
  { name: 'Wazuh',        si: '',                color: '005571', abbr: 'WZ', emoji: '🛡️' },
  { name: 'Guardsix SIEM', si: '',               color: '1f6feb', abbr: 'GS', emoji: '📊' },
  { name: 'Nessus',       si: 'tenable',         color: '00b4e6', abbr: 'NS' },
  { name: 'OpenVAS',      si: '',                color: '2e8b57', abbr: 'OV', emoji: '🔍' },
  { name: 'Palo Alto',    si: 'paloaltonetworks', color: 'FA582C', abbr: 'PA' },
  { name: 'Imperva WAF',  si: '',                color: '0070C0', abbr: 'IW', emoji: '🔒' },
  { name: 'Cloudflare',   si: 'cloudflare',      color: 'F38020', abbr: 'CF' },

  // ── Identity & Mail ───────────────────────────────
  { name: 'Active Directory', si: 'windows',     color: '0078D4', abbr: 'AD' },
  { name: 'Microsoft Entra ID', si: '',          color: '0078D4', abbr: 'EN', emoji: '🔑' },
  { name: 'Exchange',     si: '',                color: '0078D4', abbr: 'EX', emoji: '✉️' },

  // ── Systems ───────────────────────────────────────
  { name: 'Linux',        si: 'linux',           color: 'FCC624', abbr: 'LX' },
  { name: 'Xen',          si: '',                color: 'e11d48', abbr: 'XN', emoji: '🗄️' },
  { name: 'nginx',        si: 'nginx',           color: '009639', abbr: 'NX' },
  { name: 'cPanel',       si: 'cpanel',          color: 'FF6C2C', abbr: 'CP' },
  { name: 'MySQL',        si: 'mysql',           color: '4479A1', abbr: 'MY' },
  { name: 'tcpdump',      si: '',                color: '4e9a06', abbr: 'TC', emoji: '📦' },
  { name: 'Extreme Switches', si: '',            color: '7c3aed', abbr: 'XS', emoji: '🔀' },

  // ── Scripting & Dev ───────────────────────────────
  { name: 'Bash',         si: 'gnubash',         color: '4EAA25', abbr: 'SH' },
  { name: 'PowerShell',   si: 'powershell',      color: '5391FE', abbr: 'PS' },
  { name: 'Python',       si: 'python',          color: '3776AB', abbr: 'PY' },
  { name: 'Laravel',      si: 'laravel',         color: 'FF2D20', abbr: 'LV' },
  { name: 'Git / GitHub', si: 'git',             color: 'F05032', abbr: 'GT' },
  { name: 'Vim',          si: 'vim',             color: '019733', abbr: 'VI' },
];

/* ─────────────────────────────────────────────────────
   EDUCATION
───────────────────────────────────────────────────── */
const EDUCATION = [
  {
    emoji: '🎓',
    degree: 'Bachelor of Computer Application (BCA)',
    school: 'Pokhara University',
    detail: 'Nepal College of Information Technology (NCIT), Lalitpur',
    period: '2021 – 2025',
    status: 'completed',
    statusLabel: '✓ Completed',
    logoAbbr: 'PU',
    logoColor: '#8B0000',
    logoUrl: 'assets/logos/pokhara-university.svg',
    url: 'https://pu.edu.np',
  },
  {
    emoji: '📚',
    degree: '+2 Science (Higher Secondary)',
    school: 'Gyanodaya Secondary School, Bafal, Kathmandu',
    detail: 'Computer Science as a major subject',
    period: 'Completed January 2020',
    status: 'completed',
    statusLabel: '✓ Completed',
    logoAbbr: 'GS',
    logoColor: '#0891b2',
    logoUrl: 'assets/logos/gyanodaya.svg',
    url: 'https://www.gyanodayanepal.edu.np',
  },
];

/* ─────────────────────────────────────────────────────
   TRAINING
   certFile: real certificate PDF in assets/certificates/ ('' = no button)
───────────────────────────────────────────────────── */
const TRAINING = [
  {
    icon: '🌐',
    name: 'Network Security Workshop (hands-on labs)',
    issuer: 'npNOG with APNIC and ICANN',
    duration: '',
    year: '2026',
    certFile: '',
    certDriveId: '',
  },
  {
    icon: '🧪',
    name: 'Ethical Hacker (34 labs, intermediate)',
    issuer: 'Cisco Networking Academy',
    duration: '70 hours',
    year: '2026',
    certFile: '',
    certDriveId: '',
  },
  {
    icon: '🛡️',
    name: 'Cyber Security Defensive (IDS/IPS)',
    issuer: 'CodeIT',
    duration: '',
    year: '2025',
    certFile: '',
    certDriveId: '',
  },
  {
    icon: '🤖',
    name: 'Foundational Data Science & Machine Learning',
    issuer: 'Omdena Academy with National Innovation Center, Nepal',
    duration: '6 months',
    year: '2025',
    certFile: '',
    certDriveId: '',
  },
  {
    icon: '🔒',
    name: 'Cyber Security',
    issuer: 'Kathmandu Metropolitan City (SEEP)',
    duration: '100 hours',
    year: '2025',
    certFile: 'assets/certificates/certificate-kmc-cybersecurity.pdf',
    certDriveId: '',
  },
  {
    icon: '📘',
    name: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    duration: '',
    year: '2025',
    certFile: 'assets/certificates/certificate-cisco-intro-cybersecurity.pdf',
    certDriveId: '',
  },
  {
    icon: '🌿',
    name: 'Full Stack Web Development (Laravel)',
    issuer: 'CodeIT',
    duration: '1 month',
    year: '2025',
    certFile: 'assets/certificates/certificate-laravel.pdf',
    certDriveId: '',
  },
];

/*
 * CERTIFICATES — merged into TRAINING above.
 * Each TRAINING entry now has a `year` field (year received) and a
 * `certDriveId` field (Google Drive file ID for the certificate).
 * This array is kept empty for backward compatibility with render.js.
 */
const CERTIFICATES = [];
