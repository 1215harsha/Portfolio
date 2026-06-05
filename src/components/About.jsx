import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" style={{ padding: '4rem 0' }}>
      <div className="container">
        <motion.div 
          className="glass"
          style={{ padding: '3rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>About <span className="text-gradient">Me</span></h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>
            Final year B.Tech student in Information Technology at MLR Institute of Technology, currently preparing for graduate studies. Passionate about bridging the gap between web development and machine learning.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
