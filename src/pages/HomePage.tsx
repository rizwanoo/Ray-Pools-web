import React, {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {
  BRAND_LINKS,
  EDITORIAL_MEDIA,
  LOCAL_BRAND_ASSETS,
  PageRoute,
  POOL_SERVICES_LIST,
} from '../data/rayPoolsData';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({onNavigate}) => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Hero entrance stagger
      gsap.fromTo(
        '.rp-hero-reveal',
        {y: 26, opacity: 0},
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      // Subtle parallax on hero image
      gsap.to('.rp-hero-parallax', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: '.rp-hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Scroll-triggered editorial sections
      gsap.utils.toArray<HTMLElement>('.rp-scroll-reveal').forEach((el) => {
        gsap.fromTo(
          el,
          {y: 30, opacity: 0},
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });

      // Horizontal gallery sequence subtle drift
      gsap.to('.rp-horizontal-track', {
        xPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: '.rp-horizontal-band',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* 1. FULL-BLEED CINEMATIC HERO (bright pool water extending behind transparent navbar) */}
      <section className="rp-hero-section relative min-h-[92vh] lg:min-h-screen w-full overflow-hidden flex items-end">
        <img
          src={EDITORIAL_MEDIA.heroPool}
          alt="Crystal-clear residential swimming pool in San Antonio, Texas surrounded by limestone coping"
          referrerPolicy="no-referrer"
          className="rp-hero-parallax absolute inset-0 w-full h-[112%] -top-[6%] object-cover object-center"
        />

        {/* Measured bright-water scrim: keeps pool water vivid while guaranteeing WCAG AA text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#073B63]/85 via-[#073B63]/28 to-[#073B63]/25"
        />
        <div
          aria-hidden="true"
          className="rp-water-ambient absolute -inset-12 bg-[radial-gradient(circle_at_70%_35%,rgba(72,216,207,0.22),transparent_55%)] pointer-events-none"
        />

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-14 sm:pb-20 pt-36">
          <div className="max-w-4xl">
            <p className="rp-hero-reveal text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-[#48D8CF] mb-4">
              San Antonio, Texas · {BRAND_LINKS.handle}
            </p>
            <h1 className="rp-hero-reveal font-display font-extrabold text-white text-4xl sm:text-6xl lg:text-[76px] leading-[0.98] tracking-tight">
              EXCEPTIONAL POOLS.
              <br />
              EXCEPTIONAL CARE.
            </h1>
            <p className="rp-hero-reveal mt-6 text-base sm:text-xl text-[#E7F5FB] max-w-2xl leading-relaxed font-normal">
              Professional pool services in San Antonio, Texas. Discover the Ray Pools approach to
              keeping swimming pools looking their best.
            </p>

            <div className="rp-hero-reveal mt-9 flex flex-wrap items-center gap-8 sm:gap-12">
              <button
                type="button"
                onClick={() => onNavigate('about', 'enquiry')}
                className="rp-cta-link text-white hover:text-[#48D8CF]"
              >
                Request a Service
                <ArrowRight className="w-4 h-4 rp-arrow" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="rp-cta-link text-[#E7F5FB] hover:text-[#48D8CF]"
              >
                Explore Our Work
                <ArrowRight className="w-4 h-4 rp-arrow" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND INTRODUCTION — ASYMMETRIC SPLIT-SCREEN STORYTELLING */}
      <section className="bg-[#FAFAF5] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rp-scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#087FC0] mb-4">
                  Ray Pools · San Antonio
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#073B63] leading-[1.06] tracking-tight">
                  Bring your pool back to beautiful.
                </h2>
                <p className="mt-6 text-base sm:text-lg text-[#263A49] leading-relaxed max-w-xl">
                  In San Antonio&apos;s heat, oak pollen, and bright Texas sun, swimming pool care
                  takes steady hands and genuine attention to detail. Ray Pools serves local pool
                  owners with straightforward, attentive residential pool service shared openly
                  with the community on Instagram and Threads.
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-[#073B63]/12 grid grid-cols-3 gap-6">
                <div>
                  <span className="block font-display font-extrabold text-2xl sm:text-3xl text-[#073B63] tabular-nums">
                    {BRAND_LINKS.instagramStats.posts}
                  </span>
                  <span className="text-xs font-medium text-[#263A49]/75">
                    Instagram Posts
                  </span>
                </div>
                <div>
                  <span className="block font-display font-extrabold text-2xl sm:text-3xl text-[#087FC0] tabular-nums">
                    {BRAND_LINKS.instagramStats.followers}
                  </span>
                  <span className="text-xs font-medium text-[#263A49]/75">
                    IG Community
                  </span>
                </div>
                <div>
                  <span className="block font-display font-extrabold text-2xl sm:text-3xl text-[#073B63] tabular-nums">
                    {BRAND_LINKS.threadsStats.threads}
                  </span>
                  <span className="text-xs font-medium text-[#263A49]/75">
                    Threads Updates
                  </span>
                </div>
              </div>

              <div className="mt-10">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="rp-cta-link text-[#073B63] hover:text-[#087FC0]"
                >
                  Discover Ray Pools
                  <ArrowRight className="w-4 h-4 rp-arrow" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative min-h-[380px] lg:min-h-[540px]">
              <img
                src={EDITORIAL_MEDIA.waterClarity}
                alt="San Antonio backyard swimming pool showing clear submerged steps and travertine terrace"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <p className="mt-3 text-xs text-[#263A49]/70">
                Editorial Pool Care Standard · Residential San Antonio Outdoor Living
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED SERVICES — FULL-WIDTH EDITORIAL INDEX (ZERO CARDS) */}
      <section className="bg-[#E7F5FB] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rp-scroll-reveal flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#073B63]/15">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#087FC0] mb-3">
                Core Pool Service Focus
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#073B63] leading-tight">
                Focused care from water surface to circulation pad.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="rp-cta-link text-[#073B63] hover:text-[#087FC0]"
            >
              Explore Our Pool Services
              <ArrowRight className="w-4 h-4 rp-arrow" />
            </button>
          </div>

          <div className="divide-y divide-[#073B63]/15">
            {POOL_SERVICES_LIST.map((service, idx) => (
              <article
                key={service.id}
                className="rp-scroll-reveal py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className="lg:col-span-1">
                  <span className="font-display font-extrabold text-3xl text-[#087FC0] tabular-nums">
                    {service.index}
                  </span>
                </div>

                <div className="lg:col-span-5">
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#073B63]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-[#087FC0]">{service.subtitle}</p>
                  <p className="mt-4 text-base text-[#263A49] leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={() => onNavigate('services', service.id)}
                      className="rp-cta-link text-[#073B63] hover:text-[#087FC0]"
                    >
                      Learn About {service.title.split(' ')[0]} {service.title.split(' ')[1]}
                      <ArrowRight className="w-4 h-4 rp-arrow" />
                    </button>
                  </div>
                </div>

                <div className={`lg:col-span-6 ${idx % 2 === 1 ? 'lg:order-first lg:col-start-2' : ''}`}>
                  <div className="overflow-hidden aspect-[16/10]">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                  <p className="mt-2.5 text-xs text-[#263A49]/70">{service.imageLabel}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. HORIZONTAL PHOTOGRAPHIC SEQUENCE — OUTDOOR POOL ENVIRONMENTS */}
      <section className="rp-horizontal-band bg-[#EFE4D2] py-20 lg:py-28 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="rp-scroll-reveal">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#073B63] mb-3">
              Water &amp; Architecture
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#073B63] leading-tight">
              Clear water transforms the entire yard.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="rp-cta-link text-[#073B63] hover:text-[#087FC0]"
          >
            View Visual Showcase
            <ArrowRight className="w-4 h-4 rp-arrow" />
          </button>
        </div>

        {/* Unboxed horizontal gallery sequence */}
        <div className="rp-horizontal-track flex gap-6 sm:gap-10 px-5 sm:px-8 lg:px-12 overflow-x-auto rp-no-scrollbar pb-4">
          <figure className="shrink-0 w-[82vw] sm:w-[54vw] lg:w-[40vw]">
            <img
              src={EDITORIAL_MEDIA.skimmingWork}
              alt="Skimming sunlit pool water in San Antonio"
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover"
            />
            <figcaption className="mt-3 text-sm font-medium text-[#073B63]">
              01 · Surface skimming &amp; debris removal
            </figcaption>
          </figure>

          <figure className="shrink-0 w-[82vw] sm:w-[54vw] lg:w-[40vw] lg:mt-10">
            <img
              src={EDITORIAL_MEDIA.surfaceTile}
              alt="Clean mosaic tile and blue plaster pool steps"
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover"
            />
            <figcaption className="mt-3 text-sm font-medium text-[#073B63]">
              02 · Spotless waterline tile &amp; bright plaster steps
            </figcaption>
          </figure>

          <figure className="shrink-0 w-[82vw] sm:w-[54vw] lg:w-[40vw]">
            <img
              src={EDITORIAL_MEDIA.equipmentPad}
              alt="Organized pool pump and cartridge filter pad"
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover"
            />
            <figcaption className="mt-3 text-sm font-medium text-[#073B63]">
              03 · Clean circulation &amp; equipment pad order
            </figcaption>
          </figure>

          <figure className="shrink-0 w-[82vw] sm:w-[54vw] lg:w-[40vw] lg:mt-10">
            <img
              src={EDITORIAL_MEDIA.outdoorTerrace}
              alt="Warm afternoon swimming pool lounge terrace"
              referrerPolicy="no-referrer"
              className="w-full aspect-[4/3] object-cover"
            />
            <figcaption className="mt-3 text-sm font-medium text-[#073B63]">
              04 · Ready for San Antonio outdoor living
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 5. WHY RAY POOLS + AUTHENTIC BRAND IDENTITY & INSTAGRAM INTEGRATION */}
      <section className="bg-[#FFFFFF] py-20 lg:py-28">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rp-scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Overlapping Authentic Brand Assets Showcase (zero card borders) */}
            <div className="lg:col-span-5 relative flex items-end gap-6">
              <div className="w-2/3 overflow-hidden">
                <img
                  src={LOCAL_BRAND_ASSETS.ownerThreadsPortrait}
                  alt="Official Ray Pools profile portrait from @rayspoolservice Threads"
                  className="w-full aspect-square object-cover"
                />
                <p className="mt-2.5 text-xs text-[#263A49]/70">
                  Official @rayspoolservice Threads Profile Asset
                </p>
              </div>
              <div className="w-1/3 -ml-10 mb-8 bg-[#FAFAF5] p-3 shadow-[0_18px_40px_rgba(7,59,99,0.14)]">
                <img
                  src={LOCAL_BRAND_ASSETS.originalLogo}
                  alt="Original Ray's Pool Service Instagram profile emblem"
                  className="w-full aspect-square object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#087FC0] mb-3">
                Authentic Local Presence · San Antonio, TX
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#073B63] leading-[1.06]">
                Follow real pool work straight from San Antonio.
              </h2>
              <p className="mt-6 text-base sm:text-lg text-[#263A49] leading-relaxed max-w-2xl">
                Ray Pools shares day-to-day residential swimming pool care, water updates, and
                behind-the-scenes service directly on Instagram and Threads under{' '}
                <strong className="font-semibold text-[#073B63]">{BRAND_LINKS.handle}</strong>.
                With {BRAND_LINKS.instagramStats.posts} Instagram posts and active Threads
                conversations, homeowners can see the brand&apos;s personality and reach out directly.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-[#073B63]/12">
                <div>
                  <h3 className="font-display font-bold text-lg text-[#073B63]">
                    Local San Antonio Focus
                  </h3>
                  <p className="mt-2 text-sm text-[#263A49] leading-relaxed">
                    Rooted in San Antonio, Texas and tuned to local sun, foliage, and backyard pools.
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#073B63]">
                    Direct Social Access
                  </h3>
                  <p className="mt-2 text-sm text-[#263A49] leading-relaxed">
                    Connect straight with @rayspoolservice on Instagram and Threads without middlemen.
                  </p>
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-[#073B63]">
                    Visual Standards
                  </h3>
                  <p className="mt-2 text-sm text-[#263A49] leading-relaxed">
                    Clean water clarity, tidy pool decks, and attentive care on every visit.
                  </p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-8">
                <a
                  href={BRAND_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rp-cta-link text-[#087FC0] hover:text-[#073B63]"
                >
                  Follow on Instagram
                  <ArrowUpRight className="w-4 h-4 rp-arrow" />
                </a>

                <a
                  href={BRAND_LINKS.threads}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rp-cta-link text-[#073B63] hover:text-[#087FC0]"
                >
                  Follow on Threads
                  <ArrowUpRight className="w-4 h-4 rp-arrow" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FULL-BLEED CLOSING CTA */}
      <section className="relative py-28 lg:py-36 overflow-hidden">
        <img
          src={EDITORIAL_MEDIA.outdoorTerrace}
          alt="Warm San Antonio swimming pool terrace ready for evening swim"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#073B63]/90 via-[#073B63]/70 to-[#073B63]/35"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="rp-scroll-reveal max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#48D8CF] mb-4">
              San Antonio Pool Service
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white leading-[1.03]">
              Ready for a brighter, cleaner swimming pool?
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#E7F5FB] leading-relaxed">
              Send your pool details and optional photos through our enquiry page, or message{' '}
              {BRAND_LINKS.handle} directly on Instagram.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-10">
              <button
                type="button"
                onClick={() => onNavigate('about', 'enquiry')}
                className="rp-cta-link text-white hover:text-[#48D8CF]"
              >
                Request a Service
                <ArrowRight className="w-4 h-4 rp-arrow" />
              </button>
              <a
                href={BRAND_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rp-cta-link text-[#48D8CF] hover:text-white"
              >
                Contact on Instagram
                <ArrowUpRight className="w-4 h-4 rp-arrow" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
