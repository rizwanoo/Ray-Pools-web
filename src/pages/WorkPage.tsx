import React, {useEffect, useRef, useState} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ArrowRight, ArrowUpRight} from 'lucide-react';
import {
  BRAND_LINKS,
  EDITORIAL_MEDIA,
  LOCAL_BRAND_ASSETS,
  PageRoute,
  PORTFOLIO_SHOWCASE,
  ShowcaseItem,
} from '../data/rayPoolsData';

gsap.registerPlugin(ScrollTrigger);

interface WorkPageProps {
  onNavigate: (page: PageRoute, hash?: string) => void;
}

type CategoryFilter = 'all' | ShowcaseItem['category'];

export const WorkPage: React.FC<WorkPageProps> = ({onNavigate}) => {
  const [filter, setFilter] = useState<CategoryFilter>('all');
  const rootRef = useRef<HTMLDivElement | null>(null);

  const visibleItems =
    filter === 'all'
      ? PORTFOLIO_SHOWCASE
      : PORTFOLIO_SHOWCASE.filter((item) => item.category === filter);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.rp-work-hero',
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

      gsap.utils.toArray<HTMLElement>('.rp-work-item').forEach((el) => {
        gsap.fromTo(
          el,
          {y: 26, opacity: 0},
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, [filter]);

  return (
    <div ref={rootRef}>
      {/* Full-Bleed Architectural Portfolio Hero */}
      <section className="relative min-h-[62vh] flex items-end overflow-hidden">
        <img
          src={EDITORIAL_MEDIA.surfaceTile}
          alt="Spotless glass waterline tile and submerged pool steps in bright morning sunlight"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#073B63]/88 via-[#073B63]/40 to-[#073B63]/20"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 pb-16 pt-36">
          <p className="rp-work-hero text-xs font-semibold tracking-[0.16em] uppercase text-[#48D8CF] mb-3">
            Visual Showcase &amp; Pool Care Standards
          </p>
          <h1 className="rp-work-hero font-display font-extrabold text-4xl sm:text-6xl text-white leading-[1.02] max-w-4xl">
            Water clarity, craftsmanship &amp; San Antonio outdoor living.
          </h1>
          <p className="rp-work-hero mt-5 text-base sm:text-lg text-[#E7F5FB] max-w-2xl leading-relaxed">
            Explore our editorial pool-care showcase alongside Ray Pools&apos; official social
            identity—and visit {BRAND_LINKS.handle} on Instagram for {BRAND_LINKS.instagramStats.posts}+ live job-site posts and reels.
          </p>
        </div>
      </section>

      {/* Transparent Authenticity & Live Feed Note + Interactive Filter Tabs */}
      <section className="bg-[#FAFAF5] border-b border-[#073B63]/12 py-10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#087FC0] mb-1.5">
              Photo Transparency Note
            </p>
            <p className="text-sm text-[#263A49] leading-relaxed">
              Instagram and Threads restrict automated downloading of individual post media without
              account sign-in. The curated scenes below present editorial San Antonio pool-care
              inspiration rather than fabricated client job names—see live field work directly on{' '}
              <a
                href={BRAND_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#087FC0] font-semibold underline underline-offset-4"
              >
                @rayspoolservice
              </a>
              .
            </p>
          </div>

          {/* Functional Segmented Filter Controls (not static pill tags) */}
          <div
            role="tablist"
            aria-label="Filter visual showcase"
            className="flex flex-wrap items-center gap-6 border-b border-[#073B63]/15 pb-2"
          >
            {(
              [
                ['all', 'All Views'],
                ['environments', 'Environments'],
                ['cleaning', 'Cleaning'],
                ['surfaces', 'Surfaces'],
                ['equipment', 'Equipment'],
              ] as [CategoryFilter, string][]
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                onClick={() => setFilter(key)}
                className={`text-xs font-bold tracking-[0.12em] uppercase py-1.5 whitespace-nowrap transition-colors border-b-2 ${
                  filter === key
                    ? 'text-[#087FC0] border-[#087FC0]'
                    : 'text-[#263A49]/70 border-transparent hover:text-[#073B63]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Open Asymmetric Editorial Photography Gallery (NO square boxes or cards) */}
      <section className="bg-[#FFFFFF] py-16 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-24 lg:space-y-32">
          {visibleItems.map((item, idx) => {
            if (item.layout === 'wide') {
              return (
                <article key={item.id} className="rp-work-item">
                  <div className="overflow-hidden aspect-[16/9]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-5">
                      <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#087FC0]">
                        {item.context}
                      </span>
                      <h2 className="mt-2 font-display font-extrabold text-2xl sm:text-4xl text-[#073B63]">
                        {item.title}
                      </h2>
                    </div>
                    <p className="lg:col-span-7 text-base text-[#263A49] leading-relaxed max-w-2xl">
                      {item.caption}
                    </p>
                  </div>
                </article>
              );
            }

            const reverse = idx % 2 === 1;
            return (
              <article
                key={item.id}
                className="rp-work-item grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
                  <div className="overflow-hidden aspect-[4/3]">
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>
                </div>
                <div className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
                  <span className="text-xs font-semibold tracking-[0.14em] uppercase text-[#087FC0]">
                    {item.context}
                  </span>
                  <h2 className="mt-2 font-display font-extrabold text-2xl sm:text-4xl text-[#073B63]">
                    {item.title}
                  </h2>
                  <p className="mt-4 text-base text-[#263A49] leading-relaxed">{item.caption}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Authentic Downloaded Social Identity Band */}
      <section className="bg-[#E7F5FB] py-20 lg:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex items-end gap-6">
            <img
              src={LOCAL_BRAND_ASSETS.ownerThreadsPortrait}
              alt="Official Ray Pools @rayspoolservice Threads portrait"
              className="w-3/5 aspect-square object-cover"
            />
            <img
              src={LOCAL_BRAND_ASSETS.originalLogo}
              alt="Original Ray's Pool Service Instagram profile emblem"
              className="w-2/5 aspect-square object-contain bg-white p-2 shadow-lg"
            />
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#087FC0] mb-3">
              Verified Official Feeds
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#073B63]">
              See {BRAND_LINKS.instagramStats.posts} real pool posts on Instagram &amp; Threads.
            </h2>
            <p className="mt-4 text-base text-[#263A49] leading-relaxed max-w-2xl">
              Follow {BRAND_LINKS.handle} for real-time San Antonio worksite clips, seasonal water
              care updates, and recent backyard transformations directly on Ray Pools&apos; social
              channels.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-8">
              <a
                href={BRAND_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rp-cta-link text-[#087FC0] hover:text-[#073B63]"
              >
                Open Instagram Feed
                <ArrowUpRight className="w-4 h-4 rp-arrow" />
              </a>
              <a
                href={BRAND_LINKS.threads}
                target="_blank"
                rel="noopener noreferrer"
                className="rp-cta-link text-[#073B63] hover:text-[#087FC0]"
              >
                Open Threads Feed
                <ArrowUpRight className="w-4 h-4 rp-arrow" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('about', 'enquiry')}
                className="rp-cta-link text-[#073B63] hover:text-[#087FC0]"
              >
                Request a Service
                <ArrowRight className="w-4 h-4 rp-arrow" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
