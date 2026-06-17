import { motion } from 'framer-motion';
import { Mail, ArrowRight, Download, MapPin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useTypewriter } from '../hooks/useTypewriter';
import ProfileImage from './ProfileImage';

const phrases = ['scalable apps', 'AI solutions', 'digital products'];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const typedPhrase = useTypewriter(phrases, 70, 35, 2200);

  return (
    <section className="pt-28 sm:pt-32 pb-16 sm:pb-20 min-h-[90vh] flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-12">
      <motion.div
        className="flex-1 space-y-5 text-center md:text-left"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.span variants={item} className="tag-pill inline-block">
          {personalInfo.role}
        </motion.span>

        <motion.h1
          variants={item}
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white leading-tight"
        >
          {personalInfo.name.split(' ').map((word, i) => (
            <span key={i}>
              {i === personalInfo.name.split(' ').length - 1 ? (
                <span className="gradient-text animate-gradient bg-[length:200%_auto]">
                  {word}
                </span>
              ) : (
                word
              )}{' '}
            </span>
          ))}
        </motion.h1>

        <motion.p
          variants={item}
          className="text-lg md:text-xl text-slate-300 font-light tracking-tight max-w-md mx-auto md:mx-0"
        >
          I build{' '}
          <span className="text-slate-200 font-medium">
            {typedPhrase}
            <span className="cursor-blink text-cyan-400 font-light ml-0.5">|</span>
          </span>
        </motion.p>

        <motion.p
          variants={item}
          className="max-w-lg text-sm md:text-base text-slate-500 leading-relaxed mx-auto md:mx-0"
        >
          {personalInfo.heroTagline}
        </motion.p>

        <motion.div
          variants={item}
          className="flex items-center gap-2 text-slate-500 text-sm justify-center md:justify-start"
        >
          <MapPin size={16} className="text-cyan-400" />
          <span>{personalInfo.location}</span>
        </motion.div>

        <motion.div
          variants={item}
          className="flex flex-wrap gap-3 sm:gap-4 justify-center md:justify-start pt-4"
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className="group w-full sm:w-auto bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold px-6 py-3 rounded-lg
              transition-all duration-300 shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40
              hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <Mail size={20} className="group-hover:scale-110 transition-transform" />
            Contact Me
          </a>
          <a
            href="#projects"
            className="w-full sm:w-auto border border-slate-600 hover:border-cyan-400 text-slate-300 hover:text-cyan-400
              px-6 py-3 rounded-lg transition-all duration-300 hover:-translate-y-0.5
              flex items-center justify-center gap-2 group"
          >
            View Work
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="/resume.pdf"
            download
            className="w-full sm:w-auto border border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200
              px-6 py-3 rounded-lg transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <Download size={18} />
            Resume
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.85, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <ProfileImage size="lg" />
      </motion.div>
    </section>
  );
}
