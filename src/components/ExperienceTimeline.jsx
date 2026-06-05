import { motion } from 'framer-motion';

const experiences = [
  {
    title: 'InsightPress – Automated Insights for Strategic Decision-Making',
    subtitle: 'IEEE Publication / Presentation',
    description: 'Presented at the 5th International Conference on Sentiment Analysis and Deep Learning (ICSADL 2026) organized by the IEEE Computational Intelligence Society.'
  },
  {
    title: 'Infosys Springboard Virtual Internship',
    subtitle: '7th Edition',
    description: 'Participated in a comprehensive virtual internship program focused on modern software development practices.'
  },
  {
    title: 'Data Science and Machine Learning Intern Shortlist',
    subtitle: 'Gilbert Research Center',
    description: 'Shortlisted for an exclusive internship opportunity based on strong analytical and ML skills.'
  },
  {
    title: 'Amazon ML Summer School Selection Test Participant',
    subtitle: 'Amazon',
    description: 'Participated in the competitive selection process for Amazon\'s ML Summer School.'
  },
  {
    title: 'Google IT Automation with Python',
    subtitle: 'Professional Certification',
    description: 'Earned professional certification demonstrating proficiency in Python automation and IT troubleshooting.'
  }
];

const ExperienceTimeline = () => {
  return (
    <section id="experience" style={{ padding: '6rem 0' }}>
      <div className="container">
        <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>
          Experience & <span className="text-gradient">Certifications</span>
        </h2>
        
        <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
          {/* Vertical Line */}
          <div style={{ 
            position: 'absolute', 
            left: '20px', 
            top: 0, 
            bottom: 0, 
            width: '2px', 
            background: 'var(--glass-border)' 
          }} />

          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              style={{ position: 'relative', paddingLeft: '60px', marginBottom: '3rem' }}
            >
              {/* Timeline Dot */}
              <div style={{ 
                position: 'absolute', 
                left: '11px', 
                top: '10px', 
                width: '20px', 
                height: '20px', 
                borderRadius: '50%', 
                background: 'var(--accent-purple)',
                boxShadow: '0 0 15px var(--accent-purple)'
              }} />

              <div className="glass" style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-color)' }}>{exp.title}</h3>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--accent-blue)', marginBottom: '1rem' }}>{exp.subtitle}</h4>
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{exp.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceTimeline;
