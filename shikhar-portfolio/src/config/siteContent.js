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
    title: 'Aspiring Data Science & AI Engineer',
    subtitle:
      'Focused on building LLM-powered applications, AI agents, and practical GenAI products with real-world impact.',
    heroTagline: 'Lucknow, India | SHIKHAR SINGH',
    typingWords: [
      'Building LLM-based applications and AI agents.',
      'Exploring RAG pipelines with LangChain and FAISS.',
      'Preparing for real-world GenAI product engineering.',
    ],
    ctaPrimary: { label: 'Explore Projects', href: '#projects' },
    ctaSecondary: { label: 'Connect on LinkedIn', href: '#contact' },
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
    bio: 'Aspiring Data Science and AI Engineer with strong foundations in Python, Java, and Data Structures and Algorithms. Currently focused on LLM applications, AI agents, API integrations, and RAG-based systems using LangChain and vector databases.',
    cards: [
      {
        title: 'GenAI Focus',
        description:
          'Hands-on with LLM workflows, prompt engineering, RAG, and LangChain-driven application design.',
      },
      {
        title: 'Education',
        description:
          'B.Tech in Computer Science and Engineering at Bansal Institute of Engineering and Technology (AKTU), Lucknow. Expected 2027, CGPA 8.2.',
      },
      {
        title: 'Career Objective',
        description:
          'Seeking opportunities to contribute to cutting-edge GenAI systems and gain real-world AI product development experience.',
      },
    ],
  },

  skills: {
    heading: 'Skills',
    categories: [
      {
        name: 'AI and Data',
        items: [
          { label: 'Python', iconKey: 'python' },
          { label: 'Prompt Engineering', iconKey: 'openai' },
          { label: 'LangChain', iconKey: 'openai' },
          { label: 'RAG', iconKey: 'openai' },
          { label: 'FAISS (Learning)', iconKey: 'openai' },
        ],
      },
      {
        name: 'Programming',
        items: [
          { label: 'Java', iconKey: 'java' },
          { label: 'JavaScript', iconKey: 'javascript' },
          { label: 'Node.js', iconKey: 'node' },
          { label: 'Express.js', iconKey: 'express' },
          { label: 'FastAPI (Learning)', iconKey: 'fastapi' },
        ],
      },
      {
        name: 'Tools and Fundamentals',
        items: [
          { label: 'MongoDB', iconKey: 'mongo' },
          { label: 'SQL (Basics)', iconKey: 'sql' },
          { label: 'Git', iconKey: 'git' },
          { label: 'VS Code', iconKey: 'vscode' },
          { label: 'DSA (Java)', iconKey: 'java' },
          { label: 'OOP and API Design', iconKey: 'apidesign' },
        ],
      },
      {
        name: 'Current Portfolio Stack',
        items: [
          { label: 'React', iconKey: 'react' },
          { label: 'TypeScript', iconKey: 'typescript' },
          { label: 'Three.js', iconKey: 'three' },
          { label: 'Framer Motion', iconKey: 'framer' },
          { label: 'Tailwind CSS', iconKey: 'tailwind' },
          { label: 'Docker', iconKey: 'docker' },
          { label: 'PostgreSQL', iconKey: 'postgres' },
          { label: 'MongoDB', iconKey: 'mongo' },
        ],
      },
    ],
  },

  projects: {
    heading: 'Projects',
    intro:
      'Selected projects showcasing LLM apps, AI product experiments, and full-stack implementation skills.',
    items: [
      {
        name: 'PDF Chatbot (LangChain + FAISS + FastAPI)',
        short: 'AI chatbot for PDF interaction using retrieval-augmented generation workflows.',
        details:
          'Building an AI-powered chatbot that lets users upload PDFs and ask context-aware questions through LangChain workflows, FAISS semantic retrieval, and FastAPI backend APIs.',
        image: '/project-previews/pdf-chatbot.svg',
        githubUrl: 'https://github.com/',
        liveUrl: 'https://example.com/',
        stack: ['LangChain', 'FAISS', 'FastAPI', 'RAG'],
        status: 'In Development',
      },
      {
        name: 'AI Resume Builder',
        short: 'AI-powered resume generator using GPT APIs and prompt pipelines.',
        details:
          'Developed a resume generation tool with structured prompt workflows, API integration, and responsive UI to produce professional resume drafts quickly.',
        image: '/project-previews/ai-resume-builder.svg',
        githubUrl: 'https://github.com/',
        liveUrl: 'https://example.com/',
        stack: ['GPT APIs', 'Prompt Engineering', 'Frontend', 'API Integration'],
        status: 'Completed',
      },
      {
        name: 'VibeCheck AI',
        short: 'AI utility for face rating, tone enhancement, and chat generation.',
        details:
          'Built a personalized AI experience by combining face analytics concepts, tone enhancement, and real-time LLM-based response generation.',
        image: '/project-previews/vibecheck-ai.svg',
        githubUrl: 'https://github.com/',
        liveUrl: 'https://example.com/',
        stack: ['LLM APIs', 'JavaScript', 'Realtime Interaction'],
        status: 'Prototype',
      },
      {
        name: 'Ghiblify - AI Image Generator',
        short: 'Web app to transform images into Ghibli-style artworks.',
        details:
          'Created an end-to-end image transformation pipeline from upload to stylized output using pretrained AI models and web-based UX.',
        image: '/project-previews/ghiblify.svg',
        githubUrl: 'https://github.com/',
        liveUrl: 'https://example.com/',
        stack: ['AI Models', 'Image Processing', 'Web App'],
        status: 'Completed',
      },
      {
        name: 'AI Interview Preparation System',
        short: 'AI-based mock interview platform with dynamic question generation.',
        details:
          'Developed a mock interview system that generates interview questions dynamically and applies evaluation logic for practice and feedback workflows.',
        image: '/project-previews/ai-interview-system.svg',
        githubUrl: 'https://github.com/',
        liveUrl: 'https://example.com/',
        stack: ['AI Question Generation', 'System Design', 'Evaluation Logic'],
        status: 'In Progress',
      },
    ],
  },

  contact: {
    heading: 'Contact',
    copy:
      'Open to internship and collaboration opportunities in Data Science, GenAI, and AI product development.',
    email: 'shikhar71615@gmail.com',
    social: [
      { label: 'GitHub', iconKey: 'github', href: 'https://github.com/shikhar3dev' },
      { label: 'LinkedIn', iconKey: 'linkedin', href: 'https://www.linkedin.com/in/shikhar-singh-157166358/' },
      { label: 'Email', iconKey: 'email', href: 'mailto:shikhar71615@gmail.com' },
      { label: 'Phone', iconKey: 'phone', href: 'tel:+916392305235' },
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
      'Tell me about the PDF Chatbot project',
      'What are Shikhar\'s AI skills?',
      'How to contact Shikhar?',
    ],
    fallbackResponse:
      'I can help with project details, collaboration scope, tech stack, and next-step recommendations. Try asking about any project by name.',
    responseRules: [
      {
        keywords: ['pdf', 'chatbot', 'langchain', 'faiss'],
        response:
          'The PDF Chatbot project uses LangChain, FAISS, and FastAPI to let users upload PDFs and get context-aware answers with a RAG pipeline.',
      },
      {
        keywords: ['resume', 'builder'],
        response:
          'AI Resume Builder generates professional resumes using GPT APIs and structured prompt workflows.',
      },
      {
        keywords: ['vibecheck', 'vibe'],
        response:
          'VibeCheck AI focuses on face rating concepts, tone enhancement, and chat generation with real-time intelligent responses.',
      },
      {
        keywords: ['ghiblify', 'image'],
        response:
          'Ghiblify transforms images into Ghibli-style artwork using pretrained models and a complete upload-to-output pipeline.',
      },
      {
        keywords: ['interview'],
        response:
          'The AI Interview Preparation System generates dynamic interview questions and includes evaluation logic for mock interview practice.',
      },
      {
        keywords: ['contact', 'email'],
        response:
          'You can reach Shikhar at shikhar71615@gmail.com or call +91 6392305235. You can also use the contact form.',
      },
      {
        keywords: ['stack', 'tech'],
        response:
          'Core skills include Python, Java, JavaScript, LangChain, RAG, FAISS, FastAPI, Node.js, Express.js, MongoDB, SQL basics, and DSA in Java.',
      },
    ],
  },
}
