import React from 'react';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {BRAND_LINKS, PageRoute} from '../data/rayPoolsData';
import {RayPoolsLogo} from './RayPoolsLogo';

interface FooterProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({onNavigate}) => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#073B63] text-white pt-16 pb-10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top editorial grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/15">
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              aria-label="Ray Pools Home"
            >
              <RayPoolsLogo variant="footer" lightText />
            </a>
            <p className="text-[#E7F5FB]/85 text-base leading-relaxed max-w-md">
              Professional swimming pool service in San Antonio, Texas. Dedicated to clear water,
              attentive pool care, and well-kept residential outdoor environments.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('about', 'enquiry')}
              className="rp-cta-link text-[#48D8CF] hover:text-white"
            >
              Request a Service
              <ArrowRight className="w-4 h-4 rp-arrow" />
            </button>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-display font-bold text-sm tracking-[0.12em] uppercase text-[#48D8CF] mb-2">
              Navigation
            </h3>
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="text-sm font-medium text-[#E7F5FB] hover:text-[#48D8CF] transition-colors py-1"
            >
              Home
            </a>
            <a
              href="#/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="text-sm font-medium text-[#E7F5FB] hover:text-[#48D8CF] transition-colors py-1"
            >
              Pool Services
            </a>
            <a
              href="#/work"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('work');
              }}
              className="text-sm font-medium text-[#E7F5FB] hover:text-[#48D8CF] transition-colors py-1"
            >
              Our Work &amp; Transformations
            </a>
            <a
              href="#/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about');
              }}
              className="text-sm font-medium text-[#E7F5FB] hover:text-[#48D8CF] transition-colors py-1"
            >
              About Ray Pools
            </a>
            <a
              href="#/about#enquiry"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('about', 'enquiry');
              }}
              className="text-sm font-medium text-[#E7F5FB] hover:text-[#48D8CF] transition-colors py-1"
            >
              Contact &amp; Enquiries
            </a>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3">
            <h3 className="font-display font-bold text-sm tracking-[0.12em] uppercase text-[#48D8CF] mb-2">
              Official Channels · San Antonio, TX
            </h3>
            <a
              href={BRAND_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between py-2.5 border-b border-white/15 text-sm font-medium text-white hover:text-[#48D8CF] transition-colors"
            >
              <span>Instagram · {BRAND_LINKS.handle}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
            <a
              href={BRAND_LINKS.threads}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between py-2.5 border-b border-white/15 text-sm font-medium text-white hover:text-[#48D8CF] transition-colors"
            >
              <span>Threads · {BRAND_LINKS.handle}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
            <p className="text-xs text-[#E7F5FB]/70 leading-relaxed pt-2">
              Direct messaging via Instagram and Threads is Ray Pools&apos; verified primary channel
              for San Antonio service enquiries and recent updates.
            </p>
          </div>
        </div>

        {/* Bottom quiet legal line */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E7F5FB]/70">
          <p>
            © {year} Ray Pools · San Antonio, Texas · {BRAND_LINKS.handle}
          </p>
          <p>
            Pool Service San Antonio TX · Local Swimming Pool Care
          </p>
        </div>
      </div>
    </footer>
  );
};
