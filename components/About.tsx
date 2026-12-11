"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const about = content.Agrivita.sections.About.variants.AgrivitaAbout1;

function ChartBadgeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="h-6 w-6 text-white"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 17l5-5 4 3 7-7"
      />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 8h4v4" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 20v-2m5 2v-4m5 4v-3m5 3v-6"
      />
    </svg>
  );
}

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

export default function About({ showButton = true }: { showButton?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.16 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const dotIndices = Array.from({ length: 25 }, (_, index) => index);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-14"
    >
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(219,234,254,0.65)_0%,rgba(255,255,255,0)_70%)]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute top-10 right-8 hidden sm:grid grid-cols-5 gap-3 opacity-70"
        aria-hidden="true"
      >
        {dotIndices.map((dot) => (
          <span
            key={dot}
            className="h-1.5 w-1.5 rounded-full bg-[#93C5FD]"
          />
        ))}
      </div>

      <svg
        viewBox="0 0 560 120"
        fill="none"
        className="pointer-events-none absolute bottom-0 left-0 w-[320px] sm:w-[460px] lg:w-[560px]"
        aria-hidden="true"
      >
        <path
          d="M0 18C125 32 230 82 390 120H0V18Z"
          fill="#E5A93C"
        />
        <path
          d="M0 36C140 50 250 90 420 120H0V36Z"
          fill="#032B66"
        />
        <path
          d="M0 64C120 78 210 102 320 120H0V64Z"
          fill="#011B44"
        />
      </svg>

      <svg
        viewBox="0 0 360 160"
        fill="none"
        className="pointer-events-none absolute right-0 bottom-0 h-32 w-auto opacity-[0.06] sm:h-40"
        aria-hidden="true"
      >
        <path
          d="M40 160V75L180 20L320 75V160H40Z"
          fill="#0F294A"
        />
        <rect x="65" y="88" width="18" height="72" fill="#FFFFFF" />
        <rect x="112" y="88" width="18" height="72" fill="#FFFFFF" />
        <rect x="159" y="88" width="18" height="72" fill="#FFFFFF" />
        <rect x="206" y="88" width="18" height="72" fill="#FFFFFF" />
        <rect x="253" y="88" width="18" height="72" fill="#FFFFFF" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div
            className={`lg:col-span-6 transition-all duration-700 ease-out ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <div className="group relative mx-auto max-w-[500px] pl-4 pt-4 sm:pl-6 sm:pt-6">
              <div
                className="absolute top-0 left-0 h-[72%] w-[62%] rounded-[28px] bg-gradient-to-br from-[#0A4A9E] via-[#05316E] to-[#011D47] shadow-[0_18px_40px_-12px_rgba(1,29,71,0.35)] transition-transform duration-500 group-hover:-translate-x-1 group-hover:-translate-y-1"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-[24px] border-[5px] border-white bg-slate-100 shadow-[0_22px_55px_-15px_rgba(1,31,75,0.22)]">
                <div className="relative aspect-[4/3.75] w-full overflow-hidden">
                  <Image
                    src={about.image}
                    alt={about.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 500px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </div>

              <div className="absolute top-9 left-0 z-20 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-gradient-to-br from-[#0C418A] to-[#021C44] shadow-[0_14px_30px_-6px_rgba(2,28,68,0.45)] transition-transform duration-500 group-hover:scale-105 sm:top-11 sm:h-[60px] sm:w-[60px]">
                <ChartBadgeIcon />
              </div>
            </div>
          </div>

          <div
            className={`lg:col-span-6 transition-all delay-150 duration-700 ease-out ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[3px] w-7 rounded-full bg-[#E5A93C]" />
              <span className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#0A2540]">
                {about.eyebrow}
              </span>
            </div>

            <h2 className="text-[32px] leading-[1.14] font-extrabold tracking-tight text-[#051B38] sm:text-[40px] lg:text-[44px]">
              <span className="block">{about.titleLine1}</span>
              <span className="block text-[#1266F1]">{about.titleHighlight}</span>
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-[1.75] text-slate-600 sm:text-[16px]">
              <p>
                {about.paragraph1Prefix}
                <strong className="font-semibold text-[#0A2540]">
                  {about.brandName}
                </strong>
                {about.paragraph1AfterBrand}
              </p>
              <p>{about.paragraph2}</p>
            </div>

            {showButton && (
              <div className="mt-8">
                <Link
                  href={about.buttonHref}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#0A3D82] to-[#032352] px-7 py-3.5 text-[14px] sm:text-[15px] font-semibold text-white shadow-[0_10px_26px_-6px_rgba(3,35,82,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#0C4899] hover:to-[#042B63] hover:shadow-[0_14px_30px_-6px_rgba(3,35,82,0.6)] active:translate-y-0"
                >
                  <span>{about.buttonText}</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
