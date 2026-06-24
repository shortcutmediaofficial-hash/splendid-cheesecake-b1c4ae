/**
 * Shortcut Media — Cinematic Promo Videos
 * Design: Noir Cinematic — dark canvas, gold accents, Playfair Display + Inter
 * Layout: Full-width sections, constrained inner content (max 1100px)
 */

import { Play, X } from "lucide-react";
import { useState } from "react";

const PORTFOLIO_ITEMS = [
  {
    niche: "Real Estate",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663488848809/eNQTDTVTuVnMdJGSPugRDd/portfolio-realestate-4HX358vbxS4uoiTUhdD9do.webp",
    video: "/manus-storage/SMRealEstate_d374f72b.mp4",
  },
  {
    niche: "Med Spa",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663488848809/eNQTDTVTuVnMdJGSPugRDd/portfolio-medspa-emzgiQ7xmdaedZgnYz47TF.webp",
    video: "/manus-storage/SMMedSpa_2a509522.mp4",
  },
  {
    niche: "Fitness",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663488848809/eNQTDTVTuVnMdJGSPugRDd/portfolio-fitness-KAC4ESN5LSJkW8EwmitZ5p.webp",
    video: "/manus-storage/SMFitness_ebd6f8c2.mp4",
  },
  {
    niche: "Beverage",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663488848809/eNQTDTVTuVnMdJGSPugRDd/portfolio-beverage-NzAaYwDLZn9EGBemygNtxL.webp",
    video: "/manus-storage/SMBeverage_a80dfb84.mp4",
  },
  {
    niche: "Technology",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663488848809/eNQTDTVTuVnMdJGSPugRDd/portfolio-tech-HPiZdqcmCZDVuAiLfdkNLK.webp",
    video: "/manus-storage/SCTech_42e895f8.mp4",
  },
  {
    niche: "Talent & Staffing",
    image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663488848809/eNQTDTVTuVnMdJGSPugRDd/portfolio-talent-CLEcE84oh3QWDtBRL6MFiq.webp",
    video: "/manus-storage/SCTalent_32753215.mp4",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Send your assets",
    desc: "Your logo, brand colors, and 1–2 photos of your product or space. That's all we need to get started.",
  },
  {
    num: "02",
    title: "We build the video",
    desc: "We handle everything — scene direction, motion, color grading, and final polish. No back and forth.",
  },
  {
    num: "03",
    title: "Delivered in 48 hours",
    desc: "You receive a 15-second cinematic video in 9:16 format, ready to post on Reels, TikTok, or run as an ad.",
  },
  {
    num: "04",
    title: "Post and grow",
    desc: "One great video posted consistently outperforms a dozen average ones. This is your edge.",
  },
];

const PROOF_ITEMS = [
  "15-second vertical format",
  "Delivered in 48 hours",
  "Ready for Reels, TikTok & Ads",
  "Just send your logo & photos",
];

export default function Home() {
  const [videoOpen, setVideoOpen] = useState<string | null>(null);
  return (
    <div className="min-h-screen font-sans">
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 md:px-12 bg-black/92 backdrop-blur-xl border-b border-[rgba(201,168,76,0.15)]">
        <div className="font-serif text-xl font-semibold tracking-wide text-[#F5F5F0]">
          Shortcut<span className="text-[#C9A84C]">.</span>Media
        </div>
        <a
          href="#pricing"
          className="bg-[#C9A84C] text-[#080C14] text-xs font-semibold px-6 py-2.5 tracking-widest uppercase no-underline transition-colors hover:bg-[#E8C87A]"
        >
          Get Your Video
        </a>
      </nav>

      {/* HERO */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(201,168,76,0.08)_0%,transparent_70%)] pointer-events-none" />
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9A84C] mb-6 relative z-10">
          Cinematic Promo Videos · 48-Hour Delivery
        </p>
        <h1 className="font-serif text-[clamp(2.8rem,7vw,5.5rem)] font-bold leading-[1.1] max-w-[800px] mb-7 text-[#F5F5F0] relative z-10">
          Your brand deserves a <em className="italic text-[#C9A84C]">cinematic</em> first impression
        </h1>
        <p className="text-lg font-light text-[rgba(245,245,240,0.7)] max-w-[520px] mb-12 leading-relaxed relative z-10">
          We produce 15-second vertical promo videos for local businesses — ready for Instagram Reels, TikTok, and paid ads.
        </p>
        <div className="flex gap-4 items-center flex-wrap justify-center relative z-10">
          <a
            href="#portfolio"
            className="bg-[#C9A84C] text-black text-sm font-semibold px-9 py-4 tracking-widest uppercase no-underline transition-all hover:bg-[#E8C87A] hover:-translate-y-0.5"
          >
            See the Work
          </a>
          <a
            href="#pricing"
            className="text-[#F5F5F0] text-sm px-9 py-4 border border-[rgba(245,245,240,0.2)] tracking-widest no-underline transition-colors hover:border-[#C9A84C] hover:text-[#C9A84C]"
          >
            View Pricing
          </a>
        </div>
      </section>

      {/* PROOF BAR */}
      <div className="bg-[#0A0A0A] border-t border-b border-[rgba(201,168,76,0.15)] py-5 px-6 md:px-12 flex items-center justify-center gap-6 md:gap-12 flex-wrap">
        {PROOF_ITEMS.map((item) => (
          <div key={item} className="flex items-center gap-2.5 text-sm text-[rgba(245,245,240,0.6)]">
            <span className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full shrink-0" />
            {item}
          </div>
        ))}
      </div>

      {/* PORTFOLIO */}
      <section id="portfolio" className="py-24 px-6 md:px-12 max-w-[1100px] mx-auto">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9A84C] mb-4">
          Portfolio
        </p>
        <h2 className="font-serif text-[clamp(1.8rem,4vw,3rem)] font-bold leading-tight mb-4 text-[#F5F5F0]">
          Work that sells itself
        </h2>
        <p className="text-base text-[rgba(245,245,240,0.6)] max-w-[480px] mb-14">
          Sample videos across real estate, wellness, fitness, beverage, and tech.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-0.5">
          {PORTFOLIO_ITEMS.map((item, idx) => (
            <div
              key={item.niche}
              className="relative aspect-[9/16] bg-[#111111] overflow-hidden cursor-pointer group"
              onClick={() => item.video && setVideoOpen(item.video)}
            >
              {item.video ? (
                <video
                  src={item.video}
                  poster={item.image}
                  className="absolute inset-0 w-full h-full object-cover"
                  preload="none"
                />
              ) : (
                <img
                  src={item.image}
                  alt={item.niche}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-transparent z-[1]" />
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#C9A84C] z-[3] pointer-events-none transition-colors duration-300" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-[rgba(201,168,76,0.9)] rounded-full flex items-center justify-center z-[2] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Play className="w-5 h-5 text-[#080C14] ml-1" fill="#080C14" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 z-[2]">
                <p className="text-[0.7rem] font-semibold tracking-[0.15em] uppercase text-[#C9A84C]">
                  {item.niche}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-6 md:px-12 bg-[#0A0A0A] border-t border-b border-[rgba(201,168,76,0.15)]">
        <div className="max-w-[1100px] mx-auto">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9A84C] mb-4">
            Process
          </p>
          <h2 className="font-serif text-[clamp(1.8rem,4vw,3rem)] font-bold leading-tight text-[#F5F5F0]">
            Simple. Fast. Done.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mt-14">
            {STEPS.map((step) => (
              <div key={step.num} className="relative">
                <div className="font-serif text-6xl font-bold text-[rgba(201,168,76,0.15)] leading-none mb-4">
                  {step.num}
                </div>
                <h3 className="text-base font-semibold text-[#F5F5F0] mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm text-[rgba(245,245,240,0.55)] leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 px-6 md:px-12 max-w-[1100px] mx-auto">
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#C9A84C] mb-4">
          Pricing
        </p>
        <h2 className="font-serif text-[clamp(1.8rem,4vw,3rem)] font-bold leading-tight mb-4 text-[#F5F5F0]">
          Straightforward pricing
        </h2>
        <p className="text-base text-[rgba(245,245,240,0.6)] max-w-[480px] mb-14">
          No packages, no retainers. Pay per video.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0.5 mt-14">
          {/* Single Video */}
          <div className="bg-[#111111] p-10 md:p-12 border border-[rgba(201,168,76,0.15)] relative">
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#6B7280] mb-5">
              Single Video
            </p>
            <div className="font-serif text-6xl font-bold text-[#F5F5F0] leading-none mb-2">
              <sup className="text-2xl align-super font-normal">$</sup>199
            </div>
            <p className="text-sm text-[rgba(245,245,240,0.5)] mb-9 leading-relaxed">
              One 15-second cinematic promo video. Perfect for testing a new campaign or launching a promotion.
            </p>
            <ul className="list-none mb-10 space-y-0">
              {[
                "15-second vertical video (9:16)",
                "Custom to your brand & assets",
                "Delivered in 48 hours",
                "Ready for Reels, TikTok & Ads",
              ].map((feature) => (
                <li
                  key={feature}
                  className="text-sm text-[rgba(245,245,240,0.7)] py-2.5 border-b border-[rgba(245,245,240,0.07)] flex items-center gap-2.5"
                >
                  <span className="text-[#C9A84C] font-semibold shrink-0">—</span>
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="block text-center bg-[#C9A84C] text-black text-sm font-semibold px-9 py-4 tracking-widest uppercase no-underline transition-all hover:bg-[#E8C87A] hover:-translate-y-0.5"
            >
              Get Started
            </a>
          </div>

          {/* Two Videos — Featured */}
          <div className="bg-[#0A0A0A] p-10 md:p-12 border border-[#C9A84C] relative">
            <div className="absolute -top-px right-8 bg-[#C9A84C] text-[#080C14] text-[0.7rem] font-bold tracking-wider uppercase px-3.5 py-1.5">
              Best Value
            </div>
            <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#6B7280] mb-5">
              Two Videos
            </p>
            <div className="font-serif text-6xl font-bold text-[#F5F5F0] leading-none mb-2">
              <sup className="text-2xl align-super font-normal">$</sup>299
            </div>
            <p className="text-sm text-[rgba(245,245,240,0.5)] mb-9 leading-relaxed">
              Two 15-second videos — different scenes, same brand. Run one as a Reel, one as a paid ad.
            </p>
            <ul className="list-none mb-10 space-y-0">
              {[
                "2 × 15-second vertical videos",
                "Two scene directions included",
                "Custom to your brand & assets",
                "Delivered in 48 hours",
                "Ready for Reels, TikTok & Ads",
              ].map((feature) => (
                <li
                  key={feature}
                  className="text-sm text-[rgba(245,245,240,0.7)] py-2.5 border-b border-[rgba(245,245,240,0.07)] flex items-center gap-2.5"
                >
                  <span className="text-[#C9A84C] font-semibold shrink-0">—</span>
                  {feature}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="block text-center bg-[#C9A84C] text-black text-sm font-semibold px-9 py-4 tracking-widest uppercase no-underline transition-all hover:bg-[#E8C87A] hover:-translate-y-0.5"
            >
              Get Started
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-[rgba(245,245,240,0.4)]">
          <strong className="text-[#C9A84C]">Founding client rate</strong> — price increases to $350 after the first 10 clients.
        </p>
      </section>

      {/* CTA */}
      <section className="py-28 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(201,168,76,0.06)_0%,transparent_70%)] pointer-events-none" />
        <h2 className="font-serif text-[clamp(2rem,5vw,3.5rem)] font-bold max-w-[600px] mx-auto mb-5 leading-tight text-[#F5F5F0] relative z-10">
          Ready for a video that actually <em className="italic text-[#C9A84C]">stops the scroll?</em>
        </h2>
        <p className="text-base text-[rgba(245,245,240,0.55)] mb-12 relative z-10">
          Send your logo and we'll take it from there.
        </p>
        <a
          href="#pricing"
          className="bg-[#C9A84C] text-black text-sm font-semibold px-9 py-4 tracking-widest uppercase no-underline transition-all hover:bg-[#E8C87A] hover:-translate-y-0.5 relative z-10 inline-block"
        >
          Get Your Video
        </a>
      </section>

      {/* VIDEO MODAL */}
      {videoOpen && (
        <div
          className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4"
          onClick={() => setVideoOpen(null)}
        >
          <div
            className="relative w-full max-w-2xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              src={videoOpen}
              className="w-full h-full object-contain"
              controls
              autoPlay
            />
            <button
              onClick={() => setVideoOpen(null)}
              className="absolute -top-10 right-0 text-[#C9A84C] hover:text-[#E8C87A] transition-colors"
            >
              <X className="w-8 h-8" />
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="py-8 px-6 md:px-12 border-t border-[rgba(201,168,76,0.15)] flex items-center justify-between flex-wrap gap-4">
        <div className="font-serif text-base font-semibold text-[#F5F5F0]">
          Shortcut<span className="text-[#C9A84C]">.</span>Media
        </div>
        <p className="text-xs text-[#6B7280]">
          © 2026 Shortcut Media. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
