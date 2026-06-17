import { Briefcase } from 'lucide-react';
import { experience } from '../data/portfolioData';
import SectionWrapper from './SectionWrapper';
import { StaggerContainer, StaggerItem } from './Reveal';

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <h2 className="section-heading">
        <span className="section-number">03.</span> Experience
        <div className="section-line" />
      </h2>

      <div className="relative">
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-slate-700 to-transparent -translate-x-1/2" />

        <StaggerContainer className="space-y-12">
          {experience.map((exp, index) => (
            <StaggerItem key={index} className="relative">
              <div className={`md:flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                <div className="hidden md:flex w-1/2 justify-center">
                  <div className="w-4 h-4 rounded-full bg-cyan-500 border-4 border-slate-950 z-10" />
                </div>

                <div className="md:w-1/2">
                  <div className="glass-card p-6 md:p-8">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-cyan-400/10 rounded-lg border border-cyan-400/20">
                          <Briefcase size={20} className="text-cyan-400" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                          <h4 className="text-cyan-400 font-medium">{exp.company}</h4>
                        </div>
                      </div>
                      <span className="text-xs font-mono text-cyan-400/80 bg-cyan-400/10 px-2 py-1 rounded border border-cyan-400/20 hidden sm:block">
                        {exp.type}
                      </span>
                    </div>

                    <p className="text-sm text-slate-500 font-mono mb-5">{exp.duration}</p>

                    <ul className="space-y-3 text-slate-400 text-sm">
                      {exp.responsibilities.map((point, i) => (
                        <li key={i} className="flex gap-3 items-start">
                          <span className="text-cyan-400 mt-1 text-xs flex-shrink-0">▹</span>
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionWrapper>
  );
}
