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
    border: 'border-[#BFE3DC]',
    surface: 'bg-[#F2FBF9]',
  },
  gold: {
    bar: 'from-[#C28412] to-[#EAB338]',
    border: 'border-[#F2DDA2]',
    surface: 'bg-[#FFFAF0]',
  },
  teal: {
    bar: 'from-[#0B5C6B] to-[#148A9E]',
    border: 'border-[#B8DFE6]',
    surface: 'bg-[#F0FAFC]',
  },
  coral: {
    bar: 'from-[#BA4B25] to-[#DF764E]',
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
      {/* Vibrant Makkah Clock Tower Sunrise Panoramic Banner */}
      <section className="relative overflow-hidden bg-[#052E32]">
        {!imgErrors.makkahSunrise && (
          <img
            src={PILGRIM_IMAGES.makkahSunrise}
            alt="Vibrant sunrise over Masjid al-Haram and the Makkah Clock Tower with glowing turquoise, coral, and saffron skies."
            referrerPolicy="no-referrer"
            onError={() => markError('makkahSunrise')}
            className="h-[280px] w-full object-cover object-center sm:h-[340px]"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#042D32]/85 via-[#074F52]/45 to-[#8A4E10]/45"
        />
        <div className="absolute inset-0 mx-auto flex max-w-[1200px] flex-col justify-end px-6 pb-8 text-white">
          <p className="text-xs font-bold tracking-wide text-[#F9DC8E]">
            Guided Umrah Tours from Dubai, Sharjah &amp; Abu Dhabi
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Every Step of Your 6-Day Pilgrimage
          </h2>
        </div>
      </section>

      {/* Colorful 6-Day / 5-Night Illustrated Itinerary (No Dates) */}
      <section
        id="itinerary"
        className="border-b border-[#DCEBE8] bg-gradient-to-b from-[#FFF9EE] via-[#FFFFFF] to-[#EDF9F6]"
      >
        <div className="mx-auto max-w-[1200px] px-6 py-14 lg:py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-[#C25A2C]">
                5 Nights / 6 Days · Complete Makkah &amp; Madinah Itinerary
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#063337] sm:text-4xl">
                Every Day Thoughtfully Planned for Your Family
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#385054] sm:text-base">
                Explore how our balanced 6-day itinerary maximizes time for prayer
                in Masjid an-Nabawi and Masjid al-Haram without rushed transfers.
              </p>
            </div>
            <button
              type="button"
              onClick={onReserveClick}
              className="cursor-pointer inline-flex items-center gap-2 self-start rounded-md bg-[#0A5C57] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#0D756F] md:self-auto whitespace-nowrap shrink-0"
            >
              <span>Request Availability</span>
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
                          <p className="font-mono text-xs font-bold text-[#F9DC8E]">
                            {item.day}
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
            {/* Stacked Colorful Family Visuals */}
            <div className="space-y-5 lg:col-span-5">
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

              <div className="overflow-hidden rounded-xl border border-white/25 bg-[#0A4A52] shadow-lg">
                {!imgErrors.familyMadinahSmiles ? (
                  <img
                    src={PILGRIM_IMAGES.familyMadinahSmiles}
                    alt="Joyful Muslim parents and children in emerald, cream, and terracotta attire walking past date palms and sunlit white marble arches in Madinah."
                    referrerPolicy="no-referrer"
                    onError={() => markError('familyMadinahSmiles')}
                    className="aspect-[4/3] w-full object-cover object-center"
                  />
                ) : null}
              </div>
            </div>

            {/* 3 Attributable Pilgrim Stories */}
            <div className="lg:col-span-7">
              <p className="text-xs font-bold text-[#F9DC8E]">
                Trusted by Families Across Dubai, Sharjah &amp; Abu Dhabi
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Heartfelt Stories from UAE Pilgrims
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
