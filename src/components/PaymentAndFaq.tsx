import React, { useState } from 'react';
import { ArrowRight, BookOpen, ChevronDown } from 'lucide-react';
import {
  FAQ_ITEMS,
  PILGRIM_IMAGES,
  SEO_GUIDE_TOPICS,
} from '../data/umrahPackages';

interface PaymentAndFaqProps {
  onReserveClick: () => void;
}

export const PaymentAndFaq: React.FC<PaymentAndFaqProps> = ({
  onReserveClick,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [bannerImgError, setBannerImgError] = useState(false);

  const topicTopAccents = [
    'border-t-4 border-t-[#0B6B5F] bg-[#F2FBF9]',
    'border-t-4 border-t-[#D99A1E] bg-[#FFFAF0]',
    'border-t-4 border-t-[#0E7F91] bg-[#F0FAFC]',
    'border-t-4 border-t-[#C25A2C] bg-[#FDF4F0]',
  ];

  return (
    <>
      {/* SEO Keyword-Oriented Complete Umrah Guide for UAE Pilgrims */}
      <section
        id="guide"
        className="border-b border-[#DCEBE8] bg-white"
      >
        <div className="mx-auto max-w-[1200px] px-6 py-14 lg:py-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0B6B5F]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Complete UAE Pilgrim Guide</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#063337] sm:text-4xl">
              Planning Your Umrah Package from Dubai &amp; the UAE
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3A5357] sm:text-base">
              Everything families, seniors, and first-time pilgrims need to know
              about booking an all-inclusive Makkah and Madinah Umrah package with
              return airfare, Haramain High-Speed Train, Umrah visa, and guided
              Ziyarat tours.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {SEO_GUIDE_TOPICS.map((topic, idx) => (
              <article
                key={topic.number}
                className={`rounded-xl border border-[#E2ECE9] p-6 shadow-sm ${
                  topicTopAccents[idx % topicTopAccents.length]
                }`}
              >
                <p className="text-xs font-semibold text-[#546E71]">
                  {topic.number}. · {topic.keywords}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-[#063337]">
                  {topic.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#385054]">
                  {topic.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Expanded SEO FAQ Section */}
      <section
        id="faq"
        className="border-b border-[#DCEBE8] bg-gradient-to-b from-[#EDF8F6] to-[#FFFBF2]"
      >
        <div className="mx-auto max-w-[1200px] px-6 py-14 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold text-[#C25A2C]">
                Frequently Asked Questions
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#063337] sm:text-4xl">
                Umrah Packages, Visa &amp; Hotel Details
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#3A5357]">
                Clear answers about our Standard and Deluxe Umrah packages from
                Dubai, room sharing rates for adults and children, Umrah visa
                assistance, Rawdah scheduling, and Haramain High-Speed Train travel.
              </p>

              <div className="mt-6 overflow-hidden rounded-xl border border-[#CBE0DC] bg-white shadow-sm">
                <img
                  src={PILGRIM_IMAGES.rawdahArches}
                  alt="Ornate sunlit emerald and gold archways inside a peaceful mosque courtyard in Madinah."
                  referrerPolicy="no-referrer"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#DCE5E2] rounded-xl border border-[#DCE5E2] bg-white px-6 shadow-sm sm:px-8">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  return (
                    <div key={item.question} className="py-5">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99A1E]"
                      >
                        <span className="text-base font-bold text-[#063337]">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#0B6B5F] transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-3 max-w-[65ch] text-sm leading-relaxed text-[#3A5357]">
                          {item.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vibrant Full-Width Conversion Banner */}
      <section className="relative overflow-hidden bg-[#063E42]">
        {!bannerImgError && (
          <img
            src={PILGRIM_IMAGES.makkahTwilight}
            alt="Pilgrims in reflection overlooking the illuminated Kaaba at twilight."
            referrerPolicy="no-referrer"
            onError={() => setBannerImgError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#042D32]/92 via-[#074F52]/82 to-[#8C5B10]/65"
        />
        <div className="relative mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center">
          <div className="max-w-xl text-white">
            <p className="text-xs font-bold text-[#F9DC8E]">
              All-Inclusive 5-Night Umrah Packages from Dubai &amp; UAE
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Begin Your Family&apos;s Sacred Umrah Journey
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#E4F5F3]">
              Register your interest today with rates starting from AED 3,700 per
              adult — including return airfare, Madinah &amp; Makkah hotels, Haramain
              High-Speed Train, Umrah visa, and guided Ziyarat.
            </p>
          </div>
          <button
            type="button"
            onClick={onReserveClick}
            className="cursor-pointer inline-flex items-center gap-2 rounded-md bg-[#F4C553] px-7 py-4 text-sm font-bold text-[#052E32] shadow-lg transition-colors hover:bg-[#F9D678] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
          >
            <span>Register Now</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </>
  );
};
