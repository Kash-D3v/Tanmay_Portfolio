export const projects = [
  {
    name: 'Synfiction',
    kind: 'Production GenAI Platform',
    stack: ['Node.js', 'React', 'MongoDB', 'Redis', 'BullMQ', 'Stripe', 'GCP', 'LLM/GenAI APIs'],
    metrics: ['1K+ generations/day', '14+ queues', '40% faster processing'],
    star: {
      situation:
        'Building real-world GenAI products required reliable orchestration across image/video/character workflows, not just single API calls.',
      task:
        'Design and ship a production-grade platform that can scale workloads, manage credits/subscriptions, and run complex pipelines safely.',
      action:
        'Built a scalable Node.js backend and engineered distributed job orchestration using BullMQ + Redis (14+ queues). Implemented credit management, subscription billing, and a node-based workflow engine designed for horizontal scaling and asynchronous execution.',
      result:
        'Supported 1K+ generations/day and reduced processing time by ~40% while enabling scalable, resilient AI pipelines.',
    },
    links: [],
  },
  {
    name: 'University Recruitment Platform',
    kind: 'Placement Management System',
    stack: ['PHP', 'MySQL', 'JavaScript'],
    metrics: ['10K+ students', '40% less manual coordination'],
    star: {
      situation:
        'University placement workflows were difficult to manage at scale with manual coordination and fragmented tracking.',
      task:
        'Build backend infrastructure to manage users, placement tracking, and analytics for a large student base.',
      action:
        'Designed backend modules for student/company management, placement workflow tracking, and reporting/analytics with scalable data modeling.',
      result:
        'Supported 10K+ students and reduced manual coordination time by ~40%.',
    },
    links: [],
  },
  {
    name: 'High-Scale Trading Performance Optimization',
    kind: 'Backend Optimization (Enterprise)',
    stack: ['PostgreSQL', 'Stored Procedures', 'Indexing', 'Triggers'],
    metrics: ['300K+ users', '3–4.5M weekly txns', '60% performance uplift'],
    star: {
      situation:
        'High transaction volume created backend latency bottlenecks under real production traffic.',
      task:
        'Improve latency and throughput without sacrificing correctness.',
      action:
        'Identified bottleneck queries and implemented database-side optimizations (stored procedures, triggers, indexing) to cut hot-path costs.',
      result:
        'Improved backend performance by ~60% under production load.',
    },
    links: [],
  },
]

