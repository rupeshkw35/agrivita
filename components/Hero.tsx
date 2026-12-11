"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const hero = content.Agrivita.sections.Hero.variants.AgrivitaHero1;

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4.167 10h11.666m0 0L10.833 5m5 5-5 5"
      />
    </svg>
  );
}

export default function Hero() {
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrollOffset(Math.min(y * 0.18, 80));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative w-full min-h-[580px] sm:min-h-[640px] lg:min-h-[700px] overflow-hidden bg-[#02122B]">
      <div
        className="pointer-events-none absolute inset-0 transition-transform duration-150 ease-out will-change-transform"
        style={{ transform: `translate3d(0, ${scrollOffset}px, 0) scale(1.06)` }}
      >
        <Image
          src={hero.backgroundImage}
          alt={hero.backgroundAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center sm:object-right"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#021430]/95 via-[#031B40]/80 to-[#041E46]/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#02122B]/85 via-transparent to-[#02122B]/40"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-[1280px] flex-col justify-center px-4 pt-36 pb-16 sm:px-6 sm:pt-44 sm:pb-20 lg:pt-48 lg:pb-24">
        <div className="max-w-[620px]">
          <div className="animate-hero-fade-up animate-hero-delay-1 mb-4 flex items-center gap-3">
            <span className="h-[3px] w-7 rounded-full bg-[#1677FF]" />
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-slate-200">
              {hero.eyebrow}
            </span>
          </div>

          <h1 className="animate-hero-fade-up animate-hero-delay-2 text-[34px] leading-[1.14] font-extrabold tracking-tight text-white sm:text-[46px] lg:text-[52px]">
            <span className="block">
              <span>{hero.titleLine1Prefix}</span>
              <span className="text-[#1677FF]">{hero.titleHighlight}</span>
            </span>
            <span className="block">{hero.titleLine2}</span>
          </h1>

          <p className="animate-hero-fade-up animate-hero-delay-3 mt-5 max-w-[500px] text-[15px] leading-relaxed text-slate-200/90 sm:text-[16px]">
            {hero.description}
          </p>

          <div className="animate-hero-fade-up animate-hero-delay-4 mt-8 flex flex-wrap items-center gap-4">
            <Link
              href={hero.primaryButton.href}
              className="group inline-flex items-center justify-center gap-2.5 rounded-[14px] bg-gradient-to-r from-[#1A73E8] to-[#0D5BD9] px-6 py-3.5 text-[14px] sm:text-[15px] font-semibold text-white shadow-[0_8px_24px_-4px_rgba(26,115,232,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#1669D8] hover:to-[#0A4EC2] hover:shadow-[0_12px_28px_-4px_rgba(26,115,232,0.75)] active:translate-y-0"
            >
              <span>{hero.primaryButton.text}</span>
              <ArrowRightIcon />
            </Link>

            <Link
              href={hero.secondaryButton.href}
              className="inline-flex items-center justify-center rounded-[14px] border border-white/45 bg-white/5 px-7 py-3.5 text-[14px] sm:text-[15px] font-medium text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/15 active:translate-y-0"
            >
              {hero.secondaryButton.text}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
