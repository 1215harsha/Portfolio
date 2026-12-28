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
    group: 'data',
    category: 'Search & retrieval',
    description: 'Ask system design questions and compare trade-offs. The app ranks relevant notes and cites them in its answers. It also supports optional model-generated responses.',
    stack: ['Node.js', 'Vercel', 'Information retrieval'],
    demo: 'https://knowledge-assistant-1215harsha.vercel.app/',
    source: github + '/knowledge-assistant',
  },
  {
    title: 'MeltMade',
    group: 'web',
    category: 'E-commerce demo',
    description: 'A chocolate storefront with product search, custom gift boxes, guest and account checkout, and inventory updates. Payments are simulated.',
    stack: ['React', 'Tailwind CSS', 'Vercel Blob'],
    demo: 'https://meltmade-1215harsha.vercel.app/',
    source: github + '/meltmade',
  },
  {
    title: 'Linkfold',
    group: 'web',
    category: 'Web utility',
    description: 'An Angular link shortener with custom aliases, expiration, and downloadable QR codes.',
    stack: ['Angular', 'TypeScript', 'Vercel Blob'],
    demo: 'https://short-1215.vercel.app/',
    source: github + '/url-shortener-angular',
  },
  {
    title: 'Multi-Type Fraud Detection',
    group: 'data',
    category: 'Applied ML prototype',
    dates: 'Dec 2025–Feb 2026',
    description: 'Trained and evaluated an ensemble with XGBoost and stacking on held-out e-commerce data, then served it through Django REST endpoints for transaction scoring and result visualization.',
    stack: ['Python', 'Django', 'XGBoost', 'scikit-learn'],
  },
  {
    title: 'College Placement Portal',
    group: 'web',
    category: 'Full-stack development',
    dates: 'Feb–May 2025',
    description: 'Built a campus recruitment portal where students can register, upload résumés, browse jobs, and track applications. The REST API enforces student and administrator roles.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    title: 'Job Queue Dashboard',
    group: 'web',
    category: 'Full-stack development',
    description: 'Submit and manage background jobs with a React dashboard backed by a NestJS API and SQLite.',
    stack: ['React', 'NestJS', 'SQLite'],
    source: github + '/job-queue-dashboard',
  },
  {
    title: 'Team Task Manager',
    group: 'web',
    category: 'Full-stack development',
    description: 'Manage projects, task assignments, priorities, and due dates with role-based access and a team dashboard that tracks completion and overdue work.',
    stack: ['React', 'Express.js', 'MongoDB'],
    source: github + '/TaskManager',
  },
  {
    title: 'C Programming Masterclass',
    group: 'web',
    category: 'Developer education',
    description: 'An interactive learning site for C programming with a responsive documentation interface.',
    stack: ['React', 'Vite', 'C'],
    demo: 'https://cprogrammingmasterclass.vercel.app/',
    source: github + '/c-programming-docs',
  },
  {
    title: 'GreenEarth',
    group: 'web',
    category: 'Environmental platform',
    description: 'An environmental awareness platform with plant identification, a volunteer and donation dashboard, payment integration, email confirmations, and Excel exports.',
    stack: ['React', 'Express.js', 'MongoDB', 'Razorpay', 'Nodemailer'],
  },
  {
    title: 'Cashex',
    group: 'web',
    category: 'Campus ordering website',
    description: 'Built a responsive website for a campus pre-ordering service and integrated the contact form with Google Sheets.',
    stack: ['React', 'Tailwind CSS', 'Google Apps Script'],
    demo: 'https://cashex-website.vercel.app/',
    demoLabel: 'Visit website',
  },
  {
    title: 'Eccentrico',
    group: 'web',
    category: 'Business website',
    description: 'Developed responsive sections for a business website and integrated Google Apps Script for data management.',
    stack: ['Next.js', 'Tailwind CSS', 'Google Apps Script'],
  },
  {
    title: 'Companion App',
    group: 'web',
    category: 'Web application',
    description: 'A web companion built with React and Vite, with Spotify playback integration.',
    stack: ['React', 'Vite', 'Spotify Web Playback SDK'],
    demo: 'https://companion-weld-two.vercel.app/',
  },
  {
    title: 'Solo Leveling Task App',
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
