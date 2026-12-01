import React, { useState } from 'react';
import { 
  Award, 
  ExternalLink, 
  Calendar, 
  CheckCircle, 
  Sparkles, 
  BookOpen, 
  X, 
  ShieldCheck, 
  GraduationCap 
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { certificationsList } from '../../data/certificationsData';
import type { CertificationItem } from '../../types';

export const Certifications: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(null);
  const [filterDomain, setFilterDomain] = useState<string>('All');

  const domainCategories = ['All', 'Machine Learning & AI', 'Python & Programming', 'Software & Web'];

  const getDomain = (cert: CertificationItem): string => {
    if (cert.title.includes('Machine Learning') || cert.title.includes('Artificial Intelligence')) {
      return 'Machine Learning & AI';
    }
    if (cert.title.includes('Python')) {
      return 'Python & Programming';
    }
    return 'Software & Web';
  };

  const filteredCerts = filterDomain === 'All'
    ? certificationsList
    : certificationsList.filter(c => getDomain(c) === filterDomain);

  return (
    <section id="certifications" className="py-24 relative bg-charcoal-950 border-t border-maroon-900/40">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-1/4 w-[36rem] h-[36rem] bg-maroon-900/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeader
          badge="Verified Continuous Learning"
          title="Certifications & Specializations"
          subtitle="Formal academic specializations, engineering certifications, and foundational credentials completed through Stanford Online, DeepLearning.AI, University of Michigan, IBM, and University of Moratuwa."
        />

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {domainCategories.map((domain) => (
            <button
              key={domain}
              onClick={() => setFilterDomain(domain)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                filterDomain === domain
                  ? 'bg-gradient-to-r from-maroon-900 to-maroon-800 text-white border border-maroon-600 shadow-maroon-sm'
                  : 'bg-charcoal-850 text-rose-soft/70 hover:text-white hover:bg-maroon-950 border border-maroon-900/70'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCerts.map((cert: CertificationItem) => (
            <div
              key={cert.id}
              className="p-6 rounded-2xl bg-charcoal-850 border border-maroon-800/60 hover:border-rose-dusty/60 shadow-sm hover:shadow-maroon-sm transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Issuer & Platform Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2.5 rounded-xl bg-maroon-900/60 border border-maroon-700/60 group-hover:bg-maroon-800 transition-colors">
                      <Award className="w-5 h-5 text-rose-dusty" />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-semibold text-warm-100 block">
                        {cert.issuer}
                      </span>
                      {cert.platform && (
                        <span className="text-[10px] font-mono text-rose-soft/60">
                          via {cert.platform}
                        </span>
                      )}
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-rose-soft/70">
                    <Calendar className="w-3 h-3 text-rose-dusty" />
                    {cert.issueDate}
                  </span>
                </div>

                {/* Certificate Title */}
                <h4 className="text-base font-bold text-warm-50 font-serif leading-snug group-hover:text-rose-soft transition-colors">
                  {cert.title}
                </h4>

                {/* Acquired Skills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {cert.skills.map((skill: string, idx: number) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-charcoal-900 text-rose-soft/80 border border-maroon-900"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action / View Credential Details */}
              <div className="mt-6 pt-4 border-t border-maroon-900/60 flex items-center justify-between text-xs font-mono">
                <span className="text-rose-soft/60 flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Curriculum Verified</span>
                </span>

                <button
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex items-center gap-1 text-rose-dusty hover:text-white transition-colors"
                >
                  <span>View Details</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Modern Credential Details Modal */}
      {selectedCert && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-950/90 backdrop-blur-md animate-fadeIn"
          onClick={() => setSelectedCert(null)}
        >
          <div 
            className="relative max-w-lg w-full bg-charcoal-900 border border-maroon-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-maroon-900/70">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-maroon-900/70 border border-maroon-700 text-rose-dusty">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-rose-dusty uppercase tracking-wider block">
                    Credential Verification
                  </span>
                  <span className="text-xs font-mono text-rose-soft/70">
                    {selectedCert.platform || selectedCert.issuer}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setSelectedCert(null)}
                className="p-2 rounded-xl text-rose-soft/70 hover:text-white hover:bg-maroon-950 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Title & Body */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold font-serif text-warm-50 leading-snug">
                {selectedCert.title}
              </h3>

              <div className="p-3.5 rounded-2xl bg-charcoal-850 border border-maroon-900/80 space-y-2 text-xs font-mono text-rose-soft/80">
                <div className="flex justify-between">
                  <span className="text-rose-soft/60">Issuing Organization:</span>
                  <span className="text-warm-100 font-semibold">{selectedCert.issuer}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-rose-soft/60">Delivery Platform:</span>
                  <span className="text-warm-100">{selectedCert.platform || 'Direct'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-rose-soft/60">Completion Date:</span>
                  <span className="text-warm-100">{selectedCert.issueDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-rose-soft/60">Verification Status:</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>Verified Academic Curriculum</span>
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono uppercase text-rose-soft/80 font-bold">
                  Core Skills & Topics Covered:
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCert.skills.map((s, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-charcoal-950 text-rose-soft border border-maroon-800"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedCert(null)}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold bg-maroon-800 hover:bg-maroon-700 text-white border border-maroon-600 transition-colors"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
