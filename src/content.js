const github = 'https://github.com/1215harsha'
const paper = 'https://ieeexplore.ieee.org/document/11451881'

export const profile = {
  name: 'Oruganti Harsha Vardhan',
  github,
  linkedin: 'https://www.linkedin.com/in/harshavardhanoruganti/',
  email: 'harshavardhanoruganti.13@gmail.com',
}

export const featured = {
  title: 'InsightPress',
  highlights: [
    "The demo can load a bundled retail dataset for trying the workflow without uploading a file.",
    "The PDF contains the data profile, generated charts, and an executive summary. Forecasts can also be exported separately.",
    "The project was presented at IEEE ICSADL 2026.",
  ],
  group: 'data',
  category: 'Data analytics & forecasting',
  dates: 'Jan–Apr 2026',
  description: 'Upload a CSV to profile the data, flag missing values and duplicates, and export a PDF with charts and an executive summary. Forecast with Prophet, ARIMA, or gradient boosting and download the predictions as CSV.',
  stack: ['Python', 'Streamlit', 'pandas', 'scikit-learn'],
  demo: 'https://insightpress-harsha.streamlit.app/',
  source: github + '/InsightPress',
}

export const projects = [
  {
    title: 'Knowledge Assistant',
    highlights: [
      "Answers cite up to three relevant notes from the system design library.",
      "Follow-up questions can use the previous question for context. The app falls back to a library-only answer when model generation is unavailable.",
    ],
    group: 'data',
    category: 'Search & retrieval',
    description: 'Ask system design questions and compare trade-offs. The app ranks relevant notes and cites them in its answers. It also supports optional model-generated responses.',
    stack: ['Node.js', 'Vercel', 'Information retrieval'],
    demo: 'https://knowledge-assistant-1215harsha.vercel.app/',
    source: github + '/knowledge-assistant',
  },
  {
    title: 'MeltMade',
    highlights: [
      "Customers can personalize gift boxes and check out as a guest or with an account.",
      "The server calculates totals and reserves test stock. Account holders can review orders, and guests can look up a receipt.",
    ],
    group: 'web',
    category: 'E-commerce demo',
    description: 'A chocolate storefront with product search, custom gift boxes, guest and account checkout, and inventory updates. Payments are simulated.',
    stack: ['React', 'Tailwind CSS', 'Vercel Blob'],
    demo: 'https://meltmade-1215harsha.vercel.app/',
    source: github + '/meltmade',
  },
  {
    title: 'Linkfold',
    highlights: [
      "Each short link can have a custom alias and expiry. Recent links stay in the current browser.",
      "The redirect service distinguishes active links from unknown and expired links. QR codes are generated in the browser.",
    ],
    group: 'web',
    category: 'Web utility',
    description: 'An Angular link shortener with custom aliases, expiration, and downloadable QR codes.',
    stack: ['Angular', 'TypeScript', 'Vercel Blob'],
    demo: 'https://short-1215.vercel.app/',
    source: github + '/url-shortener-angular',
  },
  {
    title: 'Multi-Type Fraud Detection',
    highlights: [
      "The machine learning pipeline preprocesses and encodes transaction data before training.",
      "The ensemble was evaluated on a held-out set using precision, recall, and F1. A Django API connects scoring to the application.",
    ],
    group: 'data',
    category: 'Applied ML prototype',
    dates: 'Dec 2025–Feb 2026',
    description: 'Trained and evaluated an ensemble with XGBoost and stacking on held-out e-commerce data, then served it through Django REST endpoints for transaction scoring and result visualization.',
    stack: ['Python', 'Django', 'XGBoost', 'scikit-learn'],
  },
  {
    title: 'College Placement Portal',
    highlights: [
      "Students can apply for jobs and track each application from the portal.",
      "The backend separates student and administrator permissions and exposes workflows through REST endpoints.",
    ],
    group: 'web',
    category: 'Full-stack development',
    dates: 'Feb–May 2025',
    description: 'Built a campus recruitment portal where students can register, upload résumés, browse jobs, and track applications. The REST API enforces student and administrator roles.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    title: 'Job Queue Dashboard',
    highlights: [
      "The React interface lets users submit jobs and monitor their status.",
      "A NestJS backend stores job data in SQLite.",
    ],
    group: 'web',
    category: 'Full-stack development',
    description: 'Submit and manage background jobs with a React dashboard backed by a NestJS API and SQLite.',
    stack: ['React', 'NestJS', 'SQLite'],
    source: github + '/job-queue-dashboard',
  },
  {
    title: 'Team Task Manager',
    highlights: [
      "Admins can create projects, assign members and tasks, and set priorities and due dates.",
      "Members update the status of assigned tasks. The dashboard summarizes completion and flags overdue work.",
    ],
    group: 'web',
    category: 'Full-stack development',
    description: 'Manage projects, task assignments, priorities, and due dates with role-based access and a team dashboard that tracks completion and overdue work.',
    stack: ['React', 'Express.js', 'MongoDB'],
    source: github + '/TaskManager',
  },
  {
    title: 'C Programming Masterclass',
    highlights: [
      "The site brings C programming lessons into a responsive documentation interface built with React and Vite.",
    ],
    group: 'web',
    category: 'Developer education',
    description: 'An interactive learning site for C programming with a responsive documentation interface.',
    stack: ['React', 'Vite', 'C'],
    demo: 'https://cprogrammingmasterclass.vercel.app/',
    source: github + '/c-programming-docs',
  },
  {
    title: 'GreenEarth',
    highlights: [
      "Visitors can identify plants, donate, and receive confirmation emails.",
      "Administrators can review volunteer and donation activity and export volunteer data to Excel.",
    ],
    group: 'web',
    category: 'Environmental platform',
    description: 'An environmental awareness platform with plant identification, a volunteer and donation dashboard, payment integration, email confirmations, and Excel exports.',
    stack: ['React', 'Express.js', 'MongoDB', 'Razorpay', 'Nodemailer'],
  },
  {
    title: 'Cashex',
    highlights: [
      "The site introduces a campus service for pre-ordering meals, stationery, and other items.",
      "A contact form sends messages to Google Sheets through Google Apps Script.",
    ],
    group: 'web',
    category: 'Campus ordering website',
    description: 'Built a responsive website for a campus pre-ordering service and integrated the contact form with Google Sheets.',
    stack: ['React', 'Tailwind CSS', 'Google Apps Script'],
    demo: 'https://cashex-website.vercel.app/',
    demoLabel: 'Visit website',
  },
  {
    title: 'Eccentrico',
    highlights: [
      "Contributed responsive sections using Next.js and Tailwind CSS.",
      "Used Google Apps Script to streamline data handling.",
    ],
    group: 'web',
    category: 'Business website',
    description: 'Developed responsive sections for a business website and integrated Google Apps Script for data management.',
    stack: ['Next.js', 'Tailwind CSS', 'Google Apps Script'],
  },
  {
    title: 'Companion App',
    highlights: [
      "The web app uses the Spotify Web Playback SDK to integrate music playback.",
      "The interface is built with React and Vite.",
    ],
    group: 'web',
    category: 'Web application',
    description: 'A web companion built with React and Vite, with Spotify playback integration.',
    stack: ['React', 'Vite', 'Spotify Web Playback SDK'],
    demo: 'https://companion-weld-two.vercel.app/',
  },
  {
    title: 'Solo Leveling Task App',
    highlights: [
      "The app uses recurring reminders and presents tasks as daily quests inspired by the series.",
      "Built with React Native for mobile.",
    ],
    group: 'web',
    category: 'Mobile development',
    dates: '2025',
    description: 'A React Native task reminder that turns recurring to-dos into daily quests.',
    stack: ['React Native'],
  },
]

export const experience = [
  {
    role: 'Product Research & Development Intern',
    organization: 'TechMecha Torque Pvt. Ltd.',
    dates: 'Jan–Jul 2026',
    project: 'School management system',
    details: [
      'Built a full-stack system that brought records for 600+ students and 60+ faculty and staff into one application.',
      'Developed attendance, fee, and grading modules. Built payroll tracking for 60+ non-teaching staff, including promotion and performance history.',
      'Designed the MySQL schema and delivered four Power BI dashboards and six Excel reports for school leadership.',
    ],
    stack: ['React', 'Django', 'MySQL', 'Tailwind CSS', 'Power BI', 'Excel'],
  },
  {
    role: 'Freelance Web Developer',
    dates: 'May–Aug 2024',
    details: [
      'Built responsive Next.js pages and connected a contact form to Google Sheets. Qualified for the engagement through the Aligner test project.',
    ],
    stack: ['Next.js', 'Tailwind CSS', 'Google Apps Script'],
  },
]

export const research = {
  title: 'InsightPress – Automated Insights for Strategic Decision-Making',
  description: 'Co-authored the paper and participated in its oral presentation at the 5th International Conference on Sentiment Analysis and Deep Learning (ICSADL 2026), hosted by Mid-West University in February 2026.',
  paper,
  certificate: github + '/1215harsha/blob/main/assets/harsha_ieee_certificate.pdf',
}

export const education = [
  { qualification: 'B.Tech in Information Technology', institution: 'MLR Institute of Technology, Hyderabad', dates: '2022–2026', result: 'CGPA 6.48 / 10' },
  { qualification: 'Senior Secondary', institution: 'Sri Chaitanya Junior Kalasala', dates: '2020–2022', result: '93.9%' },
  { qualification: 'Secondary School', institution: 'Sri Chaitanya Techno School', dates: '2020', result: '100%' },
]

export const credentials = [
  ['Python Basics Course', 'Udemy via Infosys Springboard · May 2025'],
  ['A Complete Guide to Finance using Python', 'Udemy via Infosys Springboard · May 2025'],
  ['Gilbert Research Center', 'Shortlisted for a data science and machine learning internship.'],
  ['Amazon ML Summer School', 'Participated in the selection test.'],
]

export const skills = [
  ['Languages', ['Python', 'JavaScript', 'TypeScript', 'SQL', 'Java', 'C', 'PHP']],
  ['Web & mobile', ['React', 'Next.js', 'Angular', 'React Native', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap', 'Vite']],
  ['Backend & databases', ['Django', 'Node.js', 'Express.js', 'NestJS', 'REST APIs', 'MySQL', 'MongoDB', 'SQLite', 'Vercel Blob']],
  ['Data & ML', ['pandas', 'NumPy', 'scikit-learn', 'XGBoost', 'Streamlit', 'Prophet', 'ARIMA', 'LLM integration', 'Power BI', 'Excel']],
  ['Tools & platforms', ['Git', 'GitHub', 'GitHub Actions', 'Vercel', 'Google Apps Script', 'VS Code', 'Chrome DevTools']],
  ['Currently learning', ['Linux', 'Docker', 'AWS']],
]
