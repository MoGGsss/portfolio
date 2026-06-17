import { GraduationCap } from 'lucide-react';
import { education } from '../data/portfolioData';
import SectionWrapper from './SectionWrapper';
import { StaggerContainer, StaggerItem } from './Reveal';

export default function Education() {
  return (
    <SectionWrapper id="education">
      <h2 className="section-heading">
        <span className="section-number">05.</span> Education
        <div className="section-line" />
      </h2>

      <StaggerContainer className="grid md:grid-cols-2 gap-6">
        {education.map((edu, index) => (
          <StaggerItem key={index} className="glass-card p-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-cyan-400/10 rounded-xl border border-cyan-400/20 flex-shrink-0">
                <GraduationCap size={28} className="text-cyan-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                <p className="text-cyan-400 font-medium mb-2">{edu.institution}</p>
                <div className="flex flex-wrap gap-3 text-sm">
                  <span className="text-slate-500 font-mono">{edu.duration}</span>
                  <span className="text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-700">
                    {edu.score}
                  </span>
                </div>
              </div>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  );
}
