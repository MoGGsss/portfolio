import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Background from './components/Background';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import { motion } from 'framer-motion';
import { personalInfo } from './data/portfolioData';

function App() {
  return (
    <div className="min-h-screen relative">
      <Background />
      <ScrollProgress />
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Certifications />
        <Contact />

        <footer className="py-10 text-center text-slate-500 border-t border-slate-800/80 mt-10">
          <motion.p
            className="mb-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Designed & Built by{' '}
            <span className="text-slate-400">{personalInfo.name}</span>
          </motion.p>
          <a
            href={`mailto:${personalInfo.email}`}
            className="hover:text-cyan-400 transition-colors text-sm"
          >
            {personalInfo.email}
          </a>
          <p className="text-xs text-slate-600 mt-4">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </footer>
      </main>

      <BackToTop />
    </div>
  );
}

export default App;
