export interface Project {
  slug: string
  title: string
  swahiliTag: string
  summary: string
  description: string
  stack: string[]
  category: 'Web' | 'Automation' | 'Full-Stack' | 'UI/UX'
  featured: boolean
  repoUrl?: string
  highlights: string[]
}

export interface ExperienceItem {
  company: string
  role: string
  period: string
  location: string
  points: string[]
}

export const profile = {
  fullName: 'Kennedy Mithibe Irungu',
  displayName: 'Mithibe Irungu',
  tagline: 'Software Developer, ICT Support & Systems Specialist',
  location: 'Nairobi, Kenya',
  email: 'kenmithibe@outlook.com',
  phone: '+254 793 816 024',
  github: 'https://github.com/mithibeirungu',
  linkedin: 'https://www.linkedin.com/in/mithibe-irungu',
  bio: 'BSc in Computer Science & IT graduate with 3+ years of hands-on experience bridging IT support, networking, fiber design, and full-stack web development. I enjoy building clean, practical tools with Vue.js, TypeScript, Ruby on Rails, and Python.',
}

export const projects: Project[] = [
  {
    slug: 'sahihi',
    title: 'Sahihi',
    swahiliTag: 'Sahihi · Signature',
    summary: 'A custom, commercial-free email signature studio with Gruvbox theming.',
    description:
      'Designed and built to generate clean, reliable email signatures without paywalls or bloat. Includes live preview, theme toggling, and client installation guides.',
    stack: ['Vue 3', 'TypeScript', 'Pinia', 'CSS'],
    category: 'Web',
    featured: true,
    repoUrl: 'https://github.com/mithibeirungu',
    highlights: [
      'Gruvbox Light & Dark theme toggle',
      'Clean copy-ready HTML signature output',
      'Step-by-step install guides for email clients',
    ],
  },
  {
    slug: 'ibuku',
    title: 'IBUKU',
    swahiliTag: 'Ibuku · Record',
    summary: 'Certificate name-registration portal for managing courses and student enrollments.',
    description:
      'Full-stack web application enabling administrators to create courses with auto-generated codes and students to register or verify their certificate names securely.',
    stack: ['Vue.js', 'Ruby on Rails', 'PostgreSQL'],
    category: 'Full-Stack',
    featured: true,
    repoUrl: 'https://github.com/mithibeirungu',
    highlights: [
      'Admin dashboard secured with email OTP authentication',
      'Unique composite indexing on course_id and key_number',
      'Registration deadline enforcement and QR code support',
    ],
  },
  {
    slug: 'poler-bear',
    title: 'Poler-BEAR',
    swahiliTag: 'Ramani · GIS',
    summary: 'Python automation tool for GIS fiber route design and KMZ pole mapping.',
    description:
      'Built to streamline fiber design workflows by parsing Google Earth KMZ files, calculating pole placement intervals, and matching existing pole databases.',
    stack: ['Python', 'Google Earth KMZ', 'GIS'],
    category: 'Automation',
    featured: true,
    repoUrl: 'https://github.com/mithibeirungu',
    highlights: [
      'Automates extraction of utilized fiber poles from KMZ data',
      'Improves planning accuracy and reduces manual mapping time',
    ],
  },
  {
    slug: 'face',
    title: 'F.A.C.E',
    swahiliTag: 'Sura · Vision',
    summary: 'Framed Artistry Compliance Examiner for automated face detection and cropping.',
    description:
      'Image validation tool powered by MediaPipe and OpenCV that verifies human faces, auto-crops portraits, and removes backgrounds for profile and ID use.',
    stack: ['Python', 'OpenCV', 'MediaPipe'],
    category: 'Automation',
    featured: false,
    repoUrl: 'https://github.com/mithibeirungu',
    highlights: [
      'Detects valid human faces before processing',
      'Automates cropping and background removal',
    ],
  },
  {
    slug: 'fika',
    title: 'FIKA',
    swahiliTag: 'Fika · Attendance',
    summary: 'Student attendance and event registration system built with the ICT Club.',
    description:
      'Collaborative campus project created at The East African University to digitize student attendance tracking and event sign-ups.',
    stack: ['Web Development', 'UI/UX', 'Database'],
    category: 'UI/UX',
    featured: false,
    highlights: ['Built collaboratively in the university ICT Club'],
  },
]

export const experience: ExperienceItem[] = [
  {
    company: 'Kenya Power (IESR)',
    role: 'ICT & Capacity Building Intern',
    period: 'Apr 2026 – Present',
    location: 'Nairobi, Kenya',
    points: [
      'Provide first-line support for SAP ERP, Microsoft 365, Active Directory, and campus networking.',
      'Train staff on new IT workflows and coordinate logistics for graduate trainee programs and events.',
      'Maintain ICT asset inventories and support audiovisual and official event photography.',
    ],
  },
  {
    company: 'Kenya Power',
    role: 'Fiber Design Engineer',
    period: 'Jan 2026 – Present',
    location: 'Nairobi, Kenya',
    points: [
      'Plan GPON fiber routes using Google Earth and KMZ mapping for the Digital Super Highway project.',
      'Develop Python scripts to automate extraction and matching of utilized fiber poles.',
    ],
  },
  {
    company: 'Broadband International Ltd.',
    role: 'IT Intern',
    period: 'May 2025 – Oct 2025',
    location: 'Nairobi, Kenya',
    points: [
      'Delivered daily first-line support, connectivity troubleshooting, and documentation.',
      'Escalated complex faults to external providers to minimize downtime.',
    ],
  },
  {
    company: 'Freelance',
    role: 'IT Technician, Photographer & Web Developer',
    period: 'Aug 2023 – Apr 2025',
    location: 'Nairobi, Kenya',
    points: [
      'Provided OS setup, hardware repair, and Wi-Fi/LAN configuration for small businesses.',
      'Built custom web solutions and directed multi-day YouTube live broadcasts.',
    ],
  },
  {
    company: 'Kenya Power (Stima Plaza)',
    role: 'ICT Attachee',
    period: 'May 2023 – Aug 2023',
    location: 'Nairobi, Kenya',
    points: [
      'Built a Python & OpenCV script to purge blank database images, saving storage space.',
      'Supported workstation maintenance, fiber-optic splicing, and the MyPower App redesign.',
    ],
  },
]

export const skillGroups = [
  {
    label: 'Frontend & Web · Mtandao',
    items: ['Vue.js', 'TypeScript', 'JavaScript', 'Pinia', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    label: 'Backend & Data · Mfumo',
    items: ['Ruby on Rails', 'Python', 'PostgreSQL', 'MySQL', 'SQLite', 'REST APIs', 'C#'],
  },
  {
    label: 'Systems & Networks · Miundombinu',
    items: [
      'Active Directory',
      'Microsoft 365',
      'SAP ERP',
      'Cisco & Huawei Wi-Fi',
      'Fortinet',
      'Linux',
    ],
  },
  {
    label: 'Tools & Design · Zana',
    items: ['Git', 'GitHub', 'Figma', 'Penpot', 'VS Code', 'OpenCV', 'Google Earth KMZ'],
  },
]
