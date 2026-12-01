import React, { useState } from 'react';
import { MapPin, Calendar, ArrowUpRight, Images, Trophy, Users, ExternalLink, ZoomIn } from 'lucide-react';
import { SectionHeader } from '../ui/SectionHeader';
import { ExperienceGallery } from '../ui/ExperienceGallery';
import {
  communityActivities,
  haxtremeAchievement,
  type CommunityActivity,
  getPlaceholderSvg,
  resolvePublicAsset,
} from '../../data/communityData';

const teammates = [
  {
    name: 'Najla Hamza',
    linkedin: 'https://www.linkedin.com/in/najla-hamza-206aa6331/',
  },
  {
    name: 'Nethsalee Samarawickrama',
    linkedin: 'https://www.linkedin.com/in/nethsalee-samarawickrama-83b825336/',
  },
];

export const Community: React.FC = () => {
  const [selectedActivity, setSelectedActivity] = useState<CommunityActivity | null>(null);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number>(0);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const handleOpenGallery = (activity: CommunityActivity, index = 0) => {
    setSelectedPhotoIndex(index);
    setSelectedActivity(activity);
  };

  const handleCloseGallery = () => {
    setSelectedActivity(null);
  };

  return (
    <section id="community" className="py-24 relative bg-charcoal-900/50 border-t border-maroon-900/40">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 w-[40rem] h-[40rem] bg-maroon-900/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <SectionHeader
          badge="Achievements, Impact & Leadership"
          title="Achievements & Community"
          subtitle="Competitive programming milestones, university leadership, student branch initiatives, hackathon coordination, and STEM outreach."
        />

        {/* Featured Competitive Programming Achievement: HaXtreme 5.0 */}
        <div className="mb-10 rounded-3xl bg-gradient-to-br from-charcoal-850 via-charcoal-900 to-plum-dark border-2 border-maroon-700/70 p-6 sm:p-8 lg:p-10 shadow-2xl relative overflow-hidden group hover:border-rose-dusty/80 transition-all duration-300">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-maroon-800/20 rounded-full blur-3xl pointer-events-none group-hover:bg-maroon-700/30 transition-all duration-500" />

          <div className="relative z-10 space-y-6">
            {/* Top Row: Badge, Title, Placement Pill */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-maroon-900/70">
              <div className="flex items-start gap-4">
                <div className="p-3.5 rounded-2xl bg-maroon-950/90 border border-maroon-700 shadow-inner text-rose-soft flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
                  <Trophy className="w-7 h-7 text-amber-300" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="px-3 py-0.5 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider bg-amber-950/70 text-amber-200 border border-amber-700/60">
                      Competitive Programming Achievement
                    </span>
                    <span className="px-3 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-maroon-900/80 text-rose-soft border border-maroon-700/60">
                      Team 3Bs
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-warm-50 font-serif">
                    HaXtreme 5.0 Grand Finals
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm font-mono text-rose-soft/80 mt-1.5">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-rose-dusty" />
                      October 24, 2026
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-rose-dusty" />
                      Faculty of Engineering, University of Ruhuna
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="px-4 py-2.5 rounded-2xl bg-charcoal-950/90 border border-amber-700/50 text-center shadow-sm">
                  <span className="block text-lg sm:text-xl font-extrabold text-amber-300 font-serif leading-tight">
                    Top 40
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-rose-soft/75">
                    Out of 170+ Teams
                  </span>
                </div>
                <div className="px-4 py-2.5 rounded-2xl bg-charcoal-950/90 border border-maroon-800/80 text-center shadow-sm">
                  <span className="block text-lg sm:text-xl font-extrabold text-rose-soft font-serif leading-tight">
                    4 Hours
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-rose-soft/75">
                    HackerRank Qualifier
                  </span>
                </div>
              </div>
            </div>

            {/* Description & Takeaways */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-sm sm:text-base text-warm-200/95 font-sans leading-relaxed">
                  Secured a place among the <strong className="text-warm-50 font-semibold">Top 40 teams out of 170+ participating teams</strong> in HaXtreme 5.0, beginning with a challenging four-hour online coding competition on HackerRank and earning the opportunity to compete in the <strong className="text-warm-50 font-semibold">Grand Finals</strong> at the University of Ruhuna.
                </p>
                <p className="text-xs sm:text-sm text-rose-soft/85 font-sans leading-relaxed">
                  Beyond the milestone, the competition strengthened algorithmic problem-solving, analytical thinking under time pressure, and collaborative engineering as a team.
                </p>
              </div>

              {/* Teammates Box */}
              <div className="lg:col-span-5 p-4 sm:p-5 rounded-2xl bg-charcoal-950/75 border border-maroon-900/80 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-rose-dusty font-semibold">
                  <Users className="w-4 h-4" />
                  <span>Team 3Bs Collaborators</span>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {teammates.map((member) => (
                    <a
                      key={member.name}
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-charcoal-900 hover:bg-maroon-900/60 text-warm-100 hover:text-white border border-maroon-800/70 hover:border-rose-dusty/70 transition-all"
                    >
                      <span>{member.name}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-rose-dusty" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* 3-Photo Event Gallery Strip */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-rose-soft/75 flex items-center gap-2 font-semibold">
                  <Images className="w-4 h-4 text-rose-dusty" />
                  <span>Grand Finals Moments (3 Photos)</span>
                </span>
                <button
                  type="button"
                  onClick={() => handleOpenGallery(haxtremeAchievement, 0)}
                  className="text-xs font-mono text-rose-dusty hover:text-white inline-flex items-center gap-1 transition-colors"
                >
                  <span>Open Gallery</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {haxtremeAchievement.images.map((photo, idx) => {
                  const errorKey = `${haxtremeAchievement.id}-${idx}`;
                  const hasPhotoError = !!imgErrors[errorKey];
                  const photoSrc = hasPhotoError
                    ? getPlaceholderSvg(
                        haxtremeAchievement.shortTitle,
                        'Team 3Bs • Grand Finals',
                        idx + 1,
                        haxtremeAchievement.images.length
                      )
                    : resolvePublicAsset(photo.url);

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleOpenGallery(haxtremeAchievement, idx)}
                      className="group/photo relative aspect-[16/10] rounded-2xl overflow-hidden bg-charcoal-950 border border-maroon-800/70 hover:border-rose-dusty/80 shadow-md transition-all text-left"
                    >
                      <img
                        src={photoSrc}
                        alt={photo.caption || `HaXtreme 5.0 Photo ${idx + 1}`}
                        className="w-full h-full object-cover object-center transition-transform duration-500 group-hover/photo:scale-105"
                        onError={() => {
                          setImgErrors((prev) => ({ ...prev, [errorKey]: true }));
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-transparent to-transparent opacity-80 group-hover/photo:opacity-95 transition-opacity" />
                      <div className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-charcoal-950/80 border border-maroon-800/70 text-rose-soft opacity-0 group-hover/photo:opacity-100 transition-opacity">
                        <ZoomIn className="w-3.5 h-3.5" />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 p-3 flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono text-warm-100 truncate">
                          Photo {idx + 1} of 3
                        </span>
                        <span className="text-[10px] font-mono text-rose-dusty flex-shrink-0">
                          Enlarge
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tags Footer */}
            <div className="pt-4 border-t border-maroon-900/60 flex flex-wrap items-center gap-2">
              {[
                'HaXtreme 5.0',
                'Competitive Programming',
                'Problem Solving',
                'Team 3Bs',
                'Teamwork',
                'IEEE',
                'University of Ruhuna',
              ].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-xl text-xs font-mono bg-charcoal-950/90 text-rose-soft/85 border border-maroon-900/80"
                >
                  #{tag.replace(/\s+/g, '')}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Responsive Photo Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {communityActivities.map((activity: CommunityActivity) => {
            const hasError = !!imgErrors[activity.id];
            const imgSrc = hasError
              ? getPlaceholderSvg(activity.shortTitle, activity.role, 1, activity.images.length)
              : resolvePublicAsset(activity.coverImage);

            return (
              <div
                key={activity.id}
                onClick={() => handleOpenGallery(activity)}
                className={`${activity.gridSpan} group relative rounded-3xl overflow-hidden cursor-pointer border border-maroon-800/70 hover:border-rose-dusty/80 bg-charcoal-850 shadow-2xl transition-all duration-500 hover:-translate-y-1 hover:shadow-maroon`}
              >
                {/* Image Container */}
                <div className={`relative w-full ${activity.aspectRatio} overflow-hidden bg-charcoal-950`}>
                  <img
                    src={imgSrc}
                    alt={activity.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    onError={() => {
                      setImgErrors((prev) => ({ ...prev, [activity.id]: true }));
                    }}
                  />

                  {/* Multi-layer Gradient Overlay for high legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/60 to-transparent pointer-events-none transition-opacity duration-300 group-hover:via-charcoal-950/50" />
                  
                  {/* Subtle top shade */}
                  <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-charcoal-950/70 to-transparent pointer-events-none" />

                  {/* Top Badges Bar */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-maroon-950/90 text-rose-soft border border-maroon-700/80 backdrop-blur-md shadow-md">
                      {activity.shortTitle}
                    </span>

                    <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-charcoal-950/85 text-rose-soft border border-maroon-800/70 backdrop-blur-md shadow-sm group-hover:border-rose-dusty/80 transition-colors">
                      <Images className="w-3.5 h-3.5 text-rose-dusty" />
                      <span>{activity.images.length} Photos</span>
                    </div>
                  </div>

                  {/* Bottom Information Overlay */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 space-y-2 pointer-events-none">
                    {/* Role Tag & Title */}
                    <div className="space-y-1">
                      <div className="text-xs sm:text-sm font-mono text-rose-dusty font-semibold tracking-wide flex items-center gap-2">
                        <span>{activity.role}</span>
                        {activity.date && (
                          <>
                            <span className="text-rose-soft/40">•</span>
                            <span className="flex items-center gap-1 text-rose-soft/75">
                              <Calendar className="w-3 h-3 text-rose-dusty" />
                              {activity.date}
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold font-serif text-warm-50 tracking-tight group-hover:text-rose-soft transition-colors">
                        {activity.title}
                      </h3>
                    </div>

                    {/* Metadata line if organization or location */}
                    {(activity.organization || activity.location || activity.focus) && (
                      <p className="text-xs sm:text-sm font-mono text-rose-soft/80 flex flex-wrap items-center gap-2">
                        {activity.organization && <span>{activity.organization}</span>}
                        {activity.focus && (
                          <span className="px-2 py-0.5 rounded bg-maroon-900/60 border border-maroon-700 text-rose-soft text-[11px]">
                            {activity.focus}
                          </span>
                        )}
                        {activity.location && (
                          <span className="flex items-center gap-1 text-rose-soft/70">
                            <MapPin className="w-3 h-3 text-rose-dusty" />
                            {activity.location}
                          </span>
                        )}
                      </p>
                    )}

                    {/* Concise one-line description */}
                    <p className="text-sm sm:text-base text-warm-200/90 font-sans leading-relaxed pt-1 line-clamp-2">
                      "{activity.description}"
                    </p>

                    {/* Visual Call-to-action cue */}
                    <div className="pt-2 flex items-center gap-1.5 text-xs font-mono text-rose-dusty group-hover:text-rose-soft transition-colors font-medium">
                      <span>Click to view photos</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Closing Line */}
        <div className="mt-16 text-center">
          <p className="text-base sm:text-lg font-serif italic text-rose-soft/85 flex items-center justify-center gap-3">
            <span className="w-8 sm:w-12 h-px bg-maroon-700/80" />
            <span>Learning through every team, event and experience.</span>
            <span className="w-8 sm:w-12 h-px bg-maroon-700/80" />
          </p>
        </div>

      </div>

      {/* Lightbox / Gallery Modal */}
      <ExperienceGallery
        activity={selectedActivity}
        initialIndex={selectedPhotoIndex}
        isOpen={!!selectedActivity}
        onClose={handleCloseGallery}
      />
    </section>
  );
};
