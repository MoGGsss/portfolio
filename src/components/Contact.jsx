import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Github, Linkedin } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import SectionWrapper from './SectionWrapper';
import { StaggerContainer, StaggerItem } from './Reveal';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Contact from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactItems = [
    { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s/g, '')}` },
    { icon: MapPin, label: 'Location', value: personalInfo.location },
  ];

  return (
    <SectionWrapper id="contact">
      <h2 className="section-heading">
        <span className="section-number">07.</span> Get In Touch
        <div className="section-line" />
      </h2>

      <StaggerContainer className="grid lg:grid-cols-2 gap-10">
        <StaggerItem className="space-y-6">
          <p className="text-slate-400 leading-relaxed">
            I&apos;m currently open to new opportunities and collaborations. Whether you have a question,
            a project idea, or just want to say hello — my inbox is always open!
          </p>

          <div className="space-y-4">
            {contactItems.map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className="p-2.5 bg-cyan-400/10 rounded-lg border border-cyan-400/20">
                  <item.icon size={18} className="text-cyan-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-slate-300 hover:text-cyan-400 transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-slate-300">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4 pt-2">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="p-3 glass-card hover:border-cyan-500/40 text-slate-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github size={22} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-3 glass-card hover:border-cyan-500/40 text-slate-400 hover:text-[#0077b5] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin size={22} />
            </a>
          </div>
        </StaggerItem>

        <StaggerItem>
          <form onSubmit={handleSubmit} className="glass-card p-8 space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm text-slate-400 mb-2">Name</label>
            <input
              id="name"
              type="text"
              required
              value={formState.name}
              onChange={(e) => setFormState({ ...formState, name: e.target.value })}
              className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-4 py-3 text-slate-200
                focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-colors"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm text-slate-400 mb-2">Email</label>
            <input
              id="email"
              type="email"
              required
              value={formState.email}
              onChange={(e) => setFormState({ ...formState, email: e.target.value })}
              className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-4 py-3 text-slate-200
                focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-colors"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm text-slate-400 mb-2">Message</label>
            <textarea
              id="message"
              required
              rows={4}
              value={formState.message}
              onChange={(e) => setFormState({ ...formState, message: e.target.value })}
              className="w-full bg-slate-900/80 border border-slate-700 rounded-lg px-4 py-3 text-slate-200 resize-none
                focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-colors"
              placeholder="Your message..."
            />
          </div>
          <button
            type="submit"
            className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold py-3 rounded-lg
              transition-all hover:-translate-y-0.5 shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2"
          >
            <Send size={18} />
            {submitted ? 'Opening email client...' : 'Send Message'}
          </button>
          </form>
        </StaggerItem>
      </StaggerContainer>
    </SectionWrapper>
  );
}
