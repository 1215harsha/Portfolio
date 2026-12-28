const github = 'https://github.com/1215harsha'

export const profile = {
  name: 'Oruganti Harsha Vardhan',
  github,
  linkedin: 'https://linkedin.com/in/oruganti-harshavardhan',
  email: 'harshavardhanoruganti.13@gmail.com',
}

export const featured = {
  title: 'InsightPress',
  group: 'data',
  category: 'Data analytics & forecasting',
  description: 'Upload a CSV and get a data profile, charts, a time-series forecast, and a PDF report you can share.',
  stack: ['Python', 'Streamlit', 'Pandas'],
  demo: 'https://insightpress-harsha.streamlit.app/',
  source: github + '/InsightPress',
}

export const projects = [
  {
    title: 'Knowledge Assistant',
    group: 'data',
    category: 'Search & retrieval',
    description: 'Ask system design questions and compare trade-offs. The app retrieves relevant notes and shows the sources behind its answers.',
    stack: ['Node.js', 'Vercel', 'Information retrieval'],
    demo: 'https://knowledge-assistant-1215harsha.vercel.app/',
    source: github + '/knowledge-assistant',
  },
  {
    title: 'Job Queue Dashboard',
    group: 'web',
    category: 'Full-stack development',
    description: 'Submit background jobs and monitor their progress from a dashboard backed by a NestJS API and SQLite.',
    stack: ['React', 'NestJS', 'SQLite'],
    source: github + '/job-queue-dashboard',
  },
  {
    title: 'Fraud Detection System',
    group: 'data',
    category: 'Applied machine learning',
    description: 'A Django app that uses XGBoost and a stacking classifier to score e-commerce transactions for fraud in real time.',
    stack: ['Python', 'Django', 'scikit-learn'],
  },
  {
    title: 'College Placement Portal',
    group: 'web',
    category: 'Full-stack development',
    description: 'A campus recruitment portal with role-based access, résumé uploads, and application tracking.',
    stack: ['React', 'Node.js', 'MongoDB'],
  },
  {
    title: 'Solo Leveling Task App',
    group: 'web',
    category: 'Mobile development',
    description: 'A React Native task reminder that turns recurring to-dos into daily quests.',
    stack: ['React Native'],
  },
]

export const milestones = [
  ['ICSADL 2026', 'Presented InsightPress at the International Conference on Sentiment Analysis and Deep Learning.'],
  ['Infosys Springboard', 'Participated in the 7th edition of the virtual internship program.'],
  ['Google Professional Certificate', 'IT Automation with Python.'],
  ['Gilbert Research Center', 'Shortlisted for a data science and machine learning internship.'],
  ['Amazon ML Summer School', 'Participated in the selection test.'],
]
