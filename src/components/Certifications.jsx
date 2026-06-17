import { Award, Trophy } from 'lucide-react';
import { certifications, achievements } from '../data/portfolioData';
import SectionWrapper from './SectionWrapper';
import { StaggerContainer, StaggerItem } from './Reveal';

export default function Certifications() {
  return (
    <SectionWrapper id="certifications">
      <h2 className="section-heading">
        <span className="section-number">06.</span> Certifications & Achievements
        <div className="section-line" />
      </h2>

      <StaggerContainer className="grid lg:grid-cols-2 gap-8">
        <StaggerItem>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-5">
            <Award size={20} className="text-cyan-400" />
            Certifications
          </h3>
          <StaggerContainer className="space-y-3">
            {certifications.map((cert, index) => (
              <StaggerItem
                key={index}
                className="glass-card px-5 py-4 flex items-center justify-between"
              >
                <span className="text-slate-300 text-sm font-medium">{cert.name}</span>
                <span className="text-xs text-cyan-400/80 font-mono bg-cyan-400/5 px-2 py-1 rounded border border-cyan-400/10">
                  {cert.issuer}
                </span>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </StaggerItem>

        <StaggerItem>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-5">
            <Trophy size={20} className="text-amber-400" />
            Achievements
          </h3>
          <StaggerContainer className="space-y-4">
            {achievements.map((item, index) => (
              <StaggerItem key={index} className="glass-card p-6">
                <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </StaggerItem>
      </StaggerContainer>
    </SectionWrapper>
  );
}
