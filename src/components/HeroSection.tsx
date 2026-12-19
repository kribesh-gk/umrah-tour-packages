import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Minus,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import {
  PackageTierId,
  PaymentMethodId,
  PILGRIM_IMAGES,
  RoomOccupancyId,
  UMRAH_PACKAGES,
} from '../data/umrahPackages';
import type { SavedInquiry } from './BookingSection';

interface HeroSectionProps {
  selectedTier: PackageTierId;
  selectedOccupancy: RoomOccupancyId;
  adults: number;
  childrenWithoutBed: number;
  infants: number;
  paymentMethod: PaymentMethodId;
  submittedInquiry: SavedInquiry | null;
  onTierChange: (tier: PackageTierId) => void;
  onAdultsChange: (value: number) => void;
  onQuickRegister: (data: {
    fullName: string;
    phone: string;
    email: string;
  }) => void;
  onResetInquiry: () => void;
  onCopySummary: () => void;
  copied: boolean;
  onCompareClick: () => void;
  onInclusionsClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  selectedTier,
  selectedOccupancy,
  adults,
  childrenWithoutBed,
  infants,
  paymentMethod,
  submittedInquiry,
  onTierChange,
  onAdultsChange,
  onQuickRegister,
  onResetInquiry,
  onCopySummary,
  copied,
  onCompareClick,
  onInclusionsClick,
}) => {
  const [imageError, setImageError] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const activePackage = UMRAH_PACKAGES[selectedTier];
  const activeRate =
    activePackage.rates.find((r) => r.id === selectedOccupancy) ??
    activePackage.rates[0];

  const totalAed =
    adults * activeRate.priceAed +
    childrenWithoutBed * activePackage.childWithoutBedAed +
    infants * activePackage.infantAed;

  const installmentAed = Math.round(totalAed / 4);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (!/^\+?[0-9]{8,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Enter a valid mobile / WhatsApp number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onQuickRegister({
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || 'pending@umrah2027.ae',
    });
  };

  return (
    <section id="top" className="relative overflow-hidden border-b border-[#DCEBE8]">
      {/* Vibrant Full-Bleed Pilgrim Photography Backdrop */}
      <div className="relative">
        {!imageError ? (
          <img
            src={PILGRIM_IMAGES.heroMakkah}
            alt="Smiling multi-generational Muslim family walking across the sunlit marble courtyard of Masjid al-Haram in Makkah with the Kaaba behind them at golden hour."
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        ) : null}

        {/* Rich Emerald-Teal, Turquoise & Warm Sunset Gold Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#042E33]/88 via-[#07585A]/76 to-[#9C6514]/52"
        />

        <div className="relative mx-auto max-w-[1200px] px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Column: High-Impact Ad Headline & Value Proposition */}
            <div className="lg:col-span-7 text-white">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-[#F9DC8E]">
                <span>New Year 2027</span>
                <span aria-hidden="true">·</span>
                <span>Dubai Departure (05 – 10 Jan 2027)</span>
                <span aria-hidden="true">·</span>
                <span>Saudia Direct Flights</span>
              </div>

              <h1 className="mt-4 font-display text-[clamp(2.5rem,4.6vw,4.15rem)] font-bold leading-[1.05] tracking-tight text-white">
                Begin 2027 Together in Madinah &amp; Makkah
              </h1>

              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#E7F6F4] sm:text-lg">
                5-night guided Umrah air package from Dubai on Saudia Airlines with
                the <strong className="font-semibold text-white">Haramain High-Speed Train</strong>,{' '}
                Umrah Visa, Rawdah assistance, and flexible{' '}
                <strong className="font-semibold text-[#F9DC8E]">Tabby &amp; Tamara</strong>{' '}
                installments — from{' '}
                <strong className="font-mono font-semibold text-[#F9DC8E] tabular-nums">
                  AED 3,700
                </strong>{' '}
                per adult.
              </p>

              <ul className="mt-6 grid max-w-xl grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-[#EAF7F5] sm:grid-cols-2">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#F4C553]" aria-hidden="true" />
                  <span>Direct Saudia SV567 &amp; SV550</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#F4C553]" aria-hidden="true" />
                  <span>2 Nights Madinah + 3 Nights Makkah</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#F4C553]" aria-hidden="true" />
                  <span>Haramain High-Speed Train Included</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 shrink-0 text-[#F4C553]" aria-hidden="true" />
                  <span>Umrah Visa, Rawdah &amp; Zamzam</span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onCompareClick}
                  className="cursor-pointer inline-flex items-center gap-2 rounded-md bg-[#F4C553] px-5 py-3 text-sm font-bold text-[#052E32] shadow-sm transition-colors hover:bg-[#F9D678] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
                >
                  <span>Compare Packages &amp; Rates</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={onInclusionsClick}
                  className="cursor-pointer text-sm font-semibold text-white underline decoration-[#F4C553] decoration-2 underline-offset-4 transition-colors hover:text-[#F9DC8E] whitespace-nowrap shrink-0"
                >
                  View all 8 inclusions
                </button>
              </div>
            </div>

            {/* Right Column: High-Converting Quick Registration Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl bg-white p-6 shadow-xl sm:p-7">
                {submittedInquiry ? (
                  <div className="text-[#0A343B]">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 h-6 w-6 shrink-0 text-[#0B6B5F]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-xs font-semibold text-[#0B6B5F]">
                          Seat Request Saved
                        </p>
                        <h2 className="mt-1 font-display text-2xl font-bold text-[#063337]">
                          Ref:{' '}
                          <span className="font-mono tabular-nums">
                            {submittedInquiry.referenceId}
                          </span>
                        </h2>
                        <p className="mt-2 text-sm leading-relaxed text-[#385054]">
                          JazakAllah Khair, {submittedInquiry.fullName}. Our Dubai desk
                          will message{' '}
                          <strong className="font-semibold text-[#063337]">
                            {submittedInquiry.phone}
                          </strong>{' '}
                          shortly with your confirmed seats and payment link.
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 rounded-lg bg-[#EDF8F6] p-4 text-sm">
                      <div className="flex justify-between">
                        <span className="text-[#385054]">Package</span>
                        <span className="font-semibold text-[#063337]">
                          {UMRAH_PACKAGES[submittedInquiry.tier].name}
                        </span>
                      </div>
                      <div className="mt-1.5 flex justify-between">
                        <span className="text-[#385054]">Estimated Total</span>
                        <span className="font-mono font-bold text-[#0B6B5F] tabular-nums">
                          AED {submittedInquiry.totalAed.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={onCopySummary}
                        className="flex-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-[#0A5C57] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D756F] whitespace-nowrap"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            <span>Copy Ref</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={onResetInquiry}
                        className="cursor-pointer rounded-md border border-[#C6DCD8] px-4 py-2.5 text-sm font-medium text-[#063337] hover:bg-[#F3FAF8] whitespace-nowrap"
                      >
                        New Request
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleQuickSubmit} noValidate>
                    <p className="text-xs font-semibold text-[#C25A2C]">
                      05 Jan 2027 Group · Limited Seats Available
                    </p>
                    <h2 className="mt-1 font-display text-2xl font-bold text-[#063337]">
                      Register &amp; Lock Your Rate
                    </h2>
                    <p className="mt-1 text-xs text-[#476064]">
                      Takes 30 seconds. No card charge today.
                    </p>

                    {/* Tier Segmented Toggle */}
                    <div
                      role="group"
                      aria-label="Choose package tier"
                      className="mt-4 grid grid-cols-2 gap-1.5 rounded-lg bg-[#EDF6F5] p-1"
                    >
                      <button
                        type="button"
                        onClick={() => onTierChange('standard')}
                        aria-pressed={selectedTier === 'standard'}
                        className={`cursor-pointer rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                          selectedTier === 'standard'
                            ? 'bg-white text-[#063337] shadow-sm'
                            : 'text-[#3A5A5E] hover:text-[#063337]'
                        }`}
                      >
                        Standard · AED 3,700
                      </button>
                      <button
                        type="button"
                        onClick={() => onTierChange('deluxe')}
                        aria-pressed={selectedTier === 'deluxe'}
                        className={`cursor-pointer rounded-md px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                          selectedTier === 'deluxe'
                            ? 'bg-[#0A5C57] text-white shadow-sm'
                            : 'text-[#3A5A5E] hover:text-[#063337]'
                        }`}
                      >
                        Deluxe · AED 4,300
                      </button>
                    </div>

                    <div className="mt-4 space-y-3">
                      <div>
                        <label
                          htmlFor="quick-name"
                          className="block text-xs font-semibold text-[#0A343B]"
                        >
                          Full Name
                        </label>
                        <input
                          id="quick-name"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="e.g. Tariq Al-Mansoori"
                          className="mt-1 w-full rounded-md border border-[#C6D8D6] bg-white px-3.5 py-2.5 text-sm text-[#063337] placeholder:text-[#849B9E] focus:border-[#0A5C57] focus:outline-none"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs font-medium text-[#B42318]">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="quick-phone"
                          className="block text-xs font-semibold text-[#0A343B]"
                        >
                          WhatsApp / UAE Mobile Number
                        </label>
                        <input
                          id="quick-phone"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+971 50 123 4567"
                          className="mt-1 w-full rounded-md border border-[#C6D8D6] bg-white px-3.5 py-2.5 text-sm text-[#063337] placeholder:text-[#849B9E] focus:border-[#0A5C57] focus:outline-none"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs font-medium text-[#B42318]">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end">
                        <div className="sm:col-span-7">
                          <label
                            htmlFor="quick-email"
                            className="block text-xs font-semibold text-[#0A343B]"
                          >
                            Email (optional)
                          </label>
                          <input
                            id="quick-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@example.com"
                            className="mt-1 w-full rounded-md border border-[#C6D8D6] bg-white px-3.5 py-2.5 text-sm text-[#063337] placeholder:text-[#849B9E] focus:border-[#0A5C57] focus:outline-none"
                          />
                          {errors.email && (
                            <p className="mt-1 text-xs font-medium text-[#B42318]">
                              {errors.email}
                            </p>
                          )}
                        </div>

                        <div className="sm:col-span-5">
                          <span className="block text-xs font-semibold text-[#0A343B]">
                            Adults
                          </span>
                          <div className="mt-1 flex items-center justify-between rounded-md border border-[#C6D8D6] bg-white px-1.5 py-1">
                            <button
                              type="button"
                              aria-label="Decrease adults"
                              onClick={() => onAdultsChange(Math.max(1, adults - 1))}
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#0A5C57] hover:bg-[#EDF6F5]"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="font-mono text-sm font-bold text-[#063337] tabular-nums">
                              {adults}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase adults"
                              onClick={() => onAdultsChange(Math.min(20, adults + 1))}
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#0A5C57] hover:bg-[#EDF6F5]"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Instant Price Preview */}
                    <div className="mt-4 flex items-baseline justify-between rounded-lg border border-[#F3DFAB] bg-[#FFF8E6] px-4 py-3">
                      <div>
                        <p className="text-xs font-medium text-[#6B4F11]">
                          Est. Total ({activeRate.label})
                        </p>
                        <p className="text-xs text-[#8A6518] tabular-nums">
                          4× AED {installmentAed.toLocaleString()} via{' '}
                          {paymentMethod === 'tamara' ? 'Tamara' : 'Tabby'}
                        </p>
                      </div>
                      <p className="font-mono text-lg font-bold text-[#063337] tabular-nums">
                        AED {totalAed.toLocaleString()}
                      </p>
                    </div>

                    <button
                      type="submit"
                      className="mt-4 w-full cursor-pointer rounded-md bg-[#C25A2C] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#A94A20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5C57] whitespace-nowrap"
                    >
                      Register My Umrah Seats
                    </button>

                    <div className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#476064]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#0B6B5F]" aria-hidden="true" />
                      <span>Instant reference · Coordinator replies in 2 hours</span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-Column Vibrant Key Facts Strip Below Hero Split */}
      <div className="bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-[#D4E8E5] border-t-4 border-t-[#0B6B5F] bg-[#F4FBF9] p-4">
              <p className="text-xs font-bold text-[#0B6B5F]">Outbound Flight</p>
              <p className="mt-1 font-mono text-base font-bold text-[#063337] tabular-nums">
                05 Jan 2027 · SV567
              </p>
              <p className="mt-0.5 text-xs text-[#476064] tabular-nums">
                DXB – MED · 11:10 – 13:20
              </p>
            </div>

            <div className="rounded-lg border border-[#D0E5E8] border-t-4 border-t-[#0E7F91] bg-[#F2FAFC] p-4">
              <p className="text-xs font-bold text-[#0B6474]">Return Flight</p>
              <p className="mt-1 font-mono text-base font-bold text-[#063337] tabular-nums">
                10 Jan 2027 · SV550
              </p>
              <p className="mt-0.5 text-xs text-[#476064] tabular-nums">
                JED – DXB · 15:45 – 19:30
              </p>
            </div>

            <div className="rounded-lg border border-[#F2DDA2] border-t-4 border-t-[#D99A1E] bg-[#FFF9EB] p-4">
              <p className="text-xs font-bold text-[#8E5F09]">Hotel Split</p>
              <p className="mt-1 font-display text-xl font-bold text-[#063337]">
                5 Nights Total Stay
              </p>
              <p className="mt-0.5 text-xs text-[#476064]">
                2 Nights Madinah + 3 Nights Makkah
              </p>
            </div>

            <div className="rounded-lg border border-[#F1CBBE] border-t-4 border-t-[#C25A2C] bg-[#FDF3EE] p-4">
              <p className="text-xs font-bold text-[#A03F1E]">Easy Installments</p>
              <p className="mt-1 font-display text-xl font-bold text-[#063337]">
                Tabby &amp; Tamara
              </p>
              <p className="mt-0.5 text-xs text-[#476064]">
                4 interest-free monthly payments
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
