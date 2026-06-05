const skills = [
  'Python', 'JavaScript', 'HTML', 'CSS', 'Java',
  'React Native', 'Node.js', 'Express.js', 'MongoDB',
  'SQL', 'Git', 'GitHub', 'CI/CD Pipeline', 'Canva', 'Windows',
  'Machine Learning', 'Data Science'
];

const SkillTicker = () => {
  return (
    <div style={{ padding: '2rem 0', background: 'rgba(0,0,0,0.3)', borderTop: '1px solid var(--glass-border)', borderBottom: '1px solid var(--glass-border)', overflow: 'hidden' }}>
      <div className="marquee-container">
        <div className="marquee-content">
          {skills.concat(skills).map((skill, index) => (
            <div 
              key={index} 
              className="glass"
              style={{ 
                padding: '1rem 2rem', 
                margin: '0 1rem', 
                fontSize: '1.2rem', 
                fontWeight: '600',
                color: 'var(--accent-blue)',
                whiteSpace: 'nowrap'
              }}
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillTicker;
