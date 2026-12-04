import React, {useEffect, useState} from 'react';
import {ArrowRight, ChevronDown, Menu, X} from 'lucide-react';
import {PageRoute} from '../data/rayPoolsData';
import {RayPoolsLogo} from './RayPoolsLogo';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, hash?: string) => void;
  hasLightHero?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  hasLightHero = true,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isTransparent = !scrolled && hasLightHero && !mobileOpen;
  const navTextClass = isTransparent
    ? 'text-white hover:text-[#48D8CF]'
    : 'text-[#073B63] hover:text-[#087FC0]';

  const handleLinkClick = (page: PageRoute, hash?: string) => {
    setServicesOpen(false);
    setMobileOpen(false);
    onNavigate(page, hash);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparent
          ? 'bg-gradient-to-b from-[#073B63]/45 via-[#073B63]/18 to-transparent py-4 md:py-5'
          : 'bg-[#FAFAF5]/95 backdrop-blur-md border-b border-[#073B63]/12 py-3 md:py-3.5 shadow-[0_6px_28px_rgba(7,59,99,0.06)]'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-8">
        {/* Zone 1: Large Original Ray Pools Logo */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="shrink-0 focus-visible:outline-none"
          aria-label="Ray Pools — Return to Home"
        >
          <RayPoolsLogo variant="navbar" lightText={isTransparent} />
        </a>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-9 text-[13px] font-semibold tracking-[0.08em] uppercase"
        >
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className={`whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${
              currentPage === 'home' ? 'underline decoration-2 underline-offset-8' : ''
            }`}
          >
            Home
          </a>

          {/* Dropdown with zero-gap hover bridge so cursor never drops menu */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <a
              href="#/services"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('services');
              }}
              onFocus={() => setServicesOpen(true)}
              aria-expanded={servicesOpen}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${
                currentPage === 'services' ? 'underline decoration-2 underline-offset-8' : ''
              }`}
            >
              Pool Services
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
            </a>

            {servicesOpen && (
              <div
                className="absolute left-0 top-full pt-2 w-72 z-50"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <div className="bg-[#FAFAF5] text-[#073B63] shadow-[0_20px_50px_rgba(7,59,99,0.16)] border-t-2 border-[#087FC0] py-4 px-5 flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('services', 'cleaning')}
                    className="text-left py-2 text-xs font-semibold tracking-wider uppercase text-[#263A49] hover:text-[#087FC0] transition-colors whitespace-nowrap"
                  >
                    01 · Pool Cleaning &amp; Skimming
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('services', 'maintenance')}
                    className="text-left py-2 text-xs font-semibold tracking-wider uppercase text-[#263A49] hover:text-[#087FC0] transition-colors whitespace-nowrap"
                  >
                    02 · Routine Maintenance
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('services', 'water-care')}
                    className="text-left py-2 text-xs font-semibold tracking-wider uppercase text-[#263A49] hover:text-[#087FC0] transition-colors whitespace-nowrap"
                  >
                    03 · Water Clarity Care
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('services', 'equipment')}
                    className="text-left py-2 text-xs font-semibold tracking-wider uppercase text-[#263A49] hover:text-[#087FC0] transition-colors whitespace-nowrap"
                  >
                    04 · Equipment Pad Upkeep
                  </button>
                  <div className="mt-2 pt-3 border-t border-[#073B63]/10">
                    <button
                      type="button"
                      onClick={() => handleLinkClick('services')}
                      className="rp-cta-link text-[#087FC0] text-xs"
                    >
                      All Pool Services
                      <ArrowRight className="w-3.5 h-3.5 rp-arrow" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="#/work"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('work');
            }}
            className={`whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${
              currentPage === 'work' ? 'underline decoration-2 underline-offset-8' : ''
            }`}
          >
            Our Work
          </a>

          <a
            href="#/about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('about');
            }}
            className={`whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass} ${
              currentPage === 'about' ? 'underline decoration-2 underline-offset-8' : ''
            }`}
          >
            About
          </a>

          <a
            href="#/about#enquiry"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('about', 'enquiry');
            }}
            className={`whitespace-nowrap shrink-0 py-2 transition-colors ${navTextClass}`}
          >
            Contact
          </a>
        </nav>

        {/* Zone 3: Single Primary Borderless CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('about', 'enquiry')}
            className={`hidden sm:inline-flex rp-cta-link ${
              isTransparent
                ? 'text-white hover:text-[#48D8CF]'
                : 'text-[#073B63] hover:text-[#087FC0]'
            }`}
          >
            Request a Service
            <ArrowRight className="w-4 h-4 rp-arrow" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden p-2.5 transition-colors ${
              isTransparent ? 'text-white' : 'text-[#073B63]'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FAFAF5] border-t border-[#073B63]/10 px-6 py-7 flex flex-col gap-5 shadow-xl">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="font-display font-bold text-2xl text-[#073B63] hover:text-[#087FC0]"
          >
            Home
          </a>
          <a
            href="#/services"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('services');
            }}
            className="font-display font-bold text-2xl text-[#073B63] hover:text-[#087FC0]"
          >
            Pool Services
          </a>
          <a
            href="#/work"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('work');
            }}
            className="font-display font-bold text-2xl text-[#073B63] hover:text-[#087FC0]"
          >
            Our Work
          </a>
          <a
            href="#/about"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('about');
            }}
            className="font-display font-bold text-2xl text-[#073B63] hover:text-[#087FC0]"
          >
            About &amp; Contact
          </a>
          <div className="pt-3 border-t border-[#073B63]/15">
            <button
              type="button"
              onClick={() => handleLinkClick('about', 'enquiry')}
              className="rp-cta-link text-[#087FC0]"
            >
              Request a Service
              <ArrowRight className="w-4 h-4 rp-arrow" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
