import Tilt from 'react-parallax-tilt';
import { motion } from 'framer-motion';

const projects = [
  {
    title: 'InsightPress',
    date: 'Jan 2026 – Apr 2026',
    description: 'Automated analytics platform generating executive-ready PDF reports with LLM-based narrative summaries and time-series forecasting.',
    tech: ['Python'],
    link: '#'
  },
  {
    title: 'Fraud Detection System',
    date: 'Dec 2025 – Feb 2026',
    description: 'End-to-end ML system using XGBoost & Stacking Classifier integrated with a Django web app for real-time E-Commerce fraud prediction.',
    tech: ['Python', 'Django', 'Scikit-Learn'],
    link: '#'
  },
  {
    title: 'Solo Leveling Task App',
    date: '2025',
    description: 'Gamified daily task reminder utilizing a "daily quest" concept inspired by Solo Leveling to boost productivity.',
    tech: ['React Native'],
    link: '#'
  },
  {
    title: 'College Placement Portal',
    date: 'Feb 2025 – May 2025',
    description: 'Web-based system for campus recruitment with role-based access control, resume uploads, and application tracking.',
    tech: ['React.js', 'Node.js', 'MongoDB'],
    link: '#'
  }
];

const Projects = () => {
  return (
    <section id="projects" style={{ padding: '6rem 0' }}>
      <div className="container">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>
          Featured <span className="text-gradient">Projects</span>
        </h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {projects.map((proj, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Tilt 
                tiltMaxAngleX={10} 
                tiltMaxAngleY={10} 
                perspective={1000} 
                scale={1.02} 
                transitionSpeed={2000}
                style={{ height: '100%' }}
              >
                <div className="glass" style={{ padding: '2rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1.4rem', color: 'var(--text-color)' }}>{proj.title}</h3>
                    <span style={{ fontSize: '0.8rem', color: 'var(--accent-purple)', fontWeight: 'bold' }}>{proj.date}</span>
                  </div>
                  <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '2rem', flex: 1 }}>{proj.description}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {proj.tech.map((t, i) => (
                      <span key={i} style={{ 
                        padding: '0.3rem 0.8rem', 
                        fontSize: '0.8rem', 
                        background: 'rgba(0, 240, 255, 0.1)', 
                        color: 'var(--accent-blue)', 
                        borderRadius: '20px',
                        border: '1px solid rgba(0, 240, 255, 0.2)'
                      }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </Tilt>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
