import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#0F5D5B] bg-[#063337] pb-20 text-[#D8ECEA] md:pb-0">
      <div className="mx-auto max-w-[1200px] px-6 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl font-bold text-[#F9DC8E]">
              Al-Manar Umrah
            </p>
            <p className="mt-1 text-xs text-[#C7E0DD]">
              New Year 2027 Umrah Air Packages · Dubai Departure (05 Jan – 10 Jan 2027)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-[#E8F4F3]">
            <a
              href="#packages"
              className="hover:text-[#F9DC8E] transition-colors whitespace-nowrap"
            >
              Packages
            </a>
            <a
              href="#itinerary"
              className="hover:text-[#F9DC8E] transition-colors whitespace-nowrap"
            >
              6-Day Plan
            </a>
            <a
              href="#inclusions"
              className="hover:text-[#F9DC8E] transition-colors whitespace-nowrap"
            >
              Inclusions
            </a>
            <a
              href="#stories"
              className="hover:text-[#F9DC8E] transition-colors whitespace-nowrap"
            >
              Stories
            </a>
            <a
              href="#faq"
              className="hover:text-[#F9DC8E] transition-colors whitespace-nowrap"
            >
              FAQ
            </a>
            <a
              href="#reserve"
              className="text-[#F9DC8E] hover:underline underline-offset-4 whitespace-nowrap"
            >
              Register Now
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-[#B6D3D0] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Saudia SV567 (DXB–MED) &amp; SV550 (JED–DXB) · Haramain Train Included ·
            Breakfast Not Included
          </p>
          <p>Tabby &amp; Tamara Accepted · Terms &amp; Visa Conditions Apply</p>
        </div>
      </div>
    </footer>
  );
};
