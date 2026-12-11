"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const partners = content.Agrivita.sections.Partners.variants.AgrivitaPartners1;

export default function Partners() {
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
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const dotIndices = Array.from({ length: 20 }, (_, index) => index);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#F4F8FF] via-[#F9FBFF] to-[#ECF3FF] py-14"
    >
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(191,219,254,0.45)_0%,rgba(255,255,255,0)_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -bottom-24 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(191,219,254,0.45)_0%,rgba(255,255,255,0)_70%)]"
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
          <div className="max-w-[660px]">
            <div className="mb-3.5 flex items-center gap-3">
              <span className="h-[3px] w-7 rounded-full bg-[#F5B014]" />
              <span className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#0A2540]">
                {partners.eyebrow}
              </span>
            </div>

            <h2 className="text-[28px] leading-[1.14] font-extrabold tracking-tight text-[#051B38] sm:text-[36px] lg:text-[42px]">
              <span className="block sm:whitespace-nowrap">
                {partners.titleLine1}
              </span>
              <span className="block text-[#F5B014] sm:whitespace-nowrap">
                {partners.titleHighlight}
              </span>
            </h2>
          </div>

          <p className="max-w-[460px] border-l-2 border-[#F5B014] pl-4 text-[14px] leading-[1.7] text-slate-600 sm:text-[15px]">
            {partners.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {partners.items.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              style={{ transitionDelay: `${(index % 4) * 80}ms` }}
              className={`group relative flex h-28 flex-col items-center justify-center overflow-hidden rounded-[20px] border border-slate-100 bg-white p-6 shadow-[0_12px_34px_-14px_rgba(1,31,75,0.1)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#BFD7FF] hover:shadow-[0_20px_44px_-14px_rgba(1,31,75,0.18)] sm:h-32 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <div className="relative h-14 w-full sm:h-16">
                <Image
                  src={partner.image}
                  alt={partner.imageAlt}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 240px"
                  className="object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>

              <span
                className="absolute bottom-0 left-1/2 h-[3px] w-0 -translate-x-1/2 rounded-t-full bg-[#F5B014] transition-all duration-300 group-hover:w-16"
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
