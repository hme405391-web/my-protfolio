import { PortfolioData } from '../types/portfolio';

export const DEFAULT_PORTFOLIO: PortfolioData = {
  hero: {
    statusLabel: 'First Year Engineering Student · AI & DS',
    heading: "Hello, I'm Ajay Varhade",
    professionalTitle: 'AI & Data Science Engineering Student',
    tagline: 'Exploring Intelligence. Building Technology. Securing the Future.',
    profilePhotoUrl: '/assets/aistudio/my_profie_photo_5f4ef146.png',
  },
  about: {
    heading: 'A Little About Me',
    paragraphs: [
      "I'm Ajay Maliram Varhade, a First-Year B.Tech student in Artificial Intelligence and Data Science at Dr. D. Y. Patil College of Engineering and Innovation, Pune.",
      'I am passionate about technology, artificial intelligence, cybersecurity, and software development. I enjoy exploring new technologies, building creative projects, participating in hackathons, and solving real-world problems through innovation.',
      'My goal is to continuously learn, develop practical skills, and become a technology professional who creates meaningful solutions.',
    ],
  },
  education: {
    institution: 'Dr. D. Y. Patil College of Engineering and Innovation',
    degree: 'B.Tech – Artificial Intelligence & Data Science',
    year: 'First Year Engineering Student',
    division: 'Division D',
    location: 'Pune, Maharashtra, India',
  },
  interests: [
    {
      id: 'ai',
      title: 'Artificial Intelligence',
      description:
        'Studying how neural architectures, reasoning systems, and machine intelligence models learn patterns and assist human decision-making.',
      focusArea: 'Learning & Exploration',
      iconKey: 'brain',
    },
    {
      id: 'ds',
      title: 'Data Science',
      description:
        'Exploring statistical thinking, structured datasets, and visual analysis to uncover clear insights from complex real-world information.',
      focusArea: 'Foundational Study',
      iconKey: 'database',
    },
    {
      id: 'cyber',
      title: 'Cybersecurity',
      description:
        'Learning defensive security principles, phishing and URL risk evaluation, and how modern digital systems stay resilient against threats.',
      focusArea: 'Active Interest',
      iconKey: 'shield',
    },
    {
      id: 'web',
      title: 'Web Development',
      description:
        'Designing responsive, accessible interfaces and clean frontend architectures that turn technical ideas into usable web applications.',
      focusArea: 'Building & Practice',
      iconKey: 'globe',
    },
    {
      id: 'python',
      title: 'Python Programming',
      description:
        'Developing problem-solving fluency in Python for scripting, algorithmic exercises, data handling, and early AI experimentation.',
      focusArea: 'Core Language Focus',
      iconKey: 'code',
    },
    {
      id: 'ethical-hacking',
      title: 'Ethical Hacking',
      description:
        'Understanding system vulnerabilities responsibly through security fundamentals, safe testing concepts, and threat-modeling curiosity.',
      focusArea: 'Guided Learning',
      iconKey: 'terminal',
    },
  ],
  projects: [
    {
      id: 'cybershield',
      index: '01',
      title: 'CyberShield',
      category: 'Cybersecurity',
      description:
        'An intelligent cybersecurity platform designed to analyze URLs and messages and provide security-related risk information.',
      technologies: ['Python', 'URL Risk Analysis', 'Web Interface', 'Security Heuristics'],
      imageUrl: '/src/assets/images/project_cybershield_1797141657349.jpg',
      liveDemoUrl: '',
      githubUrl: '',
    },
    {
      id: 'airaware',
      index: '02',
      title: 'AirAware',
      category: 'AI & Data',
      description:
        'An AI-powered air quality intelligence platform designed to help users understand air pollution and environmental conditions.',
      technologies: ['AI Concepts', 'Environmental Data', 'Analytics', 'Responsive UI'],
      imageUrl: '/src/assets/images/project_airaware_1797141657035.jpg',
      liveDemoUrl: '',
      githubUrl: '',
    },
    {
      id: 'portfolio',
      index: '03',
      title: 'Personal Portfolio',
      category: 'Web Engineering',
      description:
        'A futuristic personal portfolio showcasing my engineering journey, technical interests and projects.',
      technologies: ['React', 'TypeScript', 'Three.js', 'Tailwind CSS'],
      imageUrl: '/src/assets/images/project_portfolio_1797141656894.jpg',
      liveDemoUrl: '',
      githubUrl: '',
    },
  ],
  achievements: [
    {
      id: 'hackathons',
      period: 'Engineering Journey',
      category: 'Innovation Sprints',
      title: 'Hackathon Participation',
      description:
        'Actively participating in hackathons to collaborate with fellow builders, prototype solutions under time constraints, and practice real-world problem-solving.',
    },
    {
      id: 'nasa-space-apps',
      period: 'Global Exploration',
      category: 'Space & Open Data',
      title: 'Interest in NASA Space Apps Challenge',
      description:
        'Exploring NASA Space Apps Challenge problem statements to combine environmental awareness, data science concepts, and creative engineering.',
    },
    {
      id: 'innovation-problem-solving',
      period: 'Continuous Practice',
      category: 'Engineering Mindset',
      title: 'Innovation & Problem-Solving',
      description:
        'Approaching everyday digital safety and environmental challenges with curiosity, structured research, and iterative software experimentation.',
    },
  ],
  roadmap: [
    {
      id: 'road-ai',
      title: 'Artificial Intelligence',
      stage: 'Ongoing Interest · Core Track',
      summary:
        'Building a strong mathematical and conceptual foundation in how intelligent systems perceive, classify, and reason.',
      focusPoints: [
        'Linear algebra, probability, and core B.Tech AI & DS coursework',
        'Understanding supervised learning workflows and model evaluation',
        'Applying AI concepts thoughtfully to student projects like AirAware',
      ],
    },
    {
      id: 'road-python',
      title: 'Python Programming',
      stage: 'Ongoing Interest · Daily Practice',
      summary:
        'Strengthening clean coding habits, data structures, and scripting versatility with Python.',
      focusPoints: [
        'Writing modular functions, file handling, and API consumption scripts',
        'Practicing algorithmic problem-solving and logical debugging',
        'Exploring Python libraries for data analysis and security utilities',
      ],
    },
    {
      id: 'road-ds',
      title: 'Data Science',
      stage: 'Ongoing Interest · Analytical Track',
      summary:
        'Learning how raw data is cleaned, explored, and translated into clear, trustworthy visual narratives.',
      focusPoints: [
        'Exploratory data analysis and structured tabular thinking',
        'Interpreting environmental and real-world datasets accurately',
        'Communicating trends clearly without overstating conclusions',
      ],
    },
    {
      id: 'road-cyber',
      title: 'Cybersecurity',
      stage: 'Ongoing Interest · Defensive Focus',
      summary:
        'Exploring how web systems, networks, and everyday users can be protected against phishing and digital threats.',
      focusPoints: [
        'Studying URL anatomy, message risk indicators, and safe browsing',
        'Learning core networking concepts and threat awareness fundamentals',
        'Iterating on CyberShield to surface clear security guidance',
      ],
    },
    {
      id: 'road-web',
      title: 'Web Development',
      stage: 'Ongoing Interest · Craft & UI',
      summary:
        'Crafting fast, responsive, and modern web experiences using component-driven frontend engineering.',
      focusPoints: [
        'Semantic HTML, modern CSS/Tailwind layouts, and TypeScript discipline',
        'Interactive interfaces with React and 3D web graphics exploration',
        'Deploying clean, maintainable repositories on GitHub and Vercel',
      ],
    },
    {
      id: 'road-japanese',
      title: 'Japanese Language Learning',
      stage: 'Ongoing Interest · Cultural & Global',
      summary:
        'Learning Japanese alongside engineering studies to broaden global perspective and connect with international tech culture.',
      focusPoints: [
        'Building foundational reading and writing familiarity (Hiragana & Katakana)',
        'Developing everyday conversational vocabulary and listening consistency',
        'Appreciating Japanese engineering precision and design philosophy',
      ],
    },
  ],
  contact: {
    heading: "Let's Connect & Build Something Amazing",
    subheading:
      'Open to learning collaborations, student hackathons, technical discussions, and exciting engineering projects.',
    email: 'ajayvarhade00@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/ajay-varhade-448508439/',
    linkedinLabel: 'linkedin.com/in/ajay-varhade-448508439',
    githubUrl: 'https://github.com/ajayvarhade00-a',
    githubLabel: 'github.com/ajayvarhade00-a',
    instagramUrl: '',
    instagramLabel: '@your.instagram.handle',
  },
};
