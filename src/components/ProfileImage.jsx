import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

export default function ProfileImage({ size = 'lg' }) {
  const sizeClasses = {
    sm: 'w-32 h-32',
    md: 'w-48 h-48',
    lg: 'w-64 h-64 md:w-80 md:h-80',
  };

  const textSizes = {
    sm: 'text-4xl',
    md: 'text-5xl',
    lg: 'text-6xl md:text-7xl',
  };

  return (
    <motion.div
      className={`relative ${sizeClasses[size]} flex-shrink-0 animate-float`}
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div
        className={`absolute -inset-1 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-300
          opacity-60 blur-md animate-spin-slow`}
      />
      <div
        className={`relative ${sizeClasses[size]} rounded-full p-[3px] overflow-hidden
          border border-cyan-500/40 animate-pulse-glow`}
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-slate-800 border-2 border-slate-900 flex items-center justify-center">
          {personalInfo.profileImage ? (
            <img
              src={personalInfo.profileImage}
              alt={personalInfo.name}
              className="w-full h-full object-cover object-[center_22%] scale-[1.15]
                contrast-[1.08] brightness-[0.95] transition-transform duration-500 hover:scale-[1.2]"
            />
          ) : (
            <span className={`${textSizes[size]} font-bold text-slate-600 tracking-tighter select-none`}>
              MR
            </span>
          )}
        </div>
      </div>
      <div className="absolute inset-0 rounded-full animate-shine-pulse bg-cyan-400/5 pointer-events-none" />
    </motion.div>
  );
}
