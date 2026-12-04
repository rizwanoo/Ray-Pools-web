import React, {useEffect, useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ArrowUpRight} from 'lucide-react';
import {EnquiryForm} from '../components/EnquiryForm';
import {
  BRAND_LINKS,
  EDITORIAL_MEDIA,
  LOCAL_BRAND_ASSETS,
} from '../data/rayPoolsData';

gsap.registerPlugin(ScrollTrigger);

export const AboutContactPage: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.rp-about-hero',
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
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* Full-Bleed Architectural Header */}
      <section className="relative min-h-[58vh] flex items-end overflow-hidden">
        <img
          src={EDITORIAL_MEDIA.outdoorTerrace}
          alt="Warm San Antonio swimming pool terrace"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#073B63]/90 via-[#073B63]/42 to-[#073B63]/25"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 sm:px-8 lg:px-12 pb-16 pt-36">
          <p className="rp-about-hero text-xs font-semibold tracking-[0.16em] uppercase text-[#48D8CF] mb-3">
            About Ray Pools · Contact
          </p>
          <h1 className="rp-about-hero font-display font-extrabold text-4xl sm:text-6xl text-white leading-[1.02] max-w-3xl">
            Local San Antonio pool care built on honest work.
          </h1>
          <p className="rp-about-hero mt-5 text-base sm:text-lg text-[#E7F5FB] max-w-2xl leading-relaxed">
            Ray Pools serves residential pool owners in San Antonio, Texas. Connect directly via
            Instagram, Threads, or the project enquiry form below.
          </p>
        </div>
      </section>

      {/* Brand Story & Authentic Identity Section */}
      <section className="bg-[#FAFAF5] py-20 lg:py-28 border-b border-[#073B63]/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#087FC0] mb-3">
              Brand Identity · {BRAND_LINKS.handle}
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[#073B63] leading-[1.06]">
              San Antonio roots, crisp water standards.
            </h2>
            <p className="mt-6 text-base sm:text-lg text-[#263A49] leading-relaxed">
              Operating in San Antonio, Texas under the name <strong>Ray Pools</strong> (
              {BRAND_LINKS.handle}), the business focuses on reliable swimming pool service,
              cleaning, and keeping residential outdoor spaces clear and welcoming.
            </p>
            <p className="mt-4 text-base text-[#263A49] leading-relaxed">
              Rather than hiding behind call centers, Ray Pools maintains an active presence on
              Instagram ({BRAND_LINKS.instagramStats.posts} posts · {BRAND_LINKS.instagramStats.followers}{' '}
              followers) and Threads ({BRAND_LINKS.threadsStats.threads} threads), making social
              messaging the quickest verified path to start a conversation.
            </p>

            <div className="mt-8 pt-6 border-t border-[#073B63]/12 flex flex-wrap items-center gap-8">
              <a
                href={BRAND_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rp-cta-link text-[#087FC0] hover:text-[#073B63]"
              >
                Instagram · @rayspoolservice
                <ArrowUpRight className="w-4 h-4 rp-arrow" />
              </a>
              <a
                href={BRAND_LINKS.threads}
                target="_blank"
                rel="noopener noreferrer"
                className="rp-cta-link text-[#073B63] hover:text-[#087FC0]"
              >
                Threads · @rayspoolservice
                <ArrowUpRight className="w-4 h-4 rp-arrow" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-12 gap-6 items-end">
            <div className="col-span-7">
              <img
                src={LOCAL_BRAND_ASSETS.ownerThreadsPortrait}
                alt="Ray Pools @rayspoolservice Threads profile photograph"
                className="w-full aspect-square object-cover"
              />
              <p className="mt-2.5 text-xs text-[#263A49]/75">
                Official Threads Profile · {BRAND_LINKS.handle}
              </p>
            </div>
            <div className="col-span-5">
              <div className="bg-white p-4 shadow-[0_14px_34px_rgba(7,59,99,0.08)]">
                <img
                  src={LOCAL_BRAND_ASSETS.originalLogo}
                  alt="Original Ray's Pool Service Instagram emblem"
                  className="w-full aspect-square object-contain"
                />
              </div>
              <p className="mt-2.5 text-xs text-[#263A49]/75">
                Original Instagram Brand Crest
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Channels & Project Enquiry Form */}
      <section id="enquiry" className="bg-[#FFFFFF] py-20 lg:py-28 scroll-mt-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Column: Verified Contact Details Only */}
          <div className="lg:col-span-4 space-y-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#087FC0] mb-3">
                Get in Touch
              </p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#073B63] leading-tight">
                Request pool service in San Antonio.
              </h2>
              <p className="mt-4 text-base text-[#263A49] leading-relaxed">
                Complete the enquiry form with your pool details and optional photographs, or reach
                out directly via Ray Pools&apos; verified Instagram or Threads channels.
              </p>
            </div>

            <div className="divide-y divide-[#073B63]/12 border-t border-b border-[#073B63]/12">
              <div className="py-4">
                <span className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#087FC0]">
                  Service Region
                </span>
                <span className="mt-1 block text-base font-semibold text-[#073B63]">
                  San Antonio, Texas, USA
                </span>
              </div>
              <div className="py-4">
                <span className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#087FC0]">
                  Primary Social Channel
                </span>
                <a
                  href={BRAND_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-base font-semibold text-[#073B63] hover:text-[#087FC0]"
                >
                  instagram.com/rayspoolservice
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
              <div className="py-4">
                <span className="block text-xs font-semibold tracking-[0.12em] uppercase text-[#087FC0]">
                  Threads Profile
                </span>
                <a
                  href={BRAND_LINKS.threads}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1.5 text-base font-semibold text-[#073B63] hover:text-[#087FC0]"
                >
                  threads.com/@rayspoolservice
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="overflow-hidden">
              <img
                src={EDITORIAL_MEDIA.skimmingWork}
                alt="Pool maintenance in bright Texas sunlight"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>

          {/* Right Column: Functional Validated Enquiry Form */}
          <div className="lg:col-span-8 lg:pl-6">
            <div className="border-t-2 border-[#073B63] pt-8">
              <h3 className="font-display font-bold text-2xl text-[#073B63] mb-2">
                Project &amp; Service Enquiry
              </h3>
              <p className="text-sm text-[#263A49]/80 mb-8">
                Fields marked with * are validated before submission. Attach up to 3 pool or
                equipment photographs if helpful.
              </p>
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
