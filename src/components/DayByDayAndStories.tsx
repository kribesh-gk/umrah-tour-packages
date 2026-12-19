import React, { useState } from 'react';
import { ArrowRight, Compass, Quote } from 'lucide-react';
import {
  DAY_BY_DAY_ITINERARY,
  PILGRIM_IMAGES,
  PILGRIM_STORIES,
} from '../data/umrahPackages';

interface DayByDayAndStoriesProps {
  onReserveClick: () => void;
}

const ACCENT_STYLES = {
  emerald: {
    bar: 'from-[#075E54] to-[#128C7E]',
    label: 'text-[#0A6B5F]',
    border: 'border-[#BFE3DC]',
    surface: 'bg-[#F2FBF9]',
  },
  gold: {
    bar: 'from-[#C28412] to-[#EAB338]',
    label: 'text-[#8E5F09]',
    border: 'border-[#F2DDA2]',
    surface: 'bg-[#FFFAF0]',
  },
  teal: {
    bar: 'from-[#0B5C6B] to-[#148A9E]',
    label: 'text-[#0B6474]',
    border: 'border-[#B8DFE6]',
    surface: 'bg-[#F0FAFC]',
  },
  coral: {
    bar: 'from-[#BA4B25] to-[#DF764E]',
    label: 'text-[#A03F1E]',
    border: 'border-[#F1CBBE]',
    surface: 'bg-[#FDF4F0]',
  },
};

export const DayByDayAndStories: React.FC<DayByDayAndStoriesProps> = ({
  onReserveClick,
}) => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const markError = (key: string) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <>
      {/* Colorful 6-Day / 5-Night Illustrated Itinerary */}
      <section
        id="itinerary"
        className="border-b border-[#DCEBE8] bg-gradient-to-b from-[#FFF9EE] via-[#FFFFFF] to-[#EDF9F6]"
      >
        <div className="mx-auto max-w-[1200px] px-6 py-14 lg:py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-[#C25A2C]">
                05 Jan – 10 Jan 2027 · Full 6-Day Journey
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#063337] sm:text-4xl">
                Every Moment Thoughtfully Planned for You
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#385054] sm:text-base">
                From your warm welcome at Dubai International to your farewell Tawaf
                in Makkah, see exactly what awaits your family each day.
              </p>
            </div>
            <button
              type="button"
              onClick={onReserveClick}
              className="cursor-pointer inline-flex items-center gap-2 self-start rounded-md bg-[#0A5C57] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0D756F] md:self-auto whitespace-nowrap shrink-0"
            >
              <span>Join This Departure</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {DAY_BY_DAY_ITINERARY.map((item) => {
              const style = ACCENT_STYLES[item.accent];
              return (
                <article
                  key={item.day}
                  className={`group flex flex-col overflow-hidden rounded-xl border ${style.border} bg-white shadow-sm transition-shadow hover:shadow-lg`}
                >
                  <div className={`h-1.5 w-full bg-gradient-to-r ${style.bar}`} />

                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A4A52]">
                    {!imgErrors[item.day] ? (
                      <>
                        <img
                          src={PILGRIM_IMAGES[item.imageKey]}
                          alt={item.alt}
                          referrerPolicy="no-referrer"
                          onError={() => markError(item.day)}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-4">
                          <p className="font-mono text-xs font-bold text-[#F9DC8E] tabular-nums">
                            {item.day} · {item.date}
                          </p>
                          <p className="text-sm font-semibold text-white">
                            {item.city}
                          </p>
                        </div>
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-white">
                        <Compass className="h-8 w-8 text-[#F9DC8E]" aria-hidden="true" />
                        <p className="mt-2 font-display text-xl font-bold">
                          {item.day} · {item.city}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className={`flex flex-1 flex-col p-5 sm:p-6 ${style.surface}`}>
                    <h3 className="font-display text-2xl font-bold leading-snug text-[#063337]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#395155]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Joyful Pilgrim Family Spotlight & Testimonials */}
      <section
        id="stories"
        className="border-b border-[#DCEBE8] bg-gradient-to-br from-[#063E42] via-[#0B5B57] to-[#116F63] text-white"
      >
        <div className="mx-auto max-w-[1200px] px-6 py-14 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Square Family Portrait */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border-2 border-[#F4C553]/60 bg-[#0A4A52] shadow-2xl">
                {!imgErrors.familyPortrait ? (
                  <img
                    src={PILGRIM_IMAGES.familyPortrait}
                    alt="Smiling multi-generational Muslim family dressed in emerald green, cream, and gold modest attire celebrating together in a sunlit Islamic courtyard."
                    referrerPolicy="no-referrer"
                    onError={() => markError('familyPortrait')}
                    className="aspect-square w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex aspect-square items-center justify-center p-8 text-center">
                    <p className="font-display text-2xl font-bold text-[#F9DC8E]">
                      Welcoming Families from Across the UAE
                    </p>
                  </div>
                )}
              </div>
              <p className="mt-3 text-center text-xs font-medium text-[#D8EFEC]">
                Multi-generational families · First-time pilgrims · Guided group care
              </p>
            </div>

            {/* 3 Attributable Pilgrim Stories */}
            <div className="lg:col-span-7">
              <p className="text-xs font-bold text-[#F9DC8E]">
                Trusted by Families Across Dubai, Sharjah &amp; Abu Dhabi
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Warm Memories That Last a Lifetime
              </h2>

              <div className="mt-8 space-y-5">
                {PILGRIM_STORIES.map((story) => (
                  <blockquote
                    key={story.name}
                    className="rounded-xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm sm:p-6"
                  >
                    <Quote
                      className="h-5 w-5 text-[#F4C553]"
                      aria-hidden="true"
                    />
                    <p className="mt-2.5 text-sm leading-relaxed text-[#F0FAF8] sm:text-base">
                      &ldquo;{story.quote}&rdquo;
                    </p>
                    <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-xs">
                      <div>
                        <span className="font-bold text-white">{story.name}</span>
                        <span className="mx-2 text-[#F4C553]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#D2ECE9]">{story.location}</span>
                      </div>
                      <span className="font-medium text-[#F9DC8E]">
                        {story.packageTaken} · {story.outcome}
                      </span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
