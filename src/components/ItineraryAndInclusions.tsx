import React, { useState } from 'react';
import { BookOpen, Flame, MapPin, Plane, TrainFront } from 'lucide-react';
import {
  JOURNEY_PILLARS,
  PACKAGE_INCLUSIONS,
  PILGRIM_IMAGES,
} from '../data/umrahPackages';

export const ItineraryAndInclusions: React.FC = () => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  const markError = (key: string) => {
    setImgErrors((prev) => ({ ...prev, [key]: true }));
  };

  const numberColors = [
    'text-[#0B6B5F]',
    'text-[#C28412]',
    'text-[#0B6474]',
    'text-[#C25A2C]',
  ];

  const accentBorder = [
    'border-t-[#0B6B5F]',
    'border-t-[#D99A1E]',
    'border-t-[#0E7F91]',
    'border-t-[#C25A2C]',
  ];

  const galleryHighlights = [
    {
      key: 'madinahCourtyard',
      image: PILGRIM_IMAGES.madinahCourtyard,
      alt: 'Muslim families walking beneath the iconic open shading umbrellas of Masjid an-Nabawi in Madinah.',
      kicker: 'Madinah Stay · 2 Nights',
      title: 'Beneath the Umbrellas of Madinah',
      description:
        'Spend peaceful mornings near Masjid an-Nabawi with family, supported by our Rawdah scheduling team.',
      Icon: MapPin,
    },
    {
      key: 'madinahLanterns',
      image: PILGRIM_IMAGES.madinahLanterns,
      alt: 'Glowing golden brass Islamic lanterns beneath arched marble colonnades overlooking a serene mosque courtyard in Madinah.',
      kicker: 'Evening Tranquility',
      title: 'Lantern-Lit Colonnades of Peace',
      description:
        'Unwind after evening prayers across serene courtyards bathed in golden light and cool desert air.',
      Icon: Flame,
    },
    {
      key: 'guidanceLecture',
      image: PILGRIM_IMAGES.guidanceLecture,
      alt: 'Friendly Muslim Umrah guide sharing an Umrah preparation guidebook with smiling diverse pilgrims in a sunlit Dubai lounge.',
      kicker: 'Pre-Departure Preparation',
      title: 'Guided Umrah Lecture & Care',
      description:
        'Learn every step of Ihram, Tawaf, and Sa’i from warm, approachable scholars before you depart Dubai.',
      Icon: BookOpen,
    },
    {
      key: 'datesZamzam',
      image: PILGRIM_IMAGES.datesZamzam,
      alt: 'Glossy Madinah dates in a brass bowl beside a crystal Zamzam water carafe, Arabic coffee dallah, and pearl prayer beads.',
      kicker: 'Hospitality & Return Gift',
      title: 'Zamzam Water & Heritage Warmth',
      description:
        'Return home to Dubai with sealed 5-liter Zamzam water arranged seamlessly for your journey.',
      Icon: Plane,
    },
  ];

  return (
    <>
      {/* Panoramic Madinah Green Dome Sunset Banner + Undated Travel Pillars */}
      <section
        id="journey"
        className="border-b border-[#DCEBE8] bg-gradient-to-b from-[#E7F6F4] via-[#F2FAF8] to-[#FFF9EE]"
      >
        {/* Full-Width Vibrant Madinah Green Dome Sunset Banner */}
        <div className="relative h-[300px] w-full overflow-hidden bg-[#063E42] sm:h-[360px]">
          {!imgErrors.madinahSunset ? (
            <img
              src={PILGRIM_IMAGES.madinahSunset}
              alt="Panoramic sunset view of Masjid an-Nabawi's Green Dome and minarets under a glowing turquoise, saffron, and coral sky."
              referrerPolicy="no-referrer"
              onError={() => markError('madinahSunset')}
              className="h-full w-full object-cover object-center"
            />
          ) : null}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#052D32]/90 via-[#074449]/40 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 mx-auto max-w-[1200px] px-6 pb-8">
            <p className="text-xs font-bold tracking-wide text-[#F9DC8E]">
              Round-Trip Airfare · Haramain High-Speed Rail · 5 Nights
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Two Sacred Cities. One Seamless Journey.
            </h2>
          </div>
        </div>

        <div className="mx-auto max-w-[1200px] px-6 py-14 lg:py-20">
          {/* 3-Card Colorful Travel Pillars (No Flight Dates or Numbers) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Airfare Pillar */}
            <div className="rounded-xl border border-[#F0D58C] bg-gradient-to-br from-[#FFF6DC] to-white p-6 shadow-sm">
              <div className="flex items-center justify-between text-xs font-bold text-[#8A5F0E]">
                <span>{JOURNEY_PILLARS[0].label}</span>
                <span className="font-mono text-[#063337]">Included</span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <Plane className="h-5 w-5 text-[#D99A1E]" aria-hidden="true" />
                <span className="font-mono text-2xl font-bold text-[#063337]">
                  {JOURNEY_PILLARS[0].routeCode}
                </span>
              </div>
              <h3 className="mt-2 text-base font-bold text-[#063337]">
                {JOURNEY_PILLARS[0].title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3F5356]">
                {JOURNEY_PILLARS[0].description}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-[#F0DEC0] pt-4 text-xs font-semibold">
                <span className="text-[#063337]">{JOURNEY_PILLARS[0].footerLeft}</span>
                <span className="text-[#8A5F0E]">{JOURNEY_PILLARS[0].footerRight}</span>
              </div>
            </div>

            {/* Haramain High-Speed Train Pillar */}
            <div className="rounded-xl border border-[#0A5C57] bg-gradient-to-br from-[#064A47] via-[#0B6B5F] to-[#118376] p-6 text-white shadow-md">
              <div className="flex items-center justify-between text-xs font-bold text-[#F9DC8E]">
                <span>{JOURNEY_PILLARS[1].label}</span>
                <span className="font-mono">Included</span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <TrainFront className="h-5 w-5 text-[#F9DC8E]" aria-hidden="true" />
                <span className="font-mono text-2xl font-bold tracking-tight">
                  {JOURNEY_PILLARS[1].routeCode}
                </span>
              </div>
              <h3 className="mt-2 text-base font-bold text-white">
                {JOURNEY_PILLARS[1].title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#E0F3F1]">
                {JOURNEY_PILLARS[1].description}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-4 text-xs font-semibold text-[#F9DC8E]">
                <span>{JOURNEY_PILLARS[1].footerLeft}</span>
                <span>{JOURNEY_PILLARS[1].footerRight}</span>
              </div>
            </div>

            {/* Return Pillar */}
            <div className="rounded-xl border border-[#F0C8B8] bg-gradient-to-br from-[#FDECE5] to-white p-6 shadow-sm">
              <div className="flex items-center justify-between text-xs font-bold text-[#9E4524]">
                <span>{JOURNEY_PILLARS[2].label}</span>
                <span className="font-mono text-[#063337]">Included</span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <Plane className="h-5 w-5 text-[#C25A2C]" aria-hidden="true" />
                <span className="font-mono text-2xl font-bold text-[#063337]">
                  {JOURNEY_PILLARS[2].routeCode}
                </span>
              </div>
              <h3 className="mt-2 text-base font-bold text-[#063337]">
                {JOURNEY_PILLARS[2].title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3F5356]">
                {JOURNEY_PILLARS[2].description}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-[#F2D6CB] pt-4 text-xs font-semibold">
                <span className="text-[#063337]">{JOURNEY_PILLARS[2].footerLeft}</span>
                <span className="text-[#9E4524]">{JOURNEY_PILLARS[2].footerRight}</span>
              </div>
            </div>
          </div>

          {/* 4-Card Vibrant Experience Photo Gallery */}
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {galleryHighlights.map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.key}
                  className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE5E2] bg-white shadow-sm transition-shadow hover:shadow-md"
                >
                  {!imgErrors[item.key] ? (
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A4A52]">
                      <img
                        src={item.image}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        onError={() => markError(item.key)}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/82 via-black/32 to-transparent p-4">
                        <p className="text-[11px] font-bold text-[#F9DC8E]">
                          {item.kicker}
                        </p>
                        <p className="mt-0.5 font-display text-xl font-bold text-white">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] flex-col items-center justify-center bg-[#0A4A52] p-6 text-center text-white">
                      <Icon className="h-8 w-8 text-[#F9DC8E]" aria-hidden="true" />
                      <p className="mt-3 font-display text-xl font-semibold">
                        {item.title}
                      </p>
                    </div>
                  )}
                  <div className="flex-1 p-5">
                    <p className="text-sm leading-relaxed text-[#385054]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Complete 8-Point Colorful Inclusions + 3-Step Registration Flow */}
      <section id="inclusions" className="border-b border-[#DCEBE8] bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-14 lg:py-20">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold text-[#C25A2C]">
                Everything Included in Both Tiers
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#063337] sm:text-4xl">
                8 Core Umrah Package Inclusions
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#3A5357]">
              From Umrah visa processing and return airfare to Rawdah scheduling
              support and Zamzam water, every essential is arranged for you.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PACKAGE_INCLUSIONS.map((item, idx) => (
              <div
                key={item.number}
                className={`flex flex-col rounded-xl border border-[#E4ECEA] border-t-4 ${
                  accentBorder[idx % accentBorder.length]
                } bg-[#FAFDFC] p-5 transition-shadow hover:shadow-md`}
              >
                <span
                  className={`font-mono text-sm font-bold tabular-nums ${
                    numberColors[idx % numberColors.length]
                  }`}
                >
                  {item.number}.
                </span>
                <h3 className="mt-2 text-base font-bold leading-snug text-[#063337]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#476064]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* 3-Step Simple Registration Process */}
          <div className="mt-14 grid grid-cols-1 gap-6 rounded-xl border border-[#DCEBE8] bg-gradient-to-r from-[#E8F9F5] via-[#FFF8E6] to-[#FDEFE9] p-6 sm:p-8 md:grid-cols-3">
            <div>
              <p className="font-mono text-xs font-bold text-[#0B6B5F]">Step 01</p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#063337]">
                Register Your Interest Online
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3A5357]">
                Share your name, WhatsApp number, and group size in 30 seconds. No
                online card payment required today.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs font-bold text-[#A8720C]">Step 02</p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#063337]">
                Receive Travel &amp; Visa Guidance
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3A5357]">
                Our Dubai coordinator confirms hotel rooms, preferred travel window,
                and your Umrah visa document checklist.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs font-bold text-[#C25A2C]">Step 03</p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#063337]">
                Confirm &amp; Prepare for Umrah
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3A5357]">
                Finalize your reservation directly with our UAE desk and attend your
                guided pre-departure Umrah lecture.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
