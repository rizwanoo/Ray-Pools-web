import React, {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {
  BRAND_LINKS,
  EDITORIAL_MEDIA,
  PageRoute,
  POOL_SERVICES_LIST,
} from '../data/rayPoolsData';

gsap.registerPlugin(ScrollTrigger);

interface ServicesPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({onNavigate}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.rp-srv-hero',
        {y: 22, opacity: 0},
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      gsap.utils.toArray<HTMLElement>('.rp-srv-block').forEach((el) => {
        gsap.fromTo(
          el,
          {y: 28, opacity: 0},
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              once: true,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* Full-bleed Bright Pool Header */}
      <section className="relative min-h-[62vh] flex items-end overflow-hidden">
        <img
          src={EDITORIAL_MEDIA.waterClarity}
          alt="Crystal-clear San Antonio backyard swimming pool maintained for everyday clarity"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#073B63]/88 via-[#073B63]/40 to-[#073B63]/25"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 pb-16 pt-36">
          <p className="rp-srv-hero text-xs font-semibold tracking-[0.16em] uppercase text-[#48D8CF] mb-3">
            Swimming Pool Services · San Antonio, TX
          </p>
          <h1 className="rp-srv-hero font-display font-extrabold text-4xl sm:text-6xl text-white leading-[1.02] max-w-3xl">
            Attentive swimming pool care tailored to your pool.
          </h1>
          <p className="rp-srv-hero mt-5 text-base sm:text-lg text-[#E7F5FB] max-w-2xl leading-relaxed">
            Ray Pools focuses on clean water, physical pool upkeep, and dependable San Antonio
            residential pool care. Reach out directly to discuss your pool&apos;s exact needs.
          </p>
        </div>
      </section>

      {/* Honest Scope Note */}
      <section className="bg-[#FAFAF5] border-b border-[#073B63]/10 py-8">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-sm text-[#263A49] max-w-3xl leading-relaxed">
            Every San Antonio pool varies in surface finish, shade, and filtration setup. Service
            scope and availability are confirmed directly with Ray Pools upon enquiry or Instagram DM.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('about', 'enquiry')}
            className="rp-cta-link text-[#087FC0] hover:text-[#073B63]"
          >
            Request a Service
            <ArrowRight className="w-4 h-4 rp-arrow" />
          </button>
        </div>
      </section>

      {/* Alternating Split-Screen Editorial Service Sections (Zero Cards) */}
      <section className="bg-[#FFFFFF]">
        {POOL_SERVICES_LIST.map((service, index) => {
          const isEven = index % 2 === 0;
          const bgBand = index % 2 === 0 ? 'bg-[#FFFFFF]' : 'bg-[#E7F5FB]/65';
          return (
            <div key={service.id} id={service.id} className={`${bgBand} py-20 lg:py-28 scroll-mt-24`}>
              <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
                <div className="rp-srv-block grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                  <div className={`lg:col-span-6 ${!isEven ? 'lg:order-2' : ''}`}>
                    <div className="overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        referrerPolicy="no-referrer"
                        className="w-full aspect-[4/3] object-cover"
                      />
                    </div>
                    <p className="mt-3 text-xs text-[#263A49]/70">{service.imageLabel}</p>
                  </div>

                  <div className={`lg:col-span-6 ${!isEven ? 'lg:order-1' : ''}`}>
                    <span className="font-display font-extrabold text-sm tracking-[0.18em] uppercase text-[#087FC0]">
                      Service Focus {service.index}
                    </span>
                    <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-5xl text-[#073B63] leading-[1.06]">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-base font-medium text-[#087FC0]">{service.subtitle}</p>
                    <p className="mt-6 text-base sm:text-lg text-[#263A49] leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="mt-8 divide-y divide-[#073B63]/12 border-t border-b border-[#073B63]/12">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="py-3.5 text-sm sm:text-base font-medium text-[#073B63]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8 flex flex-wrap items-center gap-8">
                      <button
                        type="button"
                        onClick={() => onNavigate('about', 'enquiry')}
                        className="rp-cta-link text-[#073B63] hover:text-[#087FC0]"
                      >
                        Enquire About This Service
                        <ArrowRight className="w-4 h-4 rp-arrow" />
                      </button>

                      <a
                        href={BRAND_LINKS.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rp-cta-link text-[#087FC0] hover:text-[#073B63]"
                      >
                        Ask on Instagram
                        <ArrowUpRight className="w-4 h-4 rp-arrow" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Full-Width Sand Banner */}
      <section className="bg-[#EFE4D2] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#073B63] mb-3">
              Pool Maintenance San Antonio
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#073B63]">
              Need help getting your pool water back to clear?
            </h2>
            <p className="mt-4 text-base text-[#263A49] max-w-2xl leading-relaxed">
              Share your pool type, San Antonio neighborhood, and optional photos through our
              enquiry form so Ray Pools can review your pool condition.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <button
              type="button"
              onClick={() => onNavigate('about', 'enquiry')}
              className="rp-cta-link text-[#073B63] hover:text-[#087FC0] text-base"
            >
              Contact Ray Pools
              <ArrowRight className="w-4 h-4 rp-arrow" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
