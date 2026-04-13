// CENTRAL CONTENT CONFIG
// ---------------------------------------------
// Edit this file to update ALL portfolio content.
//
// To add a new project:
// 1) Add one more object in `projects.items`.
// 2) Provide name, short, details, image, githubUrl, liveUrl, stack, status.
// 3) No component code changes are required.
// ---------------------------------------------

export const siteContent = {
  personal: {
    name: 'Shikhar Singh',
    title: 'AI Developer | Builder | Future Founder',
    subtitle:
      'I design AI products that feel cinematic, ship fast, and scale like startup infrastructure from day one.',
    heroTagline: 'AI x Startup x Future Systems',
    typingWords: [
      'Building autonomous AI workflows.',
      'Shipping products with startup velocity.',
      'Designing future-ready human interfaces.',
    ],
    ctaPrimary: { label: 'Explore Projects', href: '#projects' },
    ctaSecondary: { label: 'Let\'s Build Together', href: '#contact' },
  },

  navigation: {
    links: [
      { label: 'About', href: '#about' },
      { label: 'Skills', href: '#skills' },
      { label: 'Projects', href: '#projects' },
      { label: 'Contact', href: '#contact' },
    ],
    storyChapters: ['Hero', 'About', 'Skills', 'Projects', 'Contact'],
  },

  about: {
    heading: 'About',
    bio: 'I am a product-minded AI developer blending deep engineering, interaction design, and founder energy. My work sits at the intersection of intelligent systems, storytelling interfaces, and practical automation.',
    cards: [
      {
        title: 'AI Product Thinking',
        description:
          'From idea to MVP, I architect AI features around user value, not hype cycles.',
      },
      {
        title: 'Builder Mentality',
        description:
          'I move quickly across prototyping, full-stack integration, and deployment workflows.',
      },
      {
        title: 'Founder Lens',
        description:
          'I prioritize leverage, defensibility, and execution systems for long-term startup outcomes.',
      },
    ],
  },

  skills: {
    heading: 'Skills',
    categories: [
      {
        name: 'AI and ML',
        items: [
          { label: 'Python', iconKey: 'python' },
          { label: 'PyTorch', iconKey: 'pytorch' },
          { label: 'TensorFlow', iconKey: 'tensorflow' },
          { label: 'OpenAI Stack', iconKey: 'openai' },
        ],
      },
      {
        name: 'Frontend and Experience',
        items: [
          { label: 'React', iconKey: 'react' },
          { label: 'TypeScript', iconKey: 'typescript' },
          { label: 'Three.js', iconKey: 'three' },
          { label: 'Framer Motion', iconKey: 'framer' },
          { label: 'Tailwind CSS', iconKey: 'tailwind' },
        ],
      },
      {
        name: 'Backend and Infra',
        items: [
          { label: 'Node.js', iconKey: 'node' },
          { label: 'FastAPI', iconKey: 'fastapi' },
          { label: 'PostgreSQL', iconKey: 'postgres' },
          { label: 'MongoDB', iconKey: 'mongo' },
          { label: 'Docker', iconKey: 'docker' },
        ],
      },
    ],
  },

  projects: {
    heading: 'Projects',
    intro:
      'A focused portfolio of AI-first products, crafted to solve real problems with bold user experiences.',
    items: [
      {
        name: 'ImpressIQ',
        short: 'AI intelligence layer for personalized outreach and conversion workflows.',
        details:
          'Built a signal-driven platform that scores lead intent, drafts context-aware communication, and creates a measurable conversion loop for modern growth teams.',
        image: '/project-previews/impressiq.svg',
        githubUrl: 'https://github.com/',
        liveUrl: 'https://example.com/',
        stack: ['React', 'Node.js', 'LLM APIs', 'PostgreSQL'],
        status: 'Live Prototype',
      },
      {
        name: 'MicroGPT',
        short: 'Lightweight multi-agent framework for task automation and reasoning.',
        details:
          'Designed modular agents that coordinate goals, memory, and tool-calling to automate repetitive operations with auditability and low latency.',
        image: '/project-previews/microgpt.svg',
        githubUrl: 'https://github.com/',
        liveUrl: 'https://example.com/',
        stack: ['Python', 'FastAPI', 'Vector DB', 'Docker'],
        status: 'In Active Development',
      },
      {
        name: 'Ghiblify',
        short: 'Creative AI app that transforms visuals into stylized cinematic worlds.',
        details:
          'Engineered a media pipeline for style transfer and prompt-controlled generation, optimized for social-ready assets and rapid iteration.',
        image: '/project-previews/ghiblify.svg',
        githubUrl: 'https://github.com/',
        liveUrl: 'https://example.com/',
        stack: ['React', 'Diffusion Models', 'Cloud Storage', 'Serverless'],
        status: 'Beta Launch',
      },
      {
        name: 'Medical Store Automation',
        short: 'Operational intelligence platform for inventory, billing, and compliance.',
        details:
          'Delivered a robust automation suite for retail pharmacy operations, combining live stock monitoring, billing workflows, and predictive alerts.',
        image: '/project-previews/medical-store.svg',
        githubUrl: 'https://github.com/',
        liveUrl: 'https://example.com/',
        stack: ['React', 'Node.js', 'MongoDB', 'Analytics'],
        status: 'Production Ready',
      },
    ],
  },

  contact: {
    heading: 'Contact',
    copy:
      'Building something meaningful in AI, automation, or next-gen product design? Let us shape it together.',
    email: 'shikhar.dev@proton.me',
    social: [
      { label: 'GitHub', iconKey: 'github', href: 'https://github.com/' },
      { label: 'LinkedIn', iconKey: 'linkedin', href: 'https://linkedin.com/' },
      { label: 'Email', iconKey: 'email', href: 'mailto:shikhar.dev@proton.me' },
    ],
  },

  loading: {
    title: 'SHIKHAR OS BOOTING',
    identityLine: 'Identity: Shikhar Singh | Mode: AI Builder Prime',
    runtimeLine: 'Runtime modules online...',
    bootLines: [
      '[BOOT] Initializing Shikhar OS kernel...',
      '[AI] Loading cognitive modules...',
      '[GPU] Syncing holographic scene renderer...',
      '[NET] Establishing founder-mode uplink...',
    ],
  },

  chatbot: {
    title: 'Shikhar AI Assistant',
    launcherLabel: 'AI Copilot',
    inputPlaceholder: 'Ask about projects, stack, or collaboration',
    closeLabel: 'Close',
    sendLabel: 'Send',
    starterMessage:
      'Shikhar AI Assistant online. Ask me about projects, stack, or collaboration.',
    suggestions: [
      'Tell me about ImpressIQ',
      'What can Shikhar build in AI?',
      'How to contact Shikhar?',
    ],
    fallbackResponse:
      'I can help with project details, collaboration scope, tech stack, and next-step recommendations. Try asking about any project by name.',
    responseRules: [
      {
        keywords: ['impressiq'],
        response:
          'ImpressIQ is an AI outreach intelligence system for intent scoring, personalized messaging, and conversion optimization.',
      },
      {
        keywords: ['microgpt'],
        response:
          'MicroGPT is a modular multi-agent framework focused on automation, memory, and reliable tool orchestration.',
      },
      {
        keywords: ['ghiblify'],
        response:
          'Ghiblify is a creative AI studio for cinematic visual style transfer and prompt-guided content generation.',
      },
      {
        keywords: ['medical', 'store'],
        response:
          'Medical Store Automation streamlines billing, inventory, and compliance workflows with predictive alerting.',
      },
      {
        keywords: ['contact', 'email'],
        response:
          'You can reach Shikhar at shikhar.dev@proton.me or use the contact form in the final section.',
      },
      {
        keywords: ['stack', 'tech'],
        response:
          'Core stack includes React, TypeScript, Three.js, Framer Motion, Python, FastAPI, LLM tooling, and cloud deployment workflows.',
      },
    ],
  },
}
