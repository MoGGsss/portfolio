import { skills } from '../data/portfolioData';
import SectionWrapper from './SectionWrapper';
import { StaggerContainer, StaggerItem } from './Reveal';

const categoryIcons = {
  Programming: '</>',
  Frontend: '{}',
  'Backend & DB': '[]',
  'AI & Libraries': 'AI',
  Techniques: '⚡',
};

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <h2 className="section-heading">
        <span className="section-number">02.</span> Technical Skills
        <div className="section-line" />
      </h2>

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(skills).map(([category, items]) => (
          <StaggerItem key={category} className="glass-card p-6 group">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-cyan-400 font-mono text-lg w-8 h-8 flex items-center justify-center
                bg-cyan-400/10 rounded-lg border border-cyan-400/20">
                {categoryIcons[category] || '•'}
              </span>
              <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                {category}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span
                  key={item}
                  className="bg-slate-900/80 text-slate-300 text-sm px-3 py-1.5 rounded-md
                    border border-slate-700 hover:border-cyan-500/40 hover:text-cyan-300 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  );
}
