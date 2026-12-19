import React, { useState } from 'react';
import { Building2, Check, Minus, Plus, TrainFront, UtensilsCrossed } from 'lucide-react';
import {
  PILGRIM_IMAGES,
  PackageTierId,
  RoomOccupancyId,
  UMRAH_PACKAGES,
} from '../data/umrahPackages';

interface PackagesSectionProps {
  selectedTier: PackageTierId;
  selectedOccupancy: RoomOccupancyId;
  adults: number;
  childrenWithoutBed: number;
  infants: number;
  onSelectRate: (tier: PackageTierId, occupancy: RoomOccupancyId) => void;
  onUpdateTravelers: (
    field: 'adults' | 'childrenWithoutBed' | 'infants',
    value: number
  ) => void;
  onProceedToBooking: () => void;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({
  selectedTier,
  selectedOccupancy,
  adults,
  childrenWithoutBed,
  infants,
  onSelectRate,
  onUpdateTravelers,
  onProceedToBooking,
}) => {
  const [hotelImgErrors, setHotelImgErrors] = useState<Record<string, boolean>>({});
  const activePackage = UMRAH_PACKAGES[selectedTier];
  const activeRate =
    activePackage.rates.find((r) => r.id === selectedOccupancy) ??
    activePackage.rates[0];

  const totalAed =
    adults * activeRate.priceAed +
    childrenWithoutBed * activePackage.childWithoutBedAed +
    infants * activePackage.infantAed;

  const installmentAed = Math.round(totalAed / 4);

  return (
    <section
      id="packages"
      className="border-b border-[#DCEBE8] bg-gradient-to-b from-[#FFFDF8] via-[#FAF6EC] to-[#EDF8F6]"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-14 lg:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#C25A2C]">
              05 Jan – 10 Jan 2027 · 2 Nights Madinah + 3 Nights Makkah
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#063337] sm:text-4xl">
              Compare Standard &amp; Deluxe Packages
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#3A5357]">
            Tap any room sharing option below to update your live quote and register
            at your preferred rate.
          </p>
        </div>

        {/* Two-column Package Comparison */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {(['standard', 'deluxe'] as PackageTierId[]).map((tierId) => {
            const pkg = UMRAH_PACKAGES[tierId];
            const isTierSelected = selectedTier === tierId;
            const isDeluxe = tierId === 'deluxe';
            const hotelPhoto = isDeluxe
              ? PILGRIM_IMAGES.deluxeHotel
              : PILGRIM_IMAGES.standardHotel;

            return (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between overflow-hidden rounded-xl border bg-white transition-shadow ${
                  isTierSelected
                    ? 'border-[#0A5C57] shadow-lg'
                    : 'border-[#DCE5E2] shadow-sm'
                }`}
              >
                <div>
                  {/* Package Accommodation Photography */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0A4A52]">
                    {!hotelImgErrors[pkg.id] ? (
                      <>
                        <img
                          src={hotelPhoto}
                          alt={
                            isDeluxe
                              ? 'Deluxe suite in Makkah overlooking Masjid al-Haram and the Kaaba at twilight'
                              : 'Sunlit contemporary hotel suite in Madinah overlooking Masjid an-Nabawi'
                          }
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setHotelImgErrors((prev) => ({
                              ...prev,
                              [pkg.id]: true,
                            }))
                          }
                          className="h-full w-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent px-6 py-4 sm:px-8">
                          <p className="text-xs font-semibold text-[#F9DC8E]">
                            {isDeluxe
                              ? 'Popular for Families · DoubleTree Jabal Omar & Worth Tharwat'
                              : 'Best Value · Diyar Taqwa / Al Salam & Infinity Hotel'}
                          </p>
                        </div>
                      </>
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-white">
                        <Building2 className="h-8 w-8 text-[#F9DC8E]" aria-hidden="true" />
                        <p className="mt-2 font-display text-xl font-semibold">
                          {pkg.name}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Vibrant Package Header */}
                  <div
                    className={`border-b px-6 py-5 sm:px-8 ${
                      isDeluxe
                        ? 'border-[#0E6E69] bg-gradient-to-r from-[#064A47] to-[#0D746D] text-white'
                        : 'border-[#F0D58C] bg-gradient-to-r from-[#FCEAC0] to-[#F7D78A] text-[#063337]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                        {pkg.name}
                      </h3>
                      <span
                        className={`font-mono text-sm font-bold tabular-nums whitespace-nowrap shrink-0 ${
                          isDeluxe ? 'text-[#F9DC8E]' : 'text-[#6B4A08]'
                        }`}
                      >
                        From AED {pkg.startingPriceAed.toLocaleString()}
                      </span>
                    </div>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isDeluxe ? 'text-[#DEF3F1]' : 'text-[#314A4D]'
                      }`}
                    >
                      {pkg.subtitle}
                    </p>
                  </div>

                  {/* Hotels */}
                  <div className="grid grid-cols-1 divide-y divide-[#E7EFEF] border-b border-[#E7EFEF] bg-[#FAFDFC] sm:grid-cols-2 sm:divide-y-0 sm:divide-x">
                    <div className="px-6 py-4 sm:px-8">
                      <p className="text-xs font-semibold text-[#0B6B5F]">
                        Madinah (2 Nights)
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#063337]">
                        {pkg.hotels.madinah}
                      </p>
                    </div>
                    <div className="px-6 py-4 sm:px-8">
                      <p className="text-xs font-semibold text-[#A8720C]">
                        Makkah (3 Nights)
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#063337]">
                        {pkg.hotels.makkah}
                      </p>
                    </div>
                  </div>

                  {/* Interactive Room Rates */}
                  <div className="divide-y divide-[#EDF3F2] px-6 sm:px-8">
                    {pkg.rates.map((rate) => {
                      const isRowSelected =
                        isTierSelected && selectedOccupancy === rate.id;
                      return (
                        <button
                          key={rate.id}
                          type="button"
                          onClick={() => onSelectRate(pkg.id, rate.id)}
                          aria-pressed={isRowSelected}
                          className={`group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99A1E] ${
                            isRowSelected ? 'text-[#063337]' : 'text-[#2C4548]'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`flex h-5 w-5 items-center justify-center rounded-full border transition-colors ${
                                isRowSelected
                                  ? 'border-[#0A5C57] bg-[#0A5C57] text-white'
                                  : 'border-[#B6C8C6] bg-white group-hover:border-[#0A5C57]'
                              }`}
                            >
                              {isRowSelected && (
                                <Check className="h-3 w-3" aria-hidden="true" />
                              )}
                            </span>
                            <div>
                              <span className="text-sm font-semibold">
                                {rate.label}
                              </span>
                              <span className="ml-2 text-xs text-[#546E71]">
                                · {rate.guestsPerRoom}{' '}
                                {rate.guestsPerRoom === 1 ? 'guest' : 'guests'} /
                                room
                              </span>
                            </div>
                          </div>

                          <span
                            className={`font-mono text-base font-bold tabular-nums whitespace-nowrap shrink-0 ${
                              isRowSelected ? 'text-[#0A5C57]' : 'text-[#063337]'
                            }`}
                          >
                            AED {rate.priceAed.toLocaleString()}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Child & Infant Rates */}
                  <div className="border-t border-[#E7EFEF] bg-[#FFFBF2] px-6 py-3.5 sm:px-8">
                    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-[#4C594F]">
                      <div className="flex items-center gap-2">
                        <span>Child Without Bed:</span>
                        <span className="font-mono font-bold text-[#063337] tabular-nums">
                          AED {pkg.childWithoutBedAed.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>Infant:</span>
                        <span className="font-mono font-bold text-[#063337] tabular-nums">
                          AED {pkg.infantAed.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Package Policies & Action */}
                <div className="border-t border-[#E7EFEF] px-6 py-5 sm:px-8">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#385054]">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B6B5F]">
                      <TrainFront className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Haramain Train Included</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#5D6B6D]">
                      <UtensilsCrossed className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Breakfast Not Included</span>
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (!isTierSelected) {
                        onSelectRate(pkg.id, selectedOccupancy);
                      }
                      onProceedToBooking();
                    }}
                    className={`mt-4 w-full cursor-pointer rounded-md px-5 py-3.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99A1E] whitespace-nowrap ${
                      isTierSelected
                        ? isDeluxe
                          ? 'bg-[#0A5C57] text-white hover:bg-[#0D756F]'
                          : 'bg-[#C25A2C] text-white hover:bg-[#A94A20]'
                        : 'border border-[#0A5C57] bg-white text-[#0A5C57] hover:bg-[#EDF8F6]'
                    }`}
                  >
                    {isTierSelected
                      ? `Register for ${pkg.name} (${activeRate.label})`
                      : `Choose ${pkg.name}`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Vibrant Emerald-Teal Group Cost Estimator Strip */}
        <div className="mt-10 rounded-xl bg-gradient-to-r from-[#063E42] via-[#0B5C5A] to-[#0E7266] p-6 text-white shadow-lg sm:p-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#F9DC8E]">
                Instant Family &amp; Group Calculator
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">
                {activePackage.name} · {activeRate.label}
              </h3>
              <p className="mt-1 text-sm text-[#D8EFEC]">
                {activePackage.hotels.madinah} (Madinah) ·{' '}
                {activePackage.hotels.makkah} (Makkah)
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 lg:col-span-4">
              <div>
                <span className="block text-xs font-semibold text-[#D8EFEC]">
                  Adults
                </span>
                <div className="mt-2 flex items-center justify-between rounded-md bg-white px-2 py-1 text-[#063337]">
                  <button
                    type="button"
                    aria-label="Decrease adults"
                    onClick={() =>
                      onUpdateTravelers('adults', Math.max(1, adults - 1))
                    }
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#0A5C57] hover:bg-[#EDF8F6]"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="font-mono text-sm font-bold tabular-nums">
                    {adults}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase adults"
                    onClick={() =>
                      onUpdateTravelers('adults', Math.min(20, adults + 1))
                    }
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#0A5C57] hover:bg-[#EDF8F6]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#D8EFEC] truncate">
                  Child (No Bed)
                </span>
                <div className="mt-2 flex items-center justify-between rounded-md bg-white px-2 py-1 text-[#063337]">
                  <button
                    type="button"
                    aria-label="Decrease children without bed"
                    onClick={() =>
                      onUpdateTravelers(
                        'childrenWithoutBed',
                        Math.max(0, childrenWithoutBed - 1)
                      )
                    }
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#0A5C57] hover:bg-[#EDF8F6]"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="font-mono text-sm font-bold tabular-nums">
                    {childrenWithoutBed}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase children without bed"
                    onClick={() =>
                      onUpdateTravelers(
                        'childrenWithoutBed',
                        Math.min(10, childrenWithoutBed + 1)
                      )
                    }
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#0A5C57] hover:bg-[#EDF8F6]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#D8EFEC]">
                  Infants
                </span>
                <div className="mt-2 flex items-center justify-between rounded-md bg-white px-2 py-1 text-[#063337]">
                  <button
                    type="button"
                    aria-label="Decrease infants"
                    onClick={() =>
                      onUpdateTravelers('infants', Math.max(0, infants - 1))
                    }
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#0A5C57] hover:bg-[#EDF8F6]"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span className="font-mono text-sm font-bold tabular-nums">
                    {infants}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase infants"
                    onClick={() =>
                      onUpdateTravelers('infants', Math.min(6, infants + 1))
                    }
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#0A5C57] hover:bg-[#EDF8F6]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-start justify-between gap-3 border-t border-white/20 pt-5 lg:col-span-3 lg:items-end lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
              <div className="lg:text-right">
                <p className="text-xs text-[#D8EFEC]">Estimated Total</p>
                <p className="font-mono text-2xl font-bold text-[#F9DC8E] tabular-nums">
                  AED {totalAed.toLocaleString()}
                </p>
                <p className="mt-0.5 text-xs text-white/90 tabular-nums">
                  Or 4× AED {installmentAed.toLocaleString()} via Tabby
                </p>
              </div>
              <button
                type="button"
                onClick={onProceedToBooking}
                className="cursor-pointer rounded-md bg-[#F4C553] px-5 py-2.5 text-sm font-bold text-[#052E32] transition-colors hover:bg-[#F9D678] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white whitespace-nowrap shrink-0"
              >
                Lock This Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
