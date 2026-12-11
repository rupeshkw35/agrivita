"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const testimonialsPage =
  content.Agrivita.sections.TestimonialsPage.variants.AgrivitaTestimonialsPage1;

function QuoteIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-6 w-6 text-[#93C5FD]"
      aria-hidden="true"
    >
      <path d="M9.5 6C6.462 6 4 8.462 4 11.5v5.25C4 17.44 4.56 18 5.25 18h3.5c.69 0 1.25-.56 1.25-1.25v-3.5c0-.69-.56-1.25-1.25-1.25H6.5v-.5a3 3 0 0 1 3-3V6Zm9 0c-3.038 0-5.5 2.462-5.5 5.5v5.25c0 .69.56 1.25 1.25 1.25h3.5c.69 0 1.25-.56 1.25-1.25v-3.5c0-.69-.56-1.25-1.25-1.25H15.5v-.5a3 3 0 0 1 3-3V6Z" />
    </svg>
  );
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      className={`h-4 w-4 ${filled ? "text-[#F5B014]" : "text-slate-200"}`}
      aria-hidden="true"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.176 3.619a1 1 0 0 0 .95.69h3.805c.969 0 1.371 1.24.588 1.81l-3.078 2.236a1 1 0 0 0-.364 1.118l1.176 3.619c.3.921-.755 1.688-1.539 1.118l-3.078-2.236a1 1 0 0 0-1.176 0l-3.078 2.236c-.784.57-1.838-.197-1.539-1.118l1.176-3.619a1 1 0 0 0-.364-1.118L2.53 9.046c-.783-.57-.38-1.81.588-1.81h3.805a1 1 0 0 0 .95-.69l1.176-3.619Z" />
    </svg>
  );
}

export default function TestimonialsGrid() {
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
  const starIndices = [0, 1, 2, 3, 4];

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
                {testimonialsPage.eyebrow}
              </span>
            </div>

            <h2 className="text-[28px] leading-[1.14] font-extrabold tracking-tight text-[#051B38] sm:text-[36px] lg:text-[42px]">
              <span className="block sm:whitespace-nowrap">
                {testimonialsPage.titleLine1}
              </span>
              <span className="block text-[#F5B014] sm:whitespace-nowrap">
                {testimonialsPage.titleHighlight}
              </span>
            </h2>
          </div>

          <p className="max-w-[460px] border-l-2 border-[#F5B014] pl-4 text-[14px] leading-[1.7] text-slate-600 sm:text-[15px]">
            {testimonialsPage.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonialsPage.items.map((item, index) => (
            <article
              key={`${item.name}-${index}`}
              style={{ transitionDelay: `${(index % 3) * 90}ms` }}
              className={`group flex flex-col justify-between rounded-[22px] border border-slate-100 bg-white p-6 shadow-[0_14px_38px_-14px_rgba(1,31,75,0.1)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#BFD7FF] hover:shadow-[0_22px_48px_-14px_rgba(1,31,75,0.18)] sm:p-7 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <QuoteIcon />
                  <div className="flex items-center gap-1">
                    {starIndices.map((star) => (
                      <StarIcon key={star} filled={star < item.rating} />
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-[14px] leading-[1.7] text-slate-600">
                  {item.quote}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-4 border-t border-slate-100 pt-4">
                <div className="relative shrink-0">
                  <div
                    className="absolute -inset-0.5 rounded-full bg-gradient-to-b from-[#F5B014] via-[#F5B014]/60 to-transparent opacity-90"
                    aria-hidden="true"
                  />
                  <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-white bg-slate-100 sm:h-14 sm:w-14">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="56px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-[15px] font-bold text-[#051B38] transition-colors duration-200 group-hover:text-[#1266F1]">
                    {item.name}
                  </h3>
                  <p className="truncate text-[12.5px] font-medium text-slate-500">
                    {item.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
