export const projects = [
  {
    title: 'Monarch Tractor',
    description: 'APIs and cloud infrastructure for autonomous farming systems.',
    tech: ['Python', 'AWS', 'ROS', 'IoT', 'MySQL', 'Flask', 'InfluxDB'],
    link: 'https://www.monarchtractor.com/',
    icon: 'tractor',
    color: '#db2777'
  },
  {
    title: 'Reflect',
    release: 'v1.1.0',
    thumb: '/images/fresh/reflect-thumb.webp',
    stars: 7,
    description: 'Switch AI models and manage plugins from one terminal coding agent.',
    tech: ['Go', 'AI Agents', 'MCP', 'CLI'],
    featured: true,
    link: 'https://github.com/GrayCodeAI/reflect',
    icon: 'bot',
    color: '#e11d48'
  },
  {
    title: 'GraphDone',
    release: 'v0.4.4-alpha',
    thumb: '/images/gallery/graphdone/01-thumb.webp',
    galleryId: 'graphdone',
    stars: 2,
    description: 'Map dependencies so people and AI agents can see which tasks are ready to start.',
    tech: ['TypeScript', 'React', 'GraphQL', 'MCP', 'Cloudflare', 'D1'],
    featured: true,
    link: 'https://graphdone.com/',
    icon: 'git-branch',
    color: '#7c3aed'
  },
  {
    title: 'Smart Power Grid',
    description: 'IoT-based monitoring system for real-time energy management.',
    tech: ['Python', 'Flask', 'FastAPI', 'InfluxDB', 'MQTT'],
    link: null,
    icon: 'zap',
    color: '#ea580c'
  },
  {
    title: 'Awesome Horizon',
    thumb: '/images/gallery/horizon/01-thumb.webp',
    galleryId: 'horizon',
    description:
      'Explore 140,000+ learning resources across science, technology, engineering, art and math.',
    tech: ['Vue.js', 'Vercel', 'Open Source'],
    featured: true,
    link: 'https://awesome-horizon.vercel.app/',
    icon: 'book-open',
    color: '#059669'
  },
  {
    title: 'TaskDone',
    thumb: '/images/gallery/taskdone/01-thumb.webp',
    galleryId: 'taskdone',
    description:
      'Gamified task manager with projects, focus sessions, companions, and co-op challenges.',
    tech: ['TypeScript', 'Next.js', 'SQLite', 'Drizzle', 'Cloudflare'],
    link: null,
    icon: 'check-square',
    color: '#4f46e5'
  },
  {
    title: 'Awesome Skills',
    thumb: '/images/gallery/awesomeskills/01-thumb.webp',
    galleryId: 'awesomeskills',
    description: '5,100+ AI development resources for Systems, Kits, Intelligence.',
    tech: ['TypeScript', 'Next.js', 'Vercel'],
    link: 'https://awesome-skills-eight.vercel.app/',
    icon: 'award',
    color: '#0891b2'
  },
  {
    title: 'Growth',
    thumb: '/images/gallery/growth/01-thumb.webp',
    galleryId: 'growth',
    description: 'Personal growth tracker with habit building, journaling, and progress analytics.',
    tech: ['TypeScript', 'Next.js', 'Analytics'],
    link: null,
    icon: 'sprout',
    color: '#10b981'
  },
  {
    title: 'MindShift',
    thumb: '/images/gallery/mindshift/01-thumb.webp',
    galleryId: 'mindshift',
    description: 'Book summary platform with 1000+ titles, audio summaries, and key takeaways.',
    tech: ['TypeScript', 'Next.js', 'Audio'],
    link: null,
    icon: 'book',
    color: '#8b5cf6'
  },
  {
    title: 'Relay',
    release: 'v1.0.1',
    stars: 4,
    description:
      'Universal LLM provider runtime — one interface for every model: authentication, routing, streaming, retries, and caching. By GrayCodeAI.',
    tech: ['Go', 'LLM Gateway', 'Streaming', 'Open Source'],
    link: 'https://github.com/GrayCodeAI/relay',
    icon: 'network',
    color: '#06b6d4'
  },
  {
    title: 'Trace',
    release: 'v0.0.1',
    thumb: '/images/fresh/trace-thumb.webp',
    stars: 1,
    description:
      'Trace a line of code to the agent turn that changed it, then rewind or fork locally.',
    tech: ['Go', 'SQLite', 'CLI', 'MCP'],
    featured: true,
    link: 'https://usetrace.si/',
    icon: 'activity',
    color: '#9333ea'
  },
  {
    title: 'Vaultly',
    thumb: '/images/fresh/vaultly-thumb.webp',
    description:
      'Credential infrastructure for AI agents — agents can use your keys through approved MCP tools without ever seeing them. Local encrypted vaults, Cloudflare deploys, tamper-evident audit log.',
    tech: ['Rust', 'MCP', 'Cloudflare Workers', 'Encryption'],
    link: 'https://usevaultly.dev/',
    icon: 'lock',
    color: '#14b8a6'
  },
  {
    title: 'Lean Prover',
    thumb: '/images/fresh/lean-prover-site-thumb.webp',
    description:
      'Theorem-proving agent for Lean 4 — give it a theorem and it drafts, compiles and repairs a proof until it type-checks. Terminal app and MCP server.',
    tech: ['Python', 'Lean 4', 'LLM', 'MCP'],
    link: 'https://lean-prover.org/',
    icon: 'square-check',
    color: '#dd8a28'
  },
  {
    title: 'Postly',
    thumb: '/images/gallery/postly/01-thumb.webp',
    galleryId: 'postly',
    description: 'Write a post once, schedule it and publish it across multiple social platforms.',
    tech: ['React', 'Node.js', 'MongoDB', 'AI Agents'],
    featured: true,
    link: 'https://postlysocial.net/',
    icon: 'send',
    color: '#0ea5e9'
  },
  {
    title: 'GATE 2027',
    thumb: '/images/gallery/gate2027/01-thumb.webp',
    galleryId: 'gate2027',
    description:
      'Practice aptitude and engineering math daily, then test your progress with 54 mock exams.',
    tech: ['Next.js', 'TypeScript', 'Analytics', 'Gamification'],
    featured: true,
    link: 'https://gate2027.gateandtech.in/',
    icon: 'graduation-cap',
    color: '#2563eb'
  },
  {
    title: 'GATE And Tech',
    description:
      'Exam preparation platform for GATE and PGEE with practice questions and test series.',
    tech: ['TypeScript', 'Next.js', 'Education'],
    thumb: '/images/gallery/gateandtech/01-thumb.webp',
    galleryId: 'gateandtech',
    link: 'https://gateandtech.in/',
    icon: 'book-open',
    color: '#f59e0b'
  },
  {
    title: 'Tracker',
    thumb: '/images/gallery/tracker/01-thumb.webp',
    galleryId: 'tracker',
    stars: 1,
    description:
      'Kanban-style job application tracker for students — pipeline stages, salary tracking, reminders, and analytics.',
    tech: ['React', 'TypeScript', 'Hono', 'Cloudflare Workers', 'D1'],
    link: 'https://tracker.lakshmanp.com/',
    icon: 'briefcase',
    color: '#eab308'
  },
  {
    title: 'Miles',
    thumb: '/images/fresh/miles-thumb.webp',
    description:
      'Mileage, tolls, expenses, invoices, and income in one workspace for independent work — web app plus background trip tracking on mobile.',
    tech: ['React', 'Hono', 'Cloudflare Workers', 'D1', 'Expo'],
    link: 'https://getmiles.io/',
    icon: 'compass',
    color: '#d97706'
  },
  {
    title: 'Duno',
    thumb: '/images/fresh/duno-thumb.webp',
    description:
      'A persistent AI coworker workspace — assign research, prepare drafts, and review decisions, with context kept in one private workspace.',
    tech: ['TypeScript', 'React', 'Cloudflare Workers', 'D1', 'Durable Objects'],
    link: 'https://getduno.com/',
    icon: 'sparkles',
    color: '#c026d3'
  }
]
