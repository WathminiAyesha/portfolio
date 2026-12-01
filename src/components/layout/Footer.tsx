import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart, Sparkles, FileDown } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-charcoal-950 border-t border-maroon-900/60 pt-16 pb-12 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-maroon-800/10 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-maroon-900/50">
          
          {/* Col 1: Identity & Bio */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-maroon-800 to-plum-dark flex items-center justify-center border border-maroon-600/50 shadow-maroon-sm">
                <span className="font-serif font-bold text-lg text-warm-50">W</span>
              </div>
              <div>
                <span className="font-serif font-bold text-xl text-warm-50 block">
                  {personalInfo.name}
                </span>
                <span className="text-xs font-mono text-rose-soft/70">
                  {personalInfo.university}
                </span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-rose-soft/80 max-w-md font-sans leading-relaxed">
              Information Systems undergraduate at Sabaragamuwa University of Sri Lanka.
              Dedicated to learning, building, and verifying robust software through Quality Assurance,
              Machine Learning, Data Science, and modern web engineering.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-charcoal-900 border border-maroon-800/60 text-rose-soft hover:text-white hover:bg-maroon-900/60 hover:border-maroon-600 transition-all"
                aria-label="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-charcoal-900 border border-maroon-800/60 text-rose-soft hover:text-white hover:bg-maroon-900/60 hover:border-maroon-600 transition-all"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.socials.email}`}
                className="p-2.5 rounded-xl bg-charcoal-900 border border-maroon-800/60 text-rose-soft hover:text-white hover:bg-maroon-900/60 hover:border-maroon-600 transition-all"
                aria-label="Email Contact"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.cvPath}
                download="Wathmini-Ayesha-CV.pdf"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono bg-charcoal-900 border border-maroon-800/60 text-rose-soft hover:text-white hover:bg-maroon-900/60 transition-all"
                aria-label="Download CV"
              >
                <FileDown className="w-3.5 h-3.5 text-rose-dusty" />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-rose-soft font-semibold mb-4">
              Sections
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-warm-300/80 font-sans">
              <li><a href="#home" className="hover:text-rose-soft transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-rose-soft transition-colors">About Me</a></li>
              <li><a href="#projects" className="hover:text-rose-soft transition-colors">Featured Projects</a></li>
              <li><a href="#qa" className="hover:text-rose-soft transition-colors">Quality Assurance</a></li>
              <li><a href="#skills" className="hover:text-rose-soft transition-colors">Technical Skills</a></li>
            </ul>
          </div>

          {/* Col 3: Academic & Community */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-rose-soft font-semibold mb-4">
              Credentials & Community
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-warm-300/80 font-sans">
              <li><a href="#certifications" className="hover:text-rose-soft transition-colors">Certifications & Specializations</a></li>
              <li><a href="#community" className="hover:text-rose-soft transition-colors">Community & Leadership</a></li>
              <li><a href="#education" className="hover:text-rose-soft transition-colors">Education (SUSL)</a></li>
              <li><a href="#contact" className="hover:text-rose-soft transition-colors">Contact / Inquiries</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-warm-400/70 font-sans">
          <p className="flex items-center gap-1.5">
            Designed for <span className="text-rose-soft font-medium">{personalInfo.name}</span> • Learn → Build → Test → Contribute → Grow
          </p>
          <div className="flex items-center gap-6">
            <span className="text-[11px] font-mono text-maroon-400">Authentic Undergraduate Portfolio</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-charcoal-900 border border-maroon-800/60 text-rose-soft hover:text-white hover:bg-maroon-900/60 transition-colors"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
