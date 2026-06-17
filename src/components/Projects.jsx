import { FolderGit2, Star } from 'lucide-react';
import { projects } from '../data/portfolioData';
import SectionWrapper from './SectionWrapper';
import { StaggerContainer, StaggerItem } from './Reveal';

export default function Projects() {
  return (
    <SectionWrapper id="projects">
      <h2 className="section-heading">
        <span className="section-number">04.</span> Featured Projects
        <div className="section-line" />
      </h2>

      <StaggerContainer className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <StaggerItem key={index}>
            <article className="glass-card p-8 group flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <FolderGit2 size={40} className="text-cyan-400" />
              {project.featured && (
                <span className="flex items-center gap-1 text-xs text-amber-400 bg-amber-400/10 px-2 py-1 rounded-full border border-amber-400/20">
                  <Star size={12} fill="currentColor" />
                  Featured
                </span>
              )}
            </div>

            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors">
              {project.title}
            </h3>

            <p className="text-slate-400 mb-6 leading-relaxed flex-grow">
              {project.description}
            </p>

            {project.highlights && (
              <ul className="space-y-2 mb-6">
                {project.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-500">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                    {highlight}
                  </li>
                ))}
              </ul>
            )}

            <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-slate-700/50">
              {project.tags.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>
            </article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </SectionWrapper>
  );
}
