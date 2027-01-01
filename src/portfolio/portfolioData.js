const advancedTaskAppUrl = `${import.meta.env.BASE_URL}advanced-task-productivity-app/`
const portfolioWebsiteUrl = 'https://pr2102.github.io/rustom2720003/'
const profilePhotos = [
  {
    src: `${import.meta.env.BASE_URL}profile/Rustom_Profile3.png`,
    objectPosition: '50% 25%',
  },
]
const profilePhotoFallbackUrl = `${import.meta.env.BASE_URL}profile/rustom-profile-photo.svg`
const whatsappMessage = encodeURIComponent(
  'Hi Rustom, I visited your portfolio and would like to connect with you.',
)
const whatsappUrl = `https://wa.me/918318054003?text=${whatsappMessage}`

export const profile = {
  name: 'Rustom Singh Yadav',
  title: 'Enterprise Software Developer',
  company: 'Oracle Financial Services Software Ltd.',
  experience: 'Close to 4 years',
  location: 'Pune, India',
  phoneDisplay: '8468020998',
  phoneHref: 'tel:+918468020998',
  whatsappDisplay: '8318054003',
  whatsappHref: whatsappUrl,
  email: 'rustom2720003@gmail.com',
  emailHref: 'mailto:rustom2720003@gmail.com',
  linkedinDisplay: 'linkedin.com/in/rustom-singh-yadav-9a717a173',
  linkedinUrl: 'https://www.linkedin.com/in/rustom-singh-yadav-9a717a173/',
  websiteDisplay: 'pr2102.github.io/rustom2720003',
  websiteUrl: portfolioWebsiteUrl,
  photoSrc: profilePhotos[0].src,
  photoGallery: profilePhotos,
  photoFallbackSrc: profilePhotoFallbackUrl,
  photoAlt: 'Profile photo of Rustom Singh Yadav',
  profileBannerDescription:
    'Oracle Financial Services developer working in digital banking, with a focus on Python automation, Generative AI and Agentic AI.',
  heroTitle: 'Python Automation, GenAI & Agentic AI',
  heroDescription:
    'I develop banking workflows at Oracle Financial Services, with experience in trade finance, payments, and API integrations. My current focus is Python automation, Generative AI and Agentic AI for workflows where validation and human review matter.',
  overview:
    'Enterprise software developer with around four years of experience at Oracle Financial Services. My work spans trade finance and payment workflows, frontend and middleware development with OBDX and Java, and REST API integration. I am developing skills in Python automation, Generative AI and Agentic AI. I study how agents can support enterprise workflows with validation and human review.',
  intro:
    'I bring experience in digital banking, REST integrations, and workflow validation to my study of enterprise automation with Python, Generative AI and Agentic AI.',
}

export const navigationLinks = [
  { label: 'Overview', to: '/', end: true },
  { label: 'Experience', to: '/experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Skills', to: '/skills' },
  { label: 'Resume', to: '/resume' },
  { label: 'Contact', to: '/contact' },
]

export const heroStats = [
  {
    value: '4',
    label: 'Years of delivery',
    detail: 'Frontend, middleware, and product-focused delivery',
  },
  {
    value: '3',
    label: 'Enterprise programs',
    detail: 'ADCB, QNB, and Barclays implementation experience',
  },
  {
    value: '2',
    label: 'Oracle roles',
    detail: 'Progressed from Software Developer I to II',
  },
  {
    value: '1',
    label: 'Live React demo',
    detail: 'Advanced Task Productivity App',
  },
]

export const focusAreas = [
  'Python scripting and API integration',
  'Prompt design and structured model outputs',
  'Agent tool calls and human approval',
]

export const strengths = [
  {
    title: 'React-driven UI architecture',
    description:
      'Builds modular interfaces with reusable UI blocks, routed views, and data-driven rendering patterns that scale cleanly as products grow.',
  },
  {
    title: 'Enterprise API integration',
    description:
      'Connects frontend workflows with Java services and REST APIs while keeping validation, responsiveness, and delivery reliability in focus.',
  },
  {
    title: 'Ownership from build to release',
    description:
      'Takes features from implementation through release support, contributes in reviews, and helps teams move faster with cleaner code.',
  },
]

export const currentFocus = {
  title: 'Python, GenAI and Agentic AI in banking',
  summary:
    'I’m developing my Python automation skills and exploring how AI agents can use tools and request human review in document and exception-handling workflows.',
  tags: ['Python', 'Generative AI', 'Agentic AI'],
  points: [
    'My banking work informs where I would add validation and when I would send an output for review.',
  ],
}

export const experience = [
  {
    role: 'Software Developer II',
    company: 'Oracle Financial Services Software Ltd.',
    location: 'Pune, India',
    period: 'Sep 2024 - Present',
    summary:
      'Develops and customizes OBDX trade finance workflows, with responsibility for implementation, review, and handoff.',
    highlights: [
      'Worked across ADCB Trade modules, implementing customer-facing workflows, data validation, and Java REST API integrations.',
      'Led code reviews and mentored junior developers.',
      'Coordinated frontend and backend changes with other teams through testing and release handoff.',
    ],
  },
  {
    role: 'Software Developer I',
    company: 'Oracle Financial Services Software Ltd.',
    location: 'Pune, India',
    period: 'Aug 2022 - Aug 2024',
    summary:
      'Developed frontend and middleware features for digital banking applications.',
    highlights: [
      'Implemented frontend and middleware changes using OBDX, Java, and KnockoutJS.',
      'Built payments and dashboard modules and integrated REST APIs for data validation.',
      'Refactored legacy code with cross-functional teams to support future enhancements.',
    ],
  },
]

export const education = {
  institute: 'Army Institute of Technology',
  degree: 'B.E. in Computer Engineering',
  score: 'CGPA: 8.25 / 10',
  location: 'Pune, India',
  period: 'Jul 2018 - Jul 2022',
}

export const projectFilters = [
  'All',
  'Banking Platforms',
  'API Integration',
  'Leadership',
  'React Product',
]

export const projects = [
  {
    name: 'Abu Dhabi Commercial Bank (ADCB) - Trade LC Module',
    client: 'Oracle client delivery / ADCB',
    period: 'Jan 2025 - Present',
    stack: ['OBDX 22.2.5', 'Java', 'KnockoutJS', 'JavaScript', 'REST APIs'],
    filters: ['Banking Platforms', 'API Integration'],
    summary:
      'Developed and customized the Initiate Letter of Credit module covering LC Details, LC Shipment, and LC Attachment journeys for trade workflows.',
    highlights: [
      'Built dynamic MVVM-based frontend interfaces for responsive and interactive user workflows.',
      'Implemented and integrated custom backend REST APIs for LC data processing, validation, and persistence.',
      'Improved frontend-backend integration with secure data handling and optimized runtime performance.',
      'Worked with cross-functional teams to enhance usability, compliance, and trade process efficiency.',
    ],
  },
  {
    name: 'Qatar National Bank (QNB) - UI Rebranding and Modules',
    client: 'Oracle client delivery / QNB',
    period: 'Jul 2024 - Dec 2024',
    stack: ['Java', 'OBDX', 'JavaScript', 'HTML', 'CSS'],
    filters: ['Banking Platforms', 'Leadership'],
    summary:
      'Led a major UI rebranding initiative while building new modules for payments, exception handling, and reporting.',
    highlights: [
      'Aligned the full interface with client branding guidelines to improve consistency and adoption.',
      'Delivered new modules that matched regulatory standards and client requirements.',
      'Optimized frontend performance to reduce load times and improve overall user engagement.',
    ],
  },
  {
    name: 'Barclays - DDS, Bulk, and IBAN Converter',
    client: 'Oracle client delivery / Barclays',
    period: 'Feb 2023 - Feb 2024',
    stack: ['OBDX', 'Java', 'JavaScript', 'KnockoutJS', 'Validation APIs'],
    filters: ['Banking Platforms', 'API Integration'],
    summary:
      'Delivered complex banking modules and validation-heavy payment utilities across multiple environments.',
    highlights: [
      'Built DDS and Bulk modules with advanced search, amendment, and deletion flows aligned to client business needs.',
      'Designed and implemented an IBAN Converter for international payments using multiple validation APIs.',
      'Resolved UI, integration, and performance issues to improve transactional reliability and system robustness.',
    ],
  },
  {
    name: 'Advanced Task Productivity App',
    client: 'Personal React project',
    period: 'Live Demo',
    stack: ['React.js', 'Vite', 'CSS Modules', 'localStorage', 'Lucide React'],
    filters: ['React Product'],
    summary:
      'Built a polished productivity board inspired by Jira and Trello patterns, focused on reusable React components, modern hooks, and a clean task-management experience.',
    highlights: [
      'Implemented task creation, editing, deletion, filtering, status updates, and search with responsive feedback across the board.',
      'Used custom hooks, derived state, and localStorage persistence to keep the UI architecture modular and easy to extend.',
      'Built a card-based dashboard with clear visual hierarchy, stats, due-date insights, and a mobile-friendly layout.',
    ],
    links: [{ href: advancedTaskAppUrl, label: 'Live Demo', newTab: true }],
  },
]

export const skillGroups = [
  {
    title: 'Python, GenAI & Agentic AI (Current Focus)',
    items: [
      'Python scripting fundamentals',
      'AI-assisted development',
      'Prompt design & iteration',
      'Agent planning and tool calling',
      'Human-reviewed AI output',
      'Generative AI fundamentals (learning)',
      'Structured outputs and validation',
    ],
  },
  {
    title: 'Languages',
    items: ['Python (learning)', 'Java', 'JavaScript', 'C/C++', 'SQL', 'HTML/CSS'],
  },
  {
    title: 'Frameworks and Libraries',
    items: [
      'FastAPI (learning)', 'pandas (learning)', 'LangChain (learning)', 'LangGraph (learning)', 'Spring Boot Web',
      'React.js',
      'KnockoutJS',
      'Node.js',
      'Lombok',
    ],
  },
  {
    title: 'Tools and Platforms',
    items: [
      'Jupyter (learning)', 'Ollama (learning)', 'OpenAI API (learning)', 'Git',
      'SVN',
      'IntelliJ',
      'Eclipse',
      'Visual Studio',
      'Postman',
      'Maven',
      'npm',
    ],
  },
  {
    title: 'Databases',
    items: ['Chroma (learning)', 'pgvector (learning)', 'MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    title: 'Core Skills',
    items: [
      'Python automation (learning)', 'RAG (learning)', 'LLM evaluation (learning)', 'Agent tool calling (learning)', 'REST API Integration',
      'AJAX',
      'JSON',
      'WebSockets',
      'Agile/Scrum',
      'Unit Testing',
      'JUnit',
      'Mockito',
    ],
  },
]

export const reactConcepts = [
  {
    title: 'Reusable components',
    detail:
      'The site is split into focused building blocks for navigation, hero content, metrics, experience cards, project cards, and contact sections.',
  },
  {
    title: 'Routed and data-driven pages',
    detail:
      'Navigation, experience, projects, skills, and resume content are rendered from structured data instead of repeated hardcoded markup.',
  },
  {
    title: 'Modern React interactions',
    detail:
      'Project filtering, mobile navigation, copy actions, and resume downloads are powered by React state, handlers, and utility functions.',
  },
  {
    title: 'Responsive presentation logic',
    detail:
      'Responsive layouts, animated sections, active states, and conditional UI feedback are handled directly in the component layer.',
  },
]

export const resumeColumns = [
  {
    title: 'Career focus',
    items: [
      'Enterprise software development at Oracle Financial Services.',
      'Current focus on Python automation, GenAI, and Agentic AI.',
      'Comfortable owning features across implementation, review, release, and optimization cycles.',
    ],
  },
  {
    title: 'Delivery strengths',
    items: [
      'Trade finance, payments, dashboards, validation, reporting, and interactive workflow experiences.',
      'Secure REST integrations, responsive UI implementation, and performance-aware frontend delivery.',
      'Mentorship, collaboration, and cross-team engineering support in Agile environments.',
    ],
  },
]

export const contactCards = [
  {
    label: 'Email',
    value: 'rustom2720003@gmail.com',
    href: 'mailto:rustom2720003@gmail.com',
    hint: 'Best for project discussions and hiring conversations',
  },
  {
    label: 'Phone',
    value: '8468020998',
    href: 'tel:+918468020998',
    hint: 'Available for direct communication and quick follow-up',
  },
  {
    label: 'WhatsApp',
    value: '8318054003',
    href: profile.whatsappHref,
    hint: 'Open a direct WhatsApp chat window with a prefilled message',
    newTab: true,
  },
  {
    label: 'LinkedIn',
    value: 'rustom-singh-yadav-9a717a173',
    href: profile.linkedinUrl,
    hint: 'Open the live LinkedIn profile in a new tab',
    newTab: true,
  },
  {
    label: 'Website',
    value: 'Portfolio Website',
    href: profile.websiteUrl,
    hint: 'Explore the live portfolio, projects, and downloadable resume',
    newTab: true,
  },
]

export const buildResumeText = () => {
  const lines = [
    profile.name,
    `${profile.phoneDisplay} | ${profile.email} | LinkedIn: ${profile.linkedinUrl} | Portfolio: ${profile.websiteUrl}`,
    '',
    'PROFESSIONAL OVERVIEW',
    profile.overview,
    '',
    'EDUCATION',
    `${education.institute} - ${education.degree}`,
    `${education.location} | ${education.period} | ${education.score}`,
    '',
    'EXPERIENCE',
    ...experience.flatMap((item) => [
      `${item.role} - ${item.company}`,
      `${item.location} | ${item.period}`,
      item.summary,
      ...item.highlights.map((highlight) => `- ${highlight}`),
      '',
    ]),
    'PROJECTS',
    ...projects.flatMap((project) => [
      `${project.name}`,
      `${project.client} | ${project.period}`,
      `Stack: ${project.stack.join(', ')}`,
      project.summary,
      ...project.highlights.map((highlight) => `- ${highlight}`),
      '',
    ]),
    'TECHNICAL SKILLS',
    ...skillGroups.flatMap((group) => [
      `${group.title}: ${group.items.join(', ')}`,
    ]),
  ]

  return lines.join('\n')
}
