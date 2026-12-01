import React, { useState, useMemo } from 'react';
import { 
  Sparkles, 
  Code2, 
  ShieldCheck, 
  Brain, 
  Server, 
  Database, 
  Wrench, 
  Search, 
  X, 
  SlidersHorizontal 
} from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { skillsList, skillCategories, levelColors } from '../../data/skillsData';
import type { SkillItem } from '../../types';

const categoryIcons: Record<string, React.ReactNode> = {
  "QA": <ShieldCheck className="w-4 h-4 text-rose-soft" />,
  "Machine Learning & Data": <Brain className="w-4 h-4 text-rose-soft" />,
  "Programming": <Code2 className="w-4 h-4 text-rose-soft" />,
  "Development": <Server className="w-4 h-4 text-rose-soft" />,
  "Database": <Database className="w-4 h-4 text-rose-soft" />,
  "Tools": <Wrench className="w-4 h-4 text-rose-soft" />,
};

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Category count calculation
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: skillsList.length };
    skillsList.forEach((s) => {
      counts[s.category] = (counts[s.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Filter skills based on category and search query
  const filteredSkills = useMemo(() => {
    return skillsList.filter((s) => {
      const matchesCategory = activeCategory === 'All' || s.category === activeCategory;
      const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            s.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            s.level.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="skills" className="py-24 relative bg-charcoal-900/50 border-t border-maroon-900/40">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/3 w-[36rem] h-[36rem] bg-maroon-900/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeader
          badge="Technical Competencies"
          title="Skills & Technologies"
          subtitle="A transparent representation of my working capabilities, categorized by practical application, continuous study, and modern engineering tools."
        />

        {/* Search & Filter Bar */}
        <div className="max-w-2xl mx-auto mb-10">
          <div className="relative">
            <Search className="w-5 h-5 text-rose-soft/60 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search skills (e.g. Postman, Python, React, MySQL, Selenium...)"
              className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-charcoal-850 border border-maroon-800/80 text-warm-100 text-sm focus:outline-none focus:border-rose-dusty transition-all placeholder:text-rose-soft/40 shadow-inner"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-rose-soft/60 hover:text-white rounded-lg transition-colors"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Legend for Proficiency Levels */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mb-8 p-4 rounded-2xl bg-charcoal-850 border border-maroon-900/70 max-w-3xl mx-auto shadow-sm">
          <span className="text-xs font-mono uppercase tracking-wider text-rose-soft/70 font-semibold mr-1">
            Proficiency Levels:
          </span>
          {Object.entries(levelColors).map(([level, style]) => (
            <div key={level} className="flex items-center gap-2">
              <span className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
              <span className="text-xs font-sans font-medium text-warm-200">{level}</span>
            </div>
          ))}
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {skillCategories.map((cat) => {
            const isSelected = activeCategory === cat;
            const count = categoryCounts[cat] || 0;

            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-maroon-900 to-maroon-800 text-white border border-maroon-600 shadow-maroon-sm'
                    : 'bg-charcoal-850 text-rose-soft/70 hover:text-white hover:bg-maroon-950 border border-maroon-900/70'
                }`}
              >
                {categoryIcons[cat]}
                <span>{cat}</span>
                <span className={`px-1.5 py-0.2 rounded-md text-[10px] font-mono ${
                  isSelected ? 'bg-maroon-950 text-rose-soft' : 'bg-charcoal-900 text-rose-soft/60'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        {filteredSkills.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {filteredSkills.map((skill: SkillItem, idx: number) => {
              const levelStyle = levelColors[skill.level] || levelColors["Familiar"];

              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-charcoal-850 border border-maroon-900/70 hover:border-rose-dusty/60 hover:bg-charcoal-800 transition-all duration-300 shadow-sm flex flex-col justify-between group"
                >
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-rose-soft/60 uppercase block truncate">
                      {skill.category}
                    </span>
                    <h4 className="text-sm font-bold text-warm-50 font-serif group-hover:text-rose-soft transition-colors truncate">
                      {skill.name}
                    </h4>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-maroon-900/50 flex items-center justify-between">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono border ${levelStyle.bg} ${levelStyle.border}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${levelStyle.dot}`} />
                      <span className="truncate">{skill.level}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 px-4 rounded-2xl bg-charcoal-850 border border-maroon-900/70 max-w-md mx-auto space-y-3">
            <SlidersHorizontal className="w-8 h-8 text-rose-dusty mx-auto opacity-70" />
            <h4 className="text-base font-bold text-warm-50 font-serif">No skills matching "{searchQuery}"</h4>
            <p className="text-xs text-rose-soft/70">
              Try a different keyword or reset the category filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-maroon-800 text-white border border-maroon-600 hover:bg-maroon-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Authentic Assurance Notice */}
        <div className="mt-12 text-center text-xs font-mono text-rose-soft/60">
          * Transparent proficiency ratings based on undergraduate coursework, university capstone execution, and continuous study.
        </div>

      </div>
    </section>
  );
};
