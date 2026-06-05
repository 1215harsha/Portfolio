import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" style={{ padding: '6rem 0', borderTop: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.5)' }}>
      <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', justifyContent: 'space-between' }}>
        
        <div style={{ flex: '1 1 300px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: '1.6' }}>
            I'm currently open to new opportunities, collaborations, and graduate studies. Feel free to reach out!
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <a href="mailto:harshavardhanoruganti.13@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-color)' }}>
              <Mail className="text-gradient" /> harshavardhanoruganti.13@gmail.com
            </a>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-color)' }}>
              <Phone className="text-gradient" /> +91-7382588988
            </div>
            <a href="https://github.com/1215harsha" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-color)' }}>
              <FaGithub className="text-gradient" /> github.com/1215harsha
            </a>
            <a href="https://linkedin.com/in/Oruganti HarshaVardhan" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-color)' }}>
              <FaLinkedin className="text-gradient" /> Oruganti HarshaVardhan
            </a>
          </div>
        </div>

        <div style={{ flex: '1 1 400px' }}>
          <form className="glass" onSubmit={handleSubmit} style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <input 
              type="text" 
              placeholder="Name" 
              required
              style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff', outline: 'none' }}
            />
            <input 
              type="email" 
              placeholder="Email" 
              required
              style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff', outline: 'none' }}
            />
            <textarea 
              placeholder="Message" 
              rows="4"
              required
              style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: '#fff', outline: 'none', resize: 'none' }}
            />
            <button type="submit" className="btn" style={{ marginTop: '1rem', width: '100%' }}>
              {submitted ? 'Message Sent!' : 'Send Message'}
            </button>
            {submitted && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                style={{ color: 'var(--accent-blue)', textAlign: 'center', marginTop: '0.5rem' }}
              >
                Thank you! I will get back to you soon.
              </motion.div>
            )}
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;
