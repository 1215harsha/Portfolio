import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
          style={{ textAlign: 'center' }}
        >
          <h1 style={{ fontSize: '4rem', marginBottom: '1rem' }}>
            Oruganti <span className="text-gradient">HarshaVardhan</span>
          </h1>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 400, color: 'var(--text-muted)', marginBottom: '2rem' }}>
            Information Technology
          </h2>
          <a 
            href="#projects" 
            className="btn" 
            style={{ marginTop: '1rem' }}
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            View My Work
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
