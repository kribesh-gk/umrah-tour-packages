import React, { useState } from 'react';
import { ArrowRight, ChevronDown, CreditCard } from 'lucide-react';
import {
  FAQ_ITEMS,
  PILGRIM_IMAGES,
  PackageTierId,
  RoomOccupancyId,
  UMRAH_PACKAGES,
} from '../data/umrahPackages';

interface PaymentAndFaqProps {
  selectedTier: PackageTierId;
  selectedOccupancy: RoomOccupancyId;
  onSelectPayment: (method: 'tabby' | 'tamara') => void;
  onReserveClick: () => void;
}

export const PaymentAndFaq: React.FC<PaymentAndFaqProps> = ({
  selectedTier,
  selectedOccupancy,
  onSelectPayment,
  onReserveClick,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [bannerImgError, setBannerImgError] = useState(false);

  const pkg = UMRAH_PACKAGES[selectedTier];
  const rate =
    pkg.rates.find((r) => r.id === selectedOccupancy) ?? pkg.rates[0];
  const perInstallment = Math.round(rate.priceAed / 4);

  return (
    <>
      <section
        id="faq"
        className="border-b border-[#DCEBE8] bg-gradient-to-b from-[#EDF8F6] to-[#FFFBF2]"
      >
        <div className="mx-auto max-w-[1200px] px-6 py-14 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Tabby & Tamara Flexible Payment Block */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#DCE5E2] bg-white p-6 shadow-sm sm:p-8">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0B6B5F]">
                  <CreditCard className="h-4 w-4" aria-hidden="true" />
                  <span>Flexible Installment Plans</span>
                </div>

                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#063337]">
                  We Are Now Accepting Tabby &amp; Tamara
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#385054]">
                  Book your New Year 2027 seats today without paying the full lump
                  sum upfront. Split your {pkg.name} ({rate.label}) fare of{' '}
                  <strong className="font-semibold text-[#063337] tabular-nums">
                    AED {rate.priceAed.toLocaleString()}
                  </strong>{' '}
                  into 4 interest-free monthly payments of{' '}
                  <strong className="font-semibold text-[#0B6B5F] tabular-nums">
                    AED {perInstallment.toLocaleString()}
                  </strong>{' '}
                  per adult.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#E4ECEA] pt-6">
                  <button
                    type="button"
                    onClick={() => onSelectPayment('tabby')}
                    className="cursor-pointer rounded-lg border border-[#72D4C6] bg-[#E8FAF7] px-4 py-3.5 text-left transition-colors hover:border-[#0A5C57] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5C57]"
                  >
                    <span className="block font-sans text-lg font-extrabold tracking-tight text-[#084D45]">
                      tabby
                    </span>
                    <span className="mt-0.5 block text-xs font-medium text-[#215B54]">
                      4 interest-free payments
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectPayment('tamara')}
                    className="cursor-pointer rounded-lg border border-[#F0B8A4] bg-[#FEF0EB] px-4 py-3.5 text-left transition-colors hover:border-[#C25A2C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C25A2C]"
                  >
                    <span className="block font-sans text-lg font-extrabold tracking-tight text-[#9E3F1C]">
                      tamara
                    </span>
                    <span className="mt-0.5 block text-xs font-medium text-[#703C2A]">
                      Split monthly with ease
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold text-[#C25A2C]">
                Frequently Asked Questions
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#063337]">
                Important Trip Details Before You Book
              </h2>

              <div className="mt-6 divide-y divide-[#DCE5E2] border-y border-[#DCE5E2]">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  return (
                    <div key={item.question} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 py-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99A1E]"
                      >
                        <span className="text-base font-semibold text-[#063337]">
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
            <p className="text-xs font-semibold text-[#F9DC8E]">
              05 Jan – 10 Jan 2027 · Saudia Group Allocation
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Reserve Your Family&apos;s New Year 2027 Umrah Today
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#E4F5F3]">
              Lock your rate starting at AED 3,700 per adult with zero upfront card
              charge. Confirm seats and choose Tabby or Tamara once our coordinator
              reaches out.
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
