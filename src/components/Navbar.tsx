import React from 'react';

interface NavbarProps {
  onReserveClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onReserveClick }) => {
  return (
    <header className="md:sticky md:top-0 z-40 border-b border-[#DCEBE8] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-tight text-[#074A46] whitespace-nowrap shrink-0"
        >
          Al-Manar Umrah
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#2E4D50]"
        >
          <a
            href="#packages"
            className="hover:text-[#0B6B5F] hover:underline decoration-[#D99A1E] decoration-2 underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Packages
          </a>
          <a
            href="#itinerary"
            className="hover:text-[#0B6B5F] hover:underline decoration-[#D99A1E] decoration-2 underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            6-Day Plan
          </a>
          <a
            href="#inclusions"
            className="hover:text-[#0B6B5F] hover:underline decoration-[#D99A1E] decoration-2 underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Inclusions
          </a>
          <a
            href="#stories"
            className="hover:text-[#0B6B5F] hover:underline decoration-[#D99A1E] decoration-2 underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Stories
          </a>
          <a
            href="#faq"
            className="hover:text-[#0B6B5F] hover:underline decoration-[#D99A1E] decoration-2 underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            FAQ
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onReserveClick}
            className="cursor-pointer rounded-md bg-[#0A5C57] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0D756F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D99A1E] whitespace-nowrap shrink-0"
          >
            Register Now
          </button>
        </div>
      </div>
    </header>
  );
};
