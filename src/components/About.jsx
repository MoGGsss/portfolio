import { personalInfo } from '../data/portfolioData';
import SectionWrapper from './SectionWrapper';
import { StaggerContainer, StaggerItem } from './Reveal';

export default function About() {
  return (
    <SectionWrapper id="about">
      <h2 className="section-heading">
        <span className="section-number">01.</span> About Me
        <div className="section-line" />
      </h2>

      <StaggerContainer className="grid md:grid-cols-5 gap-10 items-start">
        <StaggerItem className="md:col-span-3 space-y-4 text-slate-400 leading-relaxed">
          <p>
            Hello! I&apos;m <span className="text-white font-medium">{personalInfo.name}</span>, a passionate{' '}
            <span className="text-cyan-400">{personalInfo.role}</span> with hands-on experience in
            building responsive web applications and applied AI solutions.
          </p>
          <p>
            My journey spans from developing responsive frontends at Trios Technologies to building
            robust backend logic with Core Java at Prochant. I&apos;m equally passionate about deep learning
            research — my work on preterm birth prediction achieved 94.8% accuracy and was presented at
            ICBDML 2026.
          </p>
          <p>
            I enjoy solving complex problems at the intersection of software engineering and artificial
            intelligence, and I&apos;m always eager to learn new technologies and contribute to impactful projects.
          </p>
        </StaggerItem>

        <StaggerItem className="md:col-span-2 glass-card p-6 space-y-4">
          <h3 className="text-white font-semibold text-lg">Quick Facts</h3>
          <ul className="space-y-3 text-sm">
            {[
              { label: 'Role', value: personalInfo.role },
              { label: 'Education', value: 'B.Tech IT (2026)' },
              { label: 'CGPA', value: '8.3' },
              { label: 'Location', value: personalInfo.location },
              { label: 'Focus', value: 'Web Dev & Applied AI' },
            ].map((item) => (
              <li key={item.label} className="flex justify-between border-b border-slate-700/50 pb-2">
                <span className="text-slate-500">{item.label}</span>
                <span className="text-slate-300 font-medium">{item.value}</span>
              </li>
            ))}
          </ul>
        </StaggerItem>
      </StaggerContainer>
    </SectionWrapper>
  );
}
