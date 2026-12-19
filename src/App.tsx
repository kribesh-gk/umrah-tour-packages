/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PackagesSection } from './components/PackagesSection';
import { ItineraryAndInclusions } from './components/ItineraryAndInclusions';
import { DayByDayAndStories } from './components/DayByDayAndStories';
import { PaymentAndFaq } from './components/PaymentAndFaq';
import { BookingSection, type SavedInquiry } from './components/BookingSection';
import { Footer } from './components/Footer';
import {
  CAMPAIGN_META,
  PackageTierId,
  PaymentMethodId,
  RoomOccupancyId,
  UMRAH_PACKAGES,
} from './data/umrahPackages';

const STORAGE_KEY = 'umrah_2027_last_inquiry';

export default function App() {
  const [selectedTier, setSelectedTier] = useState<PackageTierId>('deluxe');
  const [selectedOccupancy, setSelectedOccupancy] =
    useState<RoomOccupancyId>('quad');
  const [adults, setAdults] = useState<number>(2);
  const [childrenWithoutBed, setChildrenWithoutBed] = useState<number>(0);
  const [infants, setInfants] = useState<number>(0);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('tabby');
  const [submittedInquiry, setSubmittedInquiry] = useState<SavedInquiry | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedInquiry;
        if (parsed && parsed.referenceId) {
          setSubmittedInquiry(parsed);
        }
      }
    } catch {
      // Ignore storage read issues
    }
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectRate = (
    tier: PackageTierId,
    occupancy: RoomOccupancyId
  ) => {
    setSelectedTier(tier);
    setSelectedOccupancy(occupancy);
  };

  const handleUpdateTravelers = (
    field: 'adults' | 'childrenWithoutBed' | 'infants',
    value: number
  ) => {
    if (field === 'adults') setAdults(value);
    if (field === 'childrenWithoutBed') setChildrenWithoutBed(value);
    if (field === 'infants') setInfants(value);
  };

  const handleSelectPaymentFromFaq = (method: 'tabby' | 'tamara') => {
    setPaymentMethod(method);
    scrollToSection('reserve');
  };

  const handleCreateInquiry = (data: {
    fullName: string;
    phone: string;
    email: string;
    notes?: string;
  }) => {
    const pkg = UMRAH_PACKAGES[selectedTier];
    const rate =
      pkg.rates.find((r) => r.id === selectedOccupancy) ?? pkg.rates[0];
    const totalAed =
      adults * rate.priceAed +
      childrenWithoutBed * pkg.childWithoutBedAed +
      infants * pkg.infantAed;

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const inquiry: SavedInquiry = {
      referenceId: `UMR27-${randomCode}`,
      fullName: data.fullName,
      phone: data.phone,
      email: data.email,
      tier: selectedTier,
      occupancy: selectedOccupancy,
      adults,
      childrenWithoutBed,
      infants,
      paymentMethod,
      totalAed,
      notes: data.notes ?? '',
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiry));
    } catch {
      // Ignore storage write issues
    }
    setSubmittedInquiry(inquiry);
  };

  const handleResetInquiry = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setSubmittedInquiry(null);
  };

  const handleCopySummary = async () => {
    if (!submittedInquiry) return;
    const pkg = UMRAH_PACKAGES[submittedInquiry.tier];
    const rate =
      pkg.rates.find((r) => r.id === submittedInquiry.occupancy) ?? pkg.rates[0];
    const text = [
      `Ref: ${submittedInquiry.referenceId}`,
      `Campaign: ${CAMPAIGN_META.campaignTitle} (05–10 Jan 2027)`,
      `Package: ${pkg.name} - ${rate.label}`,
      `Hotels: ${pkg.hotels.madinah} (Madinah) & ${pkg.hotels.makkah} (Makkah)`,
      `Travelers: ${submittedInquiry.adults} Adults, ${submittedInquiry.childrenWithoutBed} Child (No Bed), ${submittedInquiry.infants} Infants`,
      `Payment Preference: ${submittedInquiry.paymentMethod.toUpperCase()}`,
      `Estimated Total: AED ${submittedInquiry.totalAed.toLocaleString()}`,
      `Guest: ${submittedInquiry.fullName} (${submittedInquiry.phone})`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  const activePackage = UMRAH_PACKAGES[selectedTier];
  const activeRate =
    activePackage.rates.find((r) => r.id === selectedOccupancy) ??
    activePackage.rates[0];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#0A343B]">
      <Navbar onReserveClick={() => scrollToSection('top')} />

      <main>
        <HeroSection
          selectedTier={selectedTier}
          selectedOccupancy={selectedOccupancy}
          adults={adults}
          childrenWithoutBed={childrenWithoutBed}
          infants={infants}
          paymentMethod={paymentMethod}
          submittedInquiry={submittedInquiry}
          onTierChange={setSelectedTier}
          onAdultsChange={(val) => handleUpdateTravelers('adults', val)}
          onQuickRegister={handleCreateInquiry}
          onResetInquiry={handleResetInquiry}
          onCopySummary={handleCopySummary}
          copied={copied}
          onCompareClick={() => scrollToSection('packages')}
          onInclusionsClick={() => scrollToSection('inclusions')}
        />

        <PackagesSection
          selectedTier={selectedTier}
          selectedOccupancy={selectedOccupancy}
          adults={adults}
          childrenWithoutBed={childrenWithoutBed}
          infants={infants}
          onSelectRate={handleSelectRate}
          onUpdateTravelers={handleUpdateTravelers}
          onProceedToBooking={() => scrollToSection('reserve')}
        />

        <ItineraryAndInclusions />

        <DayByDayAndStories onReserveClick={() => scrollToSection('reserve')} />

        <PaymentAndFaq
          selectedTier={selectedTier}
          selectedOccupancy={selectedOccupancy}
          onSelectPayment={handleSelectPaymentFromFaq}
          onReserveClick={() => scrollToSection('reserve')}
        />

        <BookingSection
          selectedTier={selectedTier}
          selectedOccupancy={selectedOccupancy}
          adults={adults}
          childrenWithoutBed={childrenWithoutBed}
          infants={infants}
          paymentMethod={paymentMethod}
          submittedInquiry={submittedInquiry}
          onTierChange={setSelectedTier}
          onOccupancyChange={setSelectedOccupancy}
          onTravelersChange={handleUpdateTravelers}
          onPaymentMethodChange={setPaymentMethod}
          onSubmitInquiry={handleCreateInquiry}
          onResetInquiry={handleResetInquiry}
          onCopySummary={handleCopySummary}
          copied={copied}
        />
      </main>

      <Footer />

      {/* Compact Vibrant Mobile Bottom Sticky Bar (<= 15% viewport height) */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#0E6E69] bg-[#063337]/95 px-4 py-2.5 text-white backdrop-blur-sm md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-[11px] font-medium text-[#CFE8E5]">
              {activePackage.name} · {activeRate.label}
            </p>
            <p className="font-mono text-sm font-bold text-[#F9DC8E] tabular-nums">
              AED {activeRate.priceAed.toLocaleString()} / adult
            </p>
          </div>
          <button
            type="button"
            onClick={() => scrollToSection('reserve')}
            className="cursor-pointer rounded-md bg-[#F4C553] px-4 py-2.5 text-xs font-bold text-[#052E32] transition-colors hover:bg-[#F9D678] whitespace-nowrap shrink-0"
          >
            Register Now
          </button>
        </div>
      </div>
    </div>
  );
}
