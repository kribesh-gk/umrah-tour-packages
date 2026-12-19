import React, { useState } from 'react';
import { MapPin, Plane, TrainFront } from 'lucide-react';
import {
  FLIGHT_SCHEDULE,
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

  return (
    <>
      {/* Panoramic Madinah Sunset Visual Break + Flight & Train Schedule */}
      <section
        id="flights"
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
              Saudia Direct Flights · Haramain High-Speed Rail · 5 Nights
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Two Sacred Cities. One Joyful Journey.
            </h2>
          </div>
        </div>

        <div className="mx-auto max-w-[1200px] px-6 py-14 lg:py-20">
          {/* 3-Card Colorful Flight & Train Schedule */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Outbound Saudia */}
            <div className="rounded-xl border border-[#F0D58C] bg-gradient-to-br from-[#FFF6DC] to-white p-6 shadow-sm">
              <div className="flex items-center justify-between text-xs font-bold text-[#8A5F0E]">
                <span>{FLIGHT_SCHEDULE[0].leg}</span>
                <span className="font-mono text-[#063337] tabular-nums">
                  {FLIGHT_SCHEDULE[0].flightNumber}
                </span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <Plane className="h-5 w-5 text-[#D99A1E]" aria-hidden="true" />
                <span className="font-mono text-2xl font-bold text-[#063337] tabular-nums">
                  {FLIGHT_SCHEDULE[0].routeCode}
                </span>
              </div>
              <p className="mt-2 text-sm text-[#3F5356]">
                {FLIGHT_SCHEDULE[0].routeLabel}
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-[#F0DEC0] pt-4 text-xs">
                <span className="font-bold text-[#063337]">
                  {FLIGHT_SCHEDULE[0].date}
                </span>
                <span className="font-mono font-bold text-[#8A5F0E] tabular-nums">
                  {FLIGHT_SCHEDULE[0].time}
                </span>
              </div>
            </div>

            {/* Haramain High-Speed Train */}
            <div className="rounded-xl border border-[#0A5C57] bg-gradient-to-br from-[#064A47] via-[#0B6B5F] to-[#118376] p-6 text-white shadow-md">
              <div className="flex items-center justify-between text-xs font-bold text-[#F9DC8E]">
                <span>Inter-City Transfer</span>
                <span className="font-mono">Included</span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <TrainFront className="h-5 w-5 text-[#F9DC8E]" aria-hidden="true" />
                <span className="font-mono text-2xl font-bold tracking-tight">
                  MED – MAK
                </span>
              </div>
              <p className="mt-2 text-sm text-[#E0F3F1]">
                Haramain High-Speed Train from Madinah to Makkah after your 2-night
                stay.
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-4 text-xs font-semibold text-[#F9DC8E]">
                <span>2 Nights Madinah</span>
                <span>3 Nights Makkah</span>
              </div>
            </div>

            {/* Return Saudia */}
            <div className="rounded-xl border border-[#F0C8B8] bg-gradient-to-br from-[#FDECE5] to-white p-6 shadow-sm">
              <div className="flex items-center justify-between text-xs font-bold text-[#9E4524]">
                <span>{FLIGHT_SCHEDULE[1].leg}</span>
                <span className="font-mono text-[#063337] tabular-nums">
                  {FLIGHT_SCHEDULE[1].flightNumber}
                </span>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <Plane className="h-5 w-5 text-[#C25A2C]" aria-hidden="true" />
                <span className="font-mono text-2xl font-bold text-[#063337] tabular-nums">
                  {FLIGHT_SCHEDULE[1].routeCode}
                </span>
              </div>
              <p className="mt-2 text-sm text-[#3F5356]">
                {FLIGHT_SCHEDULE[1].routeLabel}
              </p>
              <div className="mt-6 flex items-center justify-between border-t border-[#F2D6CB] pt-4 text-xs">
                <span className="font-bold text-[#063337]">
                  {FLIGHT_SCHEDULE[1].date}
                </span>
                <span className="font-mono font-bold text-[#9E4524] tabular-nums">
                  {FLIGHT_SCHEDULE[1].time}
                </span>
              </div>
            </div>
          </div>

          {/* 2-Column Highlight Split: Madinah Umbrellas + Hospitality */}
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-[#DCE5E2] bg-white shadow-sm">
              {!imgErrors.madinahCourtyard ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A4A52]">
                  <img
                    src={PILGRIM_IMAGES.madinahCourtyard}
                    alt="Muslim families walking beneath the open shading umbrellas of Masjid an-Nabawi in Madinah."
                    referrerPolicy="no-referrer"
                    onError={() => markError('madinahCourtyard')}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5">
                    <p className="text-xs font-bold text-[#F9DC8E]">
                      05 – 07 Jan 2027 · Peaceful Morning Prayers
                    </p>
                    <p className="mt-0.5 font-display text-2xl font-bold text-white">
                      Beneath the Umbrellas of Madinah
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex aspect-[4/3] flex-col items-center justify-center bg-[#0A4A52] p-6 text-white">
                  <MapPin className="h-8 w-8 text-[#F9DC8E]" aria-hidden="true" />
                  <p className="mt-3 font-display text-2xl font-semibold">
                    2 Nights in Madinah
                  </p>
                </div>
              )}
              <div className="p-6">
                <p className="text-sm leading-relaxed text-[#385054]">
                  Spend calm mornings in the Prophet&apos;s Mosque courtyard with
                  family, assisted by our on-ground Rawdah coordination team.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#F0DEC0] bg-white shadow-sm">
              {!imgErrors.datesZamzam ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#8A5F0E]">
                  <img
                    src={PILGRIM_IMAGES.datesZamzam}
                    alt="Madinah dates in a brass bowl, Arabic coffee dallah, crystal Zamzam water carafe, and pearl prayer beads."
                    referrerPolicy="no-referrer"
                    onError={() => markError('datesZamzam')}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5">
                    <p className="text-xs font-bold text-[#F9DC8E]">
                      Warm Hospitality &amp; Return Gift
                    </p>
                    <p className="mt-0.5 font-display text-2xl font-bold text-white">
                      Zamzam Water &amp; Guided Care
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex aspect-[4/3] flex-col items-center justify-center bg-[#8A5F0E] p-6 text-white">
                  <p className="font-display text-2xl font-semibold">
                    Zamzam Water Included
                  </p>
                </div>
              )}
              <div className="p-6">
                <p className="text-sm leading-relaxed text-[#385054]">
                  From pre-departure Umrah lectures to sealed 5-liter Zamzam water
                  for your flight back to Dubai, every thoughtful detail is arranged.
                </p>
              </div>
            </div>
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
                8 Core Package Inclusions
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#3A5357]">
              From Umrah visa processing and Saudia airfare to Rawdah scheduling
              support and Zamzam water, every essential is covered.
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

          {/* 3-Step Zero-Risk Registration Process */}
          <div className="mt-14 grid grid-cols-1 gap-6 rounded-xl border border-[#DCEBE8] bg-gradient-to-r from-[#E8F9F5] via-[#FFF8E6] to-[#FDEFE9] p-6 sm:p-8 md:grid-cols-3">
            <div>
              <p className="font-mono text-xs font-bold text-[#0B6B5F]">Step 01</p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#063337]">
                Register Your Seats Online
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3A5357]">
                Share your name, WhatsApp number, and group size in 30 seconds. No
                online card payment required right now.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs font-bold text-[#A8720C]">Step 02</p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#063337]">
                Confirm Flights &amp; Visa
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3A5357]">
                Our Dubai coordinator confirms your Saudia seat allocation, hotel
                rooms, and passport details for Umrah Visa processing.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs font-bold text-[#C25A2C]">Step 03</p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#063337]">
                Pay via Tabby or Tamara
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3A5357]">
                Complete your booking in full or split easily into 4 interest-free
                monthly installments via Tabby or Tamara.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
