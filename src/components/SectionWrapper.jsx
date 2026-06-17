import { Reveal } from './Reveal';

export default function SectionWrapper({ children, id, className = '' }) {
  return (
    <section id={id} className={`py-20 scroll-mt-24 ${className}`}>
      <Reveal>{children}</Reveal>
    </section>
  );
}
