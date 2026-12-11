"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const faqData = content.Agrivita.sections.FAQ.variants.AgrivitaFAQ1;

function ChevronDownIcon({ rotated }: { rotated: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
        rotated ? "rotate-180 text-[#1266F1]" : "text-slate-500"
      }`}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 7.5 10 12l4.5-4.5" />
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
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.167 10h11.666m0 0L10.833 5m5 5-5 5" />
    </svg>
  );
}

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div
            className={`lg:col-span-4 transition-all duration-700 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="mb-3.5 flex items-center gap-3">
              <span className="h-[3px] w-7 rounded-full bg-[#F5B014]" />
              <span className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#0A2540]">
                {faqData.eyebrow}
              </span>
            </div>

            <h2 className="text-[30px] leading-[1.14] font-extrabold tracking-tight text-[#051B38] sm:text-[38px]">
              <span className="block">{faqData.titleLine1}</span>
              <span className="block text-[#F5B014]">
                {faqData.titleHighlight}
              </span>
            </h2>

            <p className="mt-4 text-[14.5px] leading-[1.7] text-slate-600">
              {faqData.description}
            </p>

            <div className="mt-8 rounded-[22px] bg-gradient-to-br from-[#02245B] via-[#04347A] to-[#011B42] p-6 text-white shadow-[0_18px_44px_-12px_rgba(2,36,91,0.38)]">
              <h3 className="text-[20px] font-bold text-white">
                {faqData.helpTitle}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-slate-200/90">
                {faqData.helpDescription}
              </p>
              <Link
                href={faqData.helpButtonHref}
                className="group mt-5 inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FFD043] to-[#F5B014] px-6 py-3 text-[13.5px] font-bold text-[#051B38] shadow-[0_8px_22px_-4px_rgba(245,176,20,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#FFC420] hover:to-[#E59E05]"
              >
                <span>{faqData.helpButtonText}</span>
                <ArrowRightIcon />
              </Link>
            </div>
          </div>

          <div
            className={`lg:col-span-8 space-y-4 transition-all delay-150 duration-700 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            {faqData.items.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.question}
                  className={`rounded-[20px] border bg-white transition-all duration-300 ${
                    isOpen
                      ? "border-[#BFD7FF] shadow-[0_16px_40px_-14px_rgba(1,31,75,0.14)]"
                      : "border-slate-100 shadow-[0_10px_30px_-14px_rgba(1,31,75,0.08)] hover:border-[#D4E4FF]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-[15.5px] font-bold text-[#051B38] sm:text-[16.5px]">
                      {item.question}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3F8FF]">
                      <ChevronDownIcon rotated={isOpen} />
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="border-t border-slate-100 px-6 pt-3.5 pb-5 text-[14px] leading-[1.75] text-slate-600 sm:text-[14.5px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
