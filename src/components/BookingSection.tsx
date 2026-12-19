import React, { useState } from 'react';
import { CheckCircle2, Copy, Check } from 'lucide-react';
import {
  PackageTierId,
  PaymentMethodId,
  RoomOccupancyId,
  UMRAH_PACKAGES,
} from '../data/umrahPackages';

export interface SavedInquiry {
  referenceId: string;
  fullName: string;
  phone: string;
  email: string;
  tier: PackageTierId;
  occupancy: RoomOccupancyId;
  adults: number;
  childrenWithoutBed: number;
  infants: number;
  paymentMethod: PaymentMethodId;
  totalAed: number;
  notes: string;
  submittedAt: string;
}

interface BookingSectionProps {
  selectedTier: PackageTierId;
  selectedOccupancy: RoomOccupancyId;
  adults: number;
  childrenWithoutBed: number;
  infants: number;
  paymentMethod: PaymentMethodId;
  submittedInquiry: SavedInquiry | null;
  onTierChange: (tier: PackageTierId) => void;
  onOccupancyChange: (occupancy: RoomOccupancyId) => void;
  onTravelersChange: (
    field: 'adults' | 'childrenWithoutBed' | 'infants',
    value: number
  ) => void;
  onPaymentMethodChange: (method: PaymentMethodId) => void;
  onSubmitInquiry: (data: {
    fullName: string;
    phone: string;
    email: string;
    notes: string;
  }) => void;
  onResetInquiry: () => void;
  onCopySummary: () => void;
  copied: boolean;
}

export const BookingSection: React.FC<BookingSectionProps> = ({
  selectedTier,
  selectedOccupancy,
  adults,
  childrenWithoutBed,
  infants,
  paymentMethod,
  submittedInquiry,
  onTierChange,
  onOccupancyChange,
  onTravelersChange,
  onPaymentMethodChange,
  onSubmitInquiry,
  onResetInquiry,
  onCopySummary,
  copied,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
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

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (!/^\+?[0-9]{8,15}$/.test(cleanPhone)) {
      nextErrors.phone =
        'Enter a valid UAE or international mobile number (8–15 digits).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmitInquiry({
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      notes: notes.trim(),
    });
  };

  const handleReset = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setNotes('');
    setErrors({});
    onResetInquiry();
  };

  return (
    <section
      id="reserve"
      className="bg-gradient-to-b from-white to-[#EFF9F7]"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Live Quote Summary */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#C25A2C]">
              05 Jan 2027 Departure · Complete Registration
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#063337] sm:text-4xl">
              Lock Your New Year 2027 Umrah Seats
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3A5357]">
              Complete your reservation details below. Our Dubai Umrah coordinator
              will confirm flight availability, passport submission for the Umrah
              Visa, and send your chosen payment link.
            </p>

            <div className="mt-8 rounded-xl border border-[#CBE0DC] bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold text-[#0B6B5F]">
                Selected Itinerary &amp; Fare Summary
              </p>
              <div className="mt-3 flex items-baseline justify-between gap-4 border-b border-[#E4ECEA] pb-4">
                <div>
                  <p className="font-display text-xl font-bold text-[#063337]">
                    {activePackage.name}
                  </p>
                  <p className="text-xs text-[#476064]">
                    {activeRate.label} · {activePackage.hotels.madinah} &amp;{' '}
                    {activePackage.hotels.makkah}
                  </p>
                </div>
                <span className="font-mono text-sm font-bold text-[#0B6B5F] tabular-nums whitespace-nowrap shrink-0">
                  AED {activeRate.priceAed.toLocaleString()}
                </span>
              </div>

              <dl className="mt-4 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#476064]">
                    Adults ({adults} × AED {activeRate.priceAed.toLocaleString()})
                  </dt>
                  <dd className="font-mono font-semibold text-[#063337] tabular-nums">
                    AED {(adults * activeRate.priceAed).toLocaleString()}
                  </dd>
                </div>

                {childrenWithoutBed > 0 && (
                  <div className="flex justify-between">
                    <dt className="text-[#476064]">
                      Child Without Bed ({childrenWithoutBed} × AED{' '}
                      {activePackage.childWithoutBedAed.toLocaleString()})
                    </dt>
                    <dd className="font-mono font-semibold text-[#063337] tabular-nums">
                      AED{' '}
                      {(
                        childrenWithoutBed * activePackage.childWithoutBedAed
                      ).toLocaleString()}
                    </dd>
                  </div>
                )}

                {infants > 0 && (
                  <div className="flex justify-between">
                    <dt className="text-[#476064]">
                      Infants ({infants} × AED{' '}
                      {activePackage.infantAed.toLocaleString()})
                    </dt>
                    <dd className="font-mono font-semibold text-[#063337] tabular-nums">
                      AED {(infants * activePackage.infantAed).toLocaleString()}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-5 flex items-baseline justify-between rounded-lg border border-[#F3DFAB] bg-[#FFF8E6] px-4 py-3.5">
                <div>
                  <p className="text-xs font-semibold text-[#6B4F11]">
                    Estimated Group Total
                  </p>
                  {(paymentMethod === 'tabby' || paymentMethod === 'tamara') && (
                    <p className="mt-0.5 text-xs font-medium text-[#8A6518] tabular-nums">
                      4× AED {installmentAed.toLocaleString()} via{' '}
                      {paymentMethod === 'tabby' ? 'Tabby' : 'Tamara'}
                    </p>
                  )}
                </div>
                <p className="font-mono text-2xl font-bold text-[#063337] tabular-nums">
                  AED {totalAed.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Form or Confirmation State */}
          <div className="lg:col-span-7">
            {submittedInquiry ? (
              <div className="rounded-xl border border-[#0A5C57] bg-white p-6 shadow-md sm:p-8">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#0B6B5F]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#0B6B5F]">
                      Registration Request Received
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#063337]">
                      Reference:{' '}
                      <span className="font-mono tabular-nums">
                        {submittedInquiry.referenceId}
                      </span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#385054]">
                      Thank you, {submittedInquiry.fullName}. Your New Year 2027
                      Umrah request has been saved for{' '}
                      <span className="font-semibold text-[#063337]">
                        {submittedInquiry.phone}
                      </span>
                      . Our Dubai desk will contact you with flight seat
                      allocation and your{' '}
                      {submittedInquiry.paymentMethod === 'full'
                        ? 'payment link'
                        : `${
                            submittedInquiry.paymentMethod === 'tabby'
                              ? 'Tabby'
                              : 'Tamara'
                          } installment link`}
                      .
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 border-y border-[#E4ECEA] py-5 text-sm sm:grid-cols-2">
                  <div>
                    <span className="block text-xs text-[#546E71]">Package</span>
                    <span className="font-semibold text-[#063337]">
                      {UMRAH_PACKAGES[submittedInquiry.tier].name} (
                      {
                        UMRAH_PACKAGES[submittedInquiry.tier].rates.find(
                          (r) => r.id === submittedInquiry.occupancy
                        )?.label
                      }
                      )
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#546E71]">
                      Estimated Total
                    </span>
                    <span className="font-mono font-bold text-[#0B6B5F] tabular-nums">
                      AED {submittedInquiry.totalAed.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#546E71]">
                      Travelers
                    </span>
                    <span className="text-[#063337] tabular-nums">
                      {submittedInquiry.adults} Adults ·{' '}
                      {submittedInquiry.childrenWithoutBed} Child (No Bed) ·{' '}
                      {submittedInquiry.infants} Infants
                    </span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#546E71]">Flights</span>
                    <span className="font-mono text-xs font-semibold text-[#063337] tabular-nums">
                      05 Jan SV567 · 10 Jan SV550
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={onCopySummary}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#0A5C57] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0D756F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99A1E] whitespace-nowrap"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Summary Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy Booking Summary</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="cursor-pointer rounded-md border border-[#C6DCD8] bg-white px-5 py-2.5 text-sm font-medium text-[#063337] transition-colors hover:bg-[#F2FAF8] whitespace-nowrap"
                  >
                    Modify or Start New Quote
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-[#CBE0DC] bg-white p-6 shadow-md sm:p-8"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-fullname"
                      className="block text-xs font-semibold text-[#063337]"
                    >
                      Full Name (as per Passport)
                    </label>
                    <input
                      id="booking-fullname"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Tariq Al-Mansoori"
                      className="mt-1.5 w-full rounded-md border border-[#C6D8D6] bg-white px-3.5 py-2.5 text-sm text-[#063337] placeholder:text-[#849B9E] focus:border-[#0A5C57] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs font-medium text-[#B42318]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold text-[#063337]"
                    >
                      UAE Mobile / WhatsApp
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+971 50 123 4567"
                      className="mt-1.5 w-full rounded-md border border-[#C6D8D6] bg-white px-3.5 py-2.5 text-sm text-[#063337] placeholder:text-[#849B9E] focus:border-[#0A5C57] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-[#B42318]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-semibold text-[#063337]"
                    >
                      Email Address
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="mt-1.5 w-full rounded-md border border-[#C6D8D6] bg-white px-3.5 py-2.5 text-sm text-[#063337] placeholder:text-[#849B9E] focus:border-[#0A5C57] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-[#B42318]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-tier"
                      className="block text-xs font-semibold text-[#063337]"
                    >
                      Package Tier
                    </label>
                    <select
                      id="booking-tier"
                      value={selectedTier}
                      onChange={(e) =>
                        onTierChange(e.target.value as PackageTierId)
                      }
                      className="mt-1.5 w-full rounded-md border border-[#C6D8D6] bg-white px-3.5 py-2.5 text-sm text-[#063337] focus:border-[#0A5C57] focus:outline-none"
                    >
                      <option value="standard">
                        Standard Package (From AED 3,700)
                      </option>
                      <option value="deluxe">
                        Deluxe Package (From AED 4,300)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-occupancy"
                      className="block text-xs font-semibold text-[#063337]"
                    >
                      Room Occupancy
                    </label>
                    <select
                      id="booking-occupancy"
                      value={selectedOccupancy}
                      onChange={(e) =>
                        onOccupancyChange(e.target.value as RoomOccupancyId)
                      }
                      className="mt-1.5 w-full rounded-md border border-[#C6D8D6] bg-white px-3.5 py-2.5 text-sm text-[#063337] focus:border-[#0A5C57] focus:outline-none"
                    >
                      {activePackage.rates.map((rate) => (
                        <option key={rate.id} value={rate.id}>
                          {rate.label} — AED {rate.priceAed.toLocaleString()}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2 grid grid-cols-3 gap-3">
                    <div>
                      <label
                        htmlFor="booking-adults"
                        className="block text-xs font-semibold text-[#063337]"
                      >
                        Adults
                      </label>
                      <input
                        id="booking-adults"
                        type="number"
                        min={1}
                        max={20}
                        value={adults}
                        onChange={(e) =>
                          onTravelersChange(
                            'adults',
                            Math.max(1, Math.min(20, Number(e.target.value) || 1))
                          )
                        }
                        className="mt-1.5 w-full rounded-md border border-[#C6D8D6] bg-white px-3 py-2 text-sm text-[#063337] tabular-nums focus:border-[#0A5C57] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-children"
                        className="block text-xs font-semibold text-[#063337] truncate"
                      >
                        Child (No Bed)
                      </label>
                      <input
                        id="booking-children"
                        type="number"
                        min={0}
                        max={10}
                        value={childrenWithoutBed}
                        onChange={(e) =>
                          onTravelersChange(
                            'childrenWithoutBed',
                            Math.max(0, Math.min(10, Number(e.target.value) || 0))
                          )
                        }
                        className="mt-1.5 w-full rounded-md border border-[#C6D8D6] bg-white px-3 py-2 text-sm text-[#063337] tabular-nums focus:border-[#0A5C57] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="booking-infants"
                        className="block text-xs font-semibold text-[#063337]"
                      >
                        Infants
                      </label>
                      <input
                        id="booking-infants"
                        type="number"
                        min={0}
                        max={6}
                        value={infants}
                        onChange={(e) =>
                          onTravelersChange(
                            'infants',
                            Math.max(0, Math.min(6, Number(e.target.value) || 0))
                          )
                        }
                        className="mt-1.5 w-full rounded-md border border-[#C6D8D6] bg-white px-3 py-2 text-sm text-[#063337] tabular-nums focus:border-[#0A5C57] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <span className="block text-xs font-semibold text-[#063337]">
                      Preferred Payment Method
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {(
                        [
                          { id: 'full', label: 'Full Payment' },
                          { id: 'tabby', label: 'Tabby (4×)' },
                          { id: 'tamara', label: 'Tamara (Split)' },
                        ] as { id: PaymentMethodId; label: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onPaymentMethodChange(opt.id)}
                          aria-pressed={paymentMethod === opt.id}
                          className={`cursor-pointer rounded-md border px-3.5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                            paymentMethod === opt.id
                              ? 'border-[#0A5C57] bg-[#0A5C57] text-white'
                              : 'border-[#C6D8D6] bg-white text-[#063337] hover:border-[#0A5C57]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-semibold text-[#063337]"
                    >
                      Optional Notes (family room preference, wheelchair assistance)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Any special requests for your group..."
                      className="mt-1.5 w-full rounded-md border border-[#C6D8D6] bg-white px-3.5 py-2.5 text-sm text-[#063337] placeholder:text-[#849B9E] focus:border-[#0A5C57] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs font-medium text-[#476064]">
                    No card charge now · Seat confirmation within 2 hours
                  </p>
                  <button
                    type="submit"
                    className="cursor-pointer rounded-md bg-[#C25A2C] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#A94A20] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A5C57] whitespace-nowrap shrink-0"
                  >
                    Confirm Registration Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
