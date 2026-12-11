"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent, ProcessStatIcon } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const processData = content.Agrivita.sections.Process.variants.AgrivitaProcess1;

function StatIcon({ name }: { name: ProcessStatIcon }) {
  switch (name) {
    case "clients":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          className="h-11 w-11 text-[#F5B014]"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16 19v-1.5a4 4 0 0 0-8 0V19m8 0H8m8 0h3.5v-1a3 3 0 0 0-3-3h-.5M8 19H4.5v-1a3 3 0 0 1 3-3H8m4-5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm5.5 1.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Zm-11 0a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z"
          />
        </svg>
      );
    case "experience":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          className="h-11 w-11 text-[#F5B014]"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8.5 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM4.5 19.5v-1.25A3.75 3.75 0 0 1 8.25 14.5h.5a3.75 3.75 0 0 1 3.75 3.75v1.25h-8Z"
          />
          <rect x="13" y="4.5" width="7.5" height="9" rx="1.5" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 11.5v-2m1.75 2V8m1.75 3.5V9.5"
          />
        </svg>
      );
    case "assets":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.7}
          className="h-11 w-11 text-[#F5B014]"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 11.5 10.5 6l3 2.5L19.5 4m0 0h-3.5m3.5 0v3.5"
          />
          <ellipse cx="6.5" cy="14.5" rx="2.5" ry="1.2" />
          <path d="M4 14.5v3c0 .66 1.12 1.2 2.5 1.2s2.5-.54 2.5-1.2v-3" />
          <path strokeLinecap="round" d="M12 18.7v-4.5m3.5 4.5v-6m3.5 6v-8" />
        </svg>
      );
  }
}

function AnimatedStatValue({
  value,
  active,
}: {
  value: string;
  active: boolean;
}) {
  const match = value.match(/^([^\d]*)([\d,]+)(.*)$/);
  const hasMatch = Boolean(match);
  const prefix = match ? match[1] : "";
  const rawNumber = match ? match[2].replace(/,/g, "") : "0";
  const target = parseInt(rawNumber, 10) || 0;
  const suffix = match ? match[3] : "";
  const useComma = match ? match[2].includes(",") : false;

  const [displayValue, setDisplayValue] = useState(0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (!active || !hasMatch || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    let frameId = 0;
    const duration = 1400;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, hasMatch, target]);

  if (!hasMatch) {
    return <span>{value}</span>;
  }

  const formatted = useComma
    ? displayValue.toLocaleString("en-US")
    : String(displayValue);

  return (
    <span>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [statsVisible, setStatsVisible] = useState(false);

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
      { threshold: 0.14 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const statsEl = statsRef.current;
    if (!statsEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.unobserve(statsEl);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(statsEl);
    return () => observer.disconnect();
  }, []);

  const dotIndices = Array.from({ length: 20 }, (_, index) => index);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-14"
    >
      <div
        className="pointer-events-none absolute -top-20 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(219,234,254,0.55)_0%,rgba(255,255,255,0)_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(219,234,254,0.45)_0%,rgba(255,255,255,0)_70%)]"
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
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div
            className={`lg:col-span-6 transition-all duration-700 ease-out ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <div className="group relative mx-auto max-w-[540px] py-4 pl-3 sm:pl-4">
              <div
                className="absolute top-0 left-0 h-24 w-[48%] rounded-t-[26px] bg-gradient-to-r from-[#04367A] to-[#0A53AD] transition-transform duration-500 group-hover:-translate-y-1"
                aria-hidden="true"
              />
              <div
                className="absolute bottom-0 left-0 h-24 w-[42%] rounded-b-[26px] bg-gradient-to-r from-[#022659] to-[#064594] transition-transform duration-500 group-hover:translate-y-1"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-[22px] border-[5px] border-white bg-slate-100 shadow-[0_22px_50px_-14px_rgba(1,31,75,0.24)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={processData.image}
                    alt={processData.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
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
            <div className="mb-3.5 flex items-center gap-3">
              <span className="h-[3px] w-7 rounded-full bg-[#F5B014]" />
              <span className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#0A2540]">
                {processData.eyebrow}
              </span>
            </div>

            <h2 className="text-[32px] leading-[1.14] font-extrabold tracking-tight text-[#051B38] sm:text-[40px] lg:text-[44px]">
              <span className="block">{processData.titleLine1}</span>
              <span className="block text-[#F5B014]">
                {processData.titleHighlight}
              </span>
            </h2>

            <p className="mt-4 max-w-[540px] text-[14px] leading-[1.7] text-slate-600 sm:text-[15px]">
              {processData.description}
            </p>

            <div className="relative mt-8">
              <div
                className="pointer-events-none absolute top-[22px] right-[12%] left-[12%] hidden h-[2px] bg-[#F5B014]/55 lg:block"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
                {processData.steps.map((step, index) => (
                  <div
                    key={step.number}
                    style={{ transitionDelay: `${200 + index * 90}ms` }}
                    className={`group flex flex-col items-start lg:items-center lg:text-center transition-all duration-500 ease-out ${
                      isVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-6 opacity-0"
                    }`}
                  >
                    <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#063E8C] to-[#011D47] text-[14px] font-bold text-white shadow-[0_8px_20px_-4px_rgba(1,29,71,0.45)] ring-4 ring-white transition-transform duration-300 group-hover:scale-110">
                      {step.number}
                    </div>

                    <h3 className="mt-3.5 text-[14.5px] leading-snug font-bold text-[#051B38] transition-colors duration-200 group-hover:text-[#1266F1]">
                      {step.title}
                    </h3>

                    <p className="mt-1.5 text-[12.5px] leading-[1.6] text-slate-500">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          ref={statsRef}
          className={`relative mt-14 overflow-hidden rounded-[22px] bg-gradient-to-r from-[#02245B] via-[#043782] to-[#02245B] px-6 py-7 shadow-[0_18px_46px_-12px_rgba(2,36,91,0.42)] sm:px-10 sm:py-8 lg:mt-16 transition-all delay-300 duration-700 ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          }`}
        >
          <svg
            viewBox="0 0 240 120"
            fill="none"
            className="pointer-events-none absolute top-0 left-0 h-full w-auto opacity-30"
            aria-hidden="true"
          >
            <path
              d="M0 0H150C110 45 95 75 130 120H0V0Z"
              fill="#0A4DA6"
            />
          </svg>
          <svg
            viewBox="0 0 240 120"
            fill="none"
            className="pointer-events-none absolute top-0 right-0 h-full w-auto opacity-30"
            aria-hidden="true"
          >
            <path
              d="M240 0H90C130 45 145 75 110 120H240V0Z"
              fill="#0A4DA6"
            />
          </svg>

          <div className="relative z-10 grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/25">
            {processData.stats.map((stat) => (
              <div
                key={stat.label}
                className="group flex items-center justify-start gap-4 md:justify-center md:px-6"
              >
                <div className="shrink-0 transition-transform duration-300 group-hover:scale-110">
                  <StatIcon name={stat.icon} />
                </div>
                <div>
                  <div className="text-[28px] leading-tight font-extrabold tracking-tight text-white sm:text-[34px]">
                    <AnimatedStatValue value={stat.value} active={statsVisible} />
                  </div>
                  <div className="mt-0.5 text-[13.5px] font-medium text-white/85 sm:text-[14px]">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
