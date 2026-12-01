import React, { useState } from 'react';
import { 
  Car, 
  CalendarCheck, 
  CheckCircle2, 
  Sparkles, 
  Code2, 
  ArrowUpRight, 
  Github, 
  UserCheck, 
  Layers, 
  AlertTriangle, 
  Check, 
  ChevronRight, 
  ZoomIn, 
  Info, 
  FolderGit2, 
  ShieldCheck,
  Server,
  Database,
  ExternalLink
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { Lightbox } from '../ui/Lightbox';
import { projectsList, type ProjectItem } from '../../data/projectsData';
import { vmasProject } from '../../data/vmasData';
import { resolvePublicAsset } from '../../data/communityData';
import type { ProjectScreenshot } from '../../types';

const iconMap: Record<string, React.ReactNode> = {
  Car: <Car className="w-6 h-6 text-rose-soft" />,
  CalendarCheck: <CalendarCheck className="w-6 h-6 text-rose-soft" />,
};

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'vmas' | 'medibook'>('all');
  const [activeVmasTab, setActiveVmasTab] = useState<'overview' | 'contributions' | 'features' | 'gallery'>('overview');
  const [selectedScreenshot, setSelectedScreenshot] = useState<ProjectScreenshot | null>(null);

  const filteredProjects = activeFilter === 'all'
    ? projectsList
    : projectsList.filter(p => p.id === activeFilter);

  return (
    <section id="projects" className="py-24 relative bg-charcoal-900/60 border-t border-maroon-900/40">
      
      {/* Background ambient radial glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] bg-maroon-900/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeader
          badge="Engineering & Development"
          title="Featured Projects"
          subtitle="Real-world academic and collaborative engineering software showcasing full-stack development, quality verification, and scalable system design."
        />

        {/* Top Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              activeFilter === 'all'
                ? 'bg-gradient-to-r from-maroon-900 to-maroon-800 text-white border border-maroon-600 shadow-maroon-sm'
                : 'bg-charcoal-850 text-rose-soft/70 hover:text-white hover:bg-maroon-950 border border-maroon-900/70'
            }`}
          >
            All Projects (2)
          </button>
          <button
            onClick={() => setActiveFilter('vmas')}
            className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeFilter === 'vmas'
                ? 'bg-gradient-to-r from-maroon-900 to-maroon-800 text-white border border-maroon-600 shadow-maroon-sm'
                : 'bg-charcoal-850 text-rose-soft/70 hover:text-white hover:bg-maroon-950 border border-maroon-900/70'
            }`}
          >
            <Car className="w-4 h-4 text-rose-dusty" />
            <span>V-MAS (Capstone)</span>
          </button>
          <button
            onClick={() => setActiveFilter('medibook')}
            className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              activeFilter === 'medibook'
                ? 'bg-gradient-to-r from-maroon-900 to-maroon-800 text-white border border-maroon-600 shadow-maroon-sm'
                : 'bg-charcoal-850 text-rose-soft/70 hover:text-white hover:bg-maroon-950 border border-maroon-900/70'
            }`}
          >
            <CalendarCheck className="w-4 h-4 text-rose-dusty" />
            <span>MediBook</span>
          </button>
        </div>

        {/* Project Content */}
        <div className="space-y-12">
          
          {/* 1. V-MAS Capstone Deep Dive (Always shown on 'all' or 'vmas') */}
          {(activeFilter === 'all' || activeFilter === 'vmas') && (
            <div className="rounded-3xl bg-gradient-to-b from-charcoal-850 via-charcoal-900 to-plum-dark border-2 border-maroon-700/80 p-6 sm:p-10 shadow-2xl relative overflow-hidden group">
              
              {/* Corner ambient glow */}
              <div className="absolute -top-32 -right-32 w-80 h-80 bg-maroon-800/20 rounded-full blur-3xl pointer-events-none group-hover:bg-maroon-700/30 transition-all duration-700" />

              <div className="relative z-10 space-y-8">
                
                {/* Header Info */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-maroon-900/70">
                  <div className="flex items-start gap-4">
                    <div className="p-3.5 rounded-2xl bg-maroon-950/90 border border-maroon-700 shadow-inner text-rose-soft flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                      <Car className="w-7 h-7 text-rose-soft" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-3xl sm:text-4xl font-extrabold text-warm-50 font-serif">
                          {vmasProject.title}
                        </h3>
                        <span className="text-xl sm:text-2xl font-normal text-rose-dusty font-serif hidden sm:inline">
                          —
                        </span>
                        <span className="text-lg sm:text-xl font-medium text-rose-soft/90 font-sans">
                          {vmasProject.tagline}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-mono text-rose-soft/70 mt-1">
                        Sabaragamuwa University of Sri Lanka • Capstone Project
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <span className="px-3.5 py-1.5 rounded-full text-xs font-mono font-bold bg-maroon-900 text-rose-soft border border-maroon-700 shadow-sm flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{vmasProject.status}</span>
                    </span>

                    <a
                      href="https://github.com/WathminiAyesha/portfolio"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl text-xs font-mono font-medium text-rose-soft hover:text-white bg-charcoal-950 hover:bg-maroon-950 border border-maroon-900 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Repository</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Sub-Tabs for V-MAS: Overview, Contributions, Features, Screenshots */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-maroon-900/70 pb-4">
                  <div className="flex flex-wrap items-center gap-2 bg-charcoal-950 p-1.5 rounded-2xl border border-maroon-900/80">
                    <button
                      onClick={() => setActiveVmasTab('overview')}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                        activeVmasTab === 'overview'
                          ? 'bg-maroon-800 text-white shadow-maroon-sm border border-maroon-600'
                          : 'text-rose-soft/70 hover:text-white hover:bg-maroon-950'
                      }`}
                    >
                      System Overview & Problem
                    </button>
                    <button
                      onClick={() => setActiveVmasTab('contributions')}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                        activeVmasTab === 'contributions'
                          ? 'bg-maroon-800 text-white shadow-maroon-sm border border-maroon-600'
                          : 'text-rose-soft/70 hover:text-white hover:bg-maroon-950'
                      }`}
                    >
                      My Contributions
                    </button>
                    <button
                      onClick={() => setActiveVmasTab('features')}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                        activeVmasTab === 'features'
                          ? 'bg-maroon-800 text-white shadow-maroon-sm border border-maroon-600'
                          : 'text-rose-soft/70 hover:text-white hover:bg-maroon-950'
                      }`}
                    >
                      Core Architecture
                    </button>
                    <button
                      onClick={() => setActiveVmasTab('gallery')}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
                        activeVmasTab === 'gallery'
                          ? 'bg-maroon-800 text-white shadow-maroon-sm border border-maroon-600'
                          : 'text-rose-soft/70 hover:text-white hover:bg-maroon-950'
                      }`}
                    >
                      <ZoomIn className="w-3.5 h-3.5" />
                      <span>UI Gallery ({vmasProject.screenshots.length})</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    {['React.js', 'Spring Boot', 'MySQL', 'JWT', 'Postman'].map((t, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-charcoal-950 text-rose-soft/80 border border-maroon-900">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tab 1: Overview & Problem Story */}
                {activeVmasTab === 'overview' && (
                  <div className="space-y-6 animate-fadeIn">
                    <p className="text-base text-rose-soft/90 font-sans leading-relaxed">
                      {vmasProject.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="p-6 rounded-2xl bg-charcoal-850 border border-maroon-900/80 space-y-3">
                        <div className="flex items-center gap-2 text-rose-dusty font-serif font-bold text-base">
                          <AlertTriangle className="w-5 h-5 text-amber-400" />
                          <span>The Fleet Management Problem</span>
                        </div>
                        <p className="text-xs sm:text-sm text-rose-soft/80 font-sans leading-relaxed">
                          {vmasProject.problemStory.problem}
                        </p>
                      </div>

                      <div className="p-6 rounded-2xl bg-charcoal-850 border border-maroon-900/80 space-y-3">
                        <div className="flex items-center gap-2 text-emerald-300 font-serif font-bold text-base">
                          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                          <span>The Engineering Solution & Impact</span>
                        </div>
                        <p className="text-xs sm:text-sm text-rose-soft/80 font-sans leading-relaxed">
                          {vmasProject.problemStory.solution}
                        </p>
                      </div>
                    </div>

                    {/* Roles Governance */}
                    <div className="space-y-3 pt-2">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-rose-soft/70 font-semibold flex items-center gap-2">
                        <UserCheck className="w-4 h-4 text-rose-dusty" />
                        <span>Multi-Role Governance Model:</span>
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {vmasProject.roles.map((r, rIdx) => {
                          const [roleTitle, roleDesc] = r.split('(');
                          return (
                            <div key={rIdx} className="p-3.5 rounded-xl bg-charcoal-950/80 border border-maroon-900/80">
                              <span className="text-xs font-bold text-warm-100 font-mono block mb-1">
                                {roleTitle.trim()}
                              </span>
                              {roleDesc && (
                                <p className="text-[11px] text-rose-soft/75 font-sans leading-relaxed">
                                  {roleDesc.replace(')', '')}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab 2: Authentic Contributions */}
                {activeVmasTab === 'contributions' && (
                  <div className="space-y-6 animate-fadeIn">
                    <div className="p-4 rounded-xl bg-maroon-950/70 border border-maroon-800/60 flex items-start gap-3">
                      <Sparkles className="w-5 h-5 text-rose-dusty flex-shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-rose-soft/90 font-sans leading-relaxed">
                        <strong className="text-warm-100 font-semibold">Authentic Contributions:</strong> As part of a multidisciplinary undergraduate team, my primary ownership centered on reporting and analytics, document compliance validation, user account settings, alert notification triggers, and API verification with Postman.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {vmasProject.myContributions.map((contrib, cIdx) => (
                        <div
                          key={cIdx}
                          className="p-5 rounded-2xl bg-charcoal-850 border border-maroon-900/70 hover:border-maroon-700 transition-colors flex flex-col justify-between"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4 text-rose-dusty flex-shrink-0" />
                              <h5 className="text-sm font-bold text-warm-50 font-serif">
                                {contrib.area}
                              </h5>
                            </div>
                            <p className="text-xs text-rose-soft/80 font-sans leading-relaxed">
                              {contrib.description}
                            </p>
                          </div>

                          <ul className="mt-4 pt-3 border-t border-maroon-900/60 space-y-1.5">
                            {contrib.details.map((d, dIdx) => (
                              <li key={dIdx} className="text-[11px] text-rose-soft/70 flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-rose-dusty mt-1 flex-shrink-0" />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Tab 3: Core Features */}
                {activeVmasTab === 'features' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 animate-fadeIn">
                    {vmasProject.keyFeatures.map((cat, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-2xl bg-charcoal-850 border border-maroon-900/70 space-y-3"
                      >
                        <h5 className="text-xs font-mono uppercase tracking-wider text-rose-soft font-bold border-b border-maroon-900/80 pb-2">
                          {cat.category}
                        </h5>
                        <ul className="space-y-2">
                          {cat.items.map((feat, fIdx) => (
                            <li key={fIdx} className="text-xs text-rose-soft/80 flex items-start gap-2">
                              <ChevronRight className="w-3.5 h-3.5 text-rose-dusty flex-shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tab 4: Screenshots Gallery */}
                {activeVmasTab === 'gallery' && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {vmasProject.screenshots.map((s) => (
                        <div
                          key={s.id}
                          onClick={() => setSelectedScreenshot(s)}
                          className="group relative rounded-2xl bg-charcoal-850 border border-maroon-900/80 overflow-hidden cursor-pointer hover:border-rose-dusty/60 transition-all shadow-md"
                        >
                          <div className="relative aspect-[16/10] bg-charcoal-950 overflow-hidden">
                            <img
                              src={resolvePublicAsset(s.imagePath)}
                              alt={s.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-maroon-950/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                              <span className="px-3 py-1.5 rounded-lg bg-maroon-800 text-white text-xs font-mono flex items-center gap-1.5 shadow-lg">
                                <ZoomIn className="w-3.5 h-3.5" />
                                <span>Click to Enlarge</span>
                              </span>
                            </div>
                            <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded text-[10px] font-mono bg-charcoal-900/90 text-rose-soft border border-maroon-700/60">
                              {s.category}
                            </span>
                          </div>

                          <div className="p-3.5 bg-charcoal-850 space-y-1">
                            <h5 className="text-xs font-bold text-warm-50 font-serif group-hover:text-rose-soft transition-colors truncate">
                              {s.title}
                            </h5>
                            <p className="text-[11px] text-rose-soft/75 line-clamp-2">
                              {s.caption}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* 2. MediBook Doctor Appointment & Clinic Booking System */}
          {(activeFilter === 'all' || activeFilter === 'medibook') && (
            <div className="rounded-3xl bg-charcoal-850/90 border border-maroon-800/60 p-6 sm:p-10 shadow-xl hover:border-rose-dusty/60 transition-all relative overflow-hidden group">
              <div className="relative z-10 space-y-6">
                
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-maroon-900/60">
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="p-3.5 rounded-2xl bg-maroon-950/80 border border-maroon-800 shadow-inner text-rose-soft flex-shrink-0 group-hover:scale-105 transition-all">
                      <CalendarCheck className="w-6 h-6 text-rose-soft" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-warm-50 font-serif">
                          MediBook
                        </h3>
                        <span className="text-xl sm:text-2xl font-normal text-rose-dusty font-serif hidden sm:inline">
                          —
                        </span>
                        <span className="text-lg sm:text-xl font-medium text-rose-soft/90 font-sans">
                          Doctor Appointment & Healthcare Booking System
                        </span>
                      </div>
                      <p className="text-xs font-mono text-rose-soft/70 mt-1">
                        Full-Stack Healthcare Web Application • Ongoing Development
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold bg-emerald-950/70 text-emerald-200 border border-emerald-800/60">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Ongoing Project</span>
                    </span>

                    <a
                      href="https://github.com/WathminiAyesha"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl text-xs font-mono font-medium text-rose-soft hover:text-white bg-charcoal-950 hover:bg-maroon-950 border border-maroon-900 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>GitHub</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                {/* Highlights */}
                <div className="space-y-3.5 py-2">
                  <h4 className="text-xs sm:text-sm font-mono uppercase tracking-wider text-rose-soft/70 font-semibold">
                    Key Features & Technical Execution:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      'Developing a web-based medical appointment booking platform for doctors and patients.',
                      'Implementing appointment scheduling, doctor availability slots, and patient booking management.',
                      'Designing secure user authentication, role management, and RESTful API endpoints.',
                      'Conducting functional testing and API validation to ensure reliable healthcare workflows.'
                    ].map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-warm-200/90 leading-relaxed font-sans p-3 rounded-xl bg-charcoal-900/60 border border-maroon-900/60">
                        <CheckCircle2 className="w-5 h-5 text-rose-dusty flex-shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Pills */}
                <div className="pt-4 border-t border-maroon-900/60 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-rose-soft/60 uppercase font-semibold mr-1">
                    Tech Stack:
                  </span>
                  {['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT', 'Git', 'GitHub'].map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-xl text-xs font-mono font-medium bg-charcoal-950 text-rose-soft/90 border border-maroon-900/80"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          )}

        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedScreenshot && (
        <Lightbox
          isOpen={!!selectedScreenshot}
          onClose={() => setSelectedScreenshot(null)}
          imageSrc={resolvePublicAsset(selectedScreenshot.imagePath)}
          title={selectedScreenshot.title}
          caption={selectedScreenshot.caption}
          category={selectedScreenshot.category}
        />
      )}
    </section>
  );
};
