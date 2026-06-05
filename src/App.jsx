import { useEffect } from 'react';
import Lenis from 'lenis';
import Background3D from './components/Background3D';
import Hero from './components/Hero';
import About from './components/About';
import SkillTicker from './components/SkillTicker';
import ExperienceTimeline from './components/ExperienceTimeline';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './index.css';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
      smoothTouch: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <Background3D />
      
      <main>
        <Hero />
        <About />
        <SkillTicker />
        <ExperienceTimeline />
        <Projects />
        <Contact />
      </main>
    </>
  );
}

export default App;
