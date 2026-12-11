"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const servicesPage =
  content.Agrivita.sections.ServicesPage.variants.AgrivitaServicesPage1;

function ArrowRightIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={className}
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

export default function ServicesGrid() {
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
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const dotIndices = Array.from({ length: 25 }, (_, index) => index);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#F3F8FF] via-[#F9FBFF] to-[#ECF3FF] py-14"
    >
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(191,219,254,0.45)_0%,rgba(255,255,255,0)_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -bottom-24 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle,rgba(191,219,254,0.45)_0%,rgba(255,255,255,0)_70%)]"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute top-10 right-8 hidden sm:grid grid-cols-5 gap-3 opacity-70"
        aria-hidden="true"
      >
        {dotIndices.map((dot) => (
          <span key={dot} className="h-1.5 w-1.5 rounded-full bg-[#93C5FD]" />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6">
        <div
          className={`flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between transition-all duration-700 ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <div className="max-w-[440px]">
            <div className="mb-3.5 flex items-center gap-3">
              <span className="h-[3px] w-7 rounded-full bg-[#E5A93C]" />
              <span className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#0A2540]">
                {servicesPage.eyebrow}
              </span>
            </div>

            <h2 className="text-[32px] leading-[1.12] font-extrabold tracking-tight text-[#051B38] sm:text-[40px] lg:text-[44px]">
              <span className="block">{servicesPage.titleLine1}</span>
              <span className="block text-[#1266F1]">
                {servicesPage.titleHighlight}
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:gap-8">
            <p className="max-w-[430px] text-[14px] leading-[1.7] text-slate-600 sm:text-[15px]">
              {servicesPage.description}
            </p>

            <Link
              href={servicesPage.buttonHref}
              className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#1A73E8] to-[#0D5BD9] px-7 py-3.5 text-[14px] font-semibold text-white shadow-[0_8px_22px_-4px_rgba(26,115,232,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#1669D8] hover:to-[#0A4EC2] hover:shadow-[0_12px_26px_-4px_rgba(26,115,232,0.68)] active:translate-y-0"
            >
              <span>{servicesPage.buttonText}</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicesPage.items.map((item, index) => (
            <article
              key={item.title}
              style={{ transitionDelay: `${(index % 4) * 90}ms` }}
              className={`group flex flex-col rounded-[22px] border border-slate-100/90 bg-white p-4 shadow-[0_12px_36px_-12px_rgba(1,31,75,0.1)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#BFD7FF] hover:shadow-[0_22px_48px_-14px_rgba(1,31,75,0.18)] ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-slate-100">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col px-1 pt-5 pb-1">
                <h3 className="text-[18px] font-bold tracking-tight text-[#051B38] transition-colors duration-200 group-hover:text-[#1266F1]">
                  {item.title}
                </h3>

                <span className="mt-2.5 block h-[2.5px] w-10 rounded-full bg-[#E5A93C] transition-all duration-300 group-hover:w-14" />

                <p className="mt-3.5 flex-1 text-[13.5px] leading-[1.65] text-slate-600">
                  {item.description}
                </p>

                <div className="mt-5 pt-1">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-3 rounded-full border border-[#D4E4FF] bg-[#EDF4FF] py-1.5 pr-1.5 pl-5 text-[13.5px] font-semibold text-[#051B38] transition-all duration-300 hover:border-[#BFD7FF] hover:bg-[#DFECFF]"
                  >
                    <span>{item.buttonText}</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-[#1A73E8] to-[#0D5BD9] text-white shadow-[0_4px_12px_-2px_rgba(26,115,232,0.5)] transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
