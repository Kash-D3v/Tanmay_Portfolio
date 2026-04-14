export const experience = [
  {
    company: 'EP Soft Pvt. Ltd.',
    role: 'Full-stack Developer',
    dates: 'Jun 2024 — Present',
    location: 'Jaipur, Rajasthan',
    stack: ['Laravel', 'MySQL', 'PostgreSQL', 'MongoDB', 'Docker', 'GitHub'],
    star: [
      {
        situation:
          'Loan operations needed faster onboarding, approvals, disbursals, and reporting—manual steps created delays and inconsistency.',
        task: 'Deliver a robust loan management system quickly with reliable workflow automation.',
        action:
          'Designed and built end-to-end modules for onboarding → credit approvals → disbursals → reporting, aligning data models and permissions to real operations.',
        result:
          'Shipped in ~3 months, improved operational efficiency by ~45%, and reduced manual overhead.',
      },
      {
        situation:
          'A crypto trading platform experienced backend latency under high transaction volume.',
        task: 'Improve backend performance while keeping correctness and availability.',
        action:
          'Implemented stored procedures, triggers, and indexing strategies; identified high-cost queries and tuned execution paths.',
        result:
          'Reduced latency and improved backend performance by ~60% for 300K+ users and 3–4.5M weekly transactions.',
      },
      {
        situation:
          'An EdTech client needed higher-volume, more flexible score communication without manual effort.',
        task: 'Automate score calculation and email delivery with customizable templates.',
        action:
          'Built a mailing automation pipeline using MongoDB-backed templates and dynamic score computation to generate consistent outbound messaging.',
        result:
          'Increased communication throughput by ~40%.',
      },
      {
        situation:
          'Data workloads outgrew MySQL and required stronger text search and performance characteristics.',
        task: 'Migrate to PostgreSQL and improve query performance for high-volume workloads.',
        action:
          'Planned and executed migration; leveraged PostgreSQL features like `tsvector`, unlogged tables, and in-memory caching to reduce hot-path latency.',
        result:
          'Improved query performance and enabled better handling of high-volume data workloads.',
      },
    ],
  },
  {
    company: 'Nanoinfomatrix LLP',
    role: 'Software Engineer',
    dates: 'Nov 2022 — May 2024',
    location: 'Jaipur, Rajasthan',
    stack: ['PHP', 'Node.js', 'MariaDB', 'REST APIs', 'SAML', 'Shell Scripting'],
    star: [
      {
        situation:
          'Clients needed well-documented backend services for integrating multiple third-party systems.',
        task: 'Build REST APIs with clear, reliable documentation to speed integrations.',
        action:
          'Architected and implemented RESTful services and produced comprehensive integration documentation and examples.',
        result:
          'Improved client onboarding speed by ~20%.',
      },
      {
        situation: 'A Node.js service suffered memory leaks, causing downtime and instability.',
        task: 'Stabilize the system and reduce downtime.',
        action:
          'Diagnosed memory growth patterns, fixed leak sources, and hardened runtime behavior to prevent recurrence.',
        result: 'Reduced downtime by ~40%.',
      },
      {
        situation:
          'Authentication needed to support enterprise SSO workflows across different SAML profiles and bindings.',
        task: 'Implement flexible SSO for multiple SAML scenarios.',
        action:
          'Designed and implemented both IDP- and SP-initiated SAML flows with multiple bindings (POST, Artifact, Redirect), ensuring secure and smooth login experiences.',
        result: 'Improved login efficiency by ~30%.',
      },
      {
        situation:
          'Delivery required automation and operational tooling for certificate management and client-facing dashboards.',
        task: 'Improve delivery speed and reduce bugs through better full-stack tooling.',
        action:
          'Built and maintained a client-facing product dashboard and used shell scripting to automate repetitive operational workflows.',
        result:
          'Boosted delivery efficiency by ~30% and reduced bugs by ~20%.',
      },
    ],
  },
  {
    company: 'Western Digital',
    role: 'Software Developer Intern',
    dates: 'Apr 2022 — Jun 2022',
    location: 'Bengaluru, Karnataka',
    stack: ['Node.js', 'MongoDB', 'AWS S3', 'SSO'],
    star: [
      {
        situation:
          'Users needed seamless authentication and file operations across systems.',
        task: 'Implement SSO and improve file management workflows.',
        action:
          'Integrated SSO with MongoDB authentication and built AWS S3 upload/download flows using Node.js.',
        result:
          'Improved cross-site accessibility and user experience by ~25%, and improved data management efficiency by ~35%.',
      },
    ],
  },
]

