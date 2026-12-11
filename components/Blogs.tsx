"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const blogs = content.Agrivita.sections.Blogs.variants.AgrivitaBlogs1;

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

export default function Blogs() {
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
      { threshold: 0.12 }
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
        className="pointer-events-none absolute -top-20 right-10 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(219,234,254,0.65)_0%,rgba(255,255,255,0)_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-0 -bottom-24 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(191,219,254,0.55)_0%,rgba(255,255,255,0)_70%)]"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 320 120"
        fill="none"
        className="pointer-events-none absolute bottom-0 left-0 w-[190px] sm:w-[260px]"
        aria-hidden="true"
      >
        <path
          d="M0 14C78 24 148 68 195 120H0V14Z"
          fill="url(#blogsLeftWave)"
        />
        <defs>
          <linearGradient
            id="blogsLeftWave"
            x1="0"
            y1="14"
            x2="195"
            y2="120"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1677FF" />
            <stop offset="1" stopColor="#043B94" />
          </linearGradient>
        </defs>
      </svg>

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
          className={`flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between transition-all duration-700 ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <div>
            <div className="mb-3.5 flex items-center gap-3">
              <span className="h-[3px] w-7 rounded-full bg-[#F5B014]" />
              <span className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#0A2540]">
                {blogs.eyebrow}
              </span>
            </div>

            <h2 className="text-[32px] leading-[1.12] font-extrabold tracking-tight text-[#051B38] sm:text-[40px] lg:text-[44px]">
              <span className="block">{blogs.titleLine1}</span>
              <span className="block">
                <span>{blogs.titleLine2Prefix}</span>
                <span className="text-[#F5B014]">{blogs.titleHighlight}</span>
              </span>
            </h2>
          </div>

          <div>
            <Link
              href={blogs.buttonHref}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FFD043] to-[#F5B014] px-7 py-3.5 text-[14px] font-bold text-[#051B38] shadow-[0_8px_22px_-4px_rgba(245,176,20,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#FFC420] hover:to-[#E59E05] hover:shadow-[0_12px_26px_-4px_rgba(245,176,20,0.68)] active:translate-y-0"
            >
              <span>{blogs.buttonText}</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {blogs.items.map((item, index) => (
            <article
              key={item.title}
              style={{ transitionDelay: `${index * 100}ms` }}
              className={`group flex flex-col overflow-hidden rounded-[20px] border border-slate-100 bg-white shadow-[0_14px_38px_-14px_rgba(1,31,75,0.12)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:shadow-[0_22px_48px_-14px_rgba(1,31,75,0.2)] ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <div className="relative">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="absolute -bottom-5 left-5 z-10 min-w-[66px] rounded-[12px] bg-gradient-to-b from-[#FFD44D] to-[#F5B014] px-3 py-2 text-center shadow-[0_8px_18px_-4px_rgba(245,176,20,0.5)]">
                  <div className="text-[19px] leading-none font-extrabold text-[#051B38]">
                    {item.day}
                  </div>
                  <div className="mt-0.5 text-[10.5px] font-semibold text-[#051B38]/90">
                    {item.monthYear}
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col px-5 pt-8 pb-5">
                <div className="flex items-center gap-2">
                  <span className="h-[2px] w-3.5 rounded-full bg-[#F5B014]" />
                  <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#0A2540]">
                    {item.category}
                  </span>
                </div>

                <h3 className="mt-2.5 text-[17px] leading-[1.32] font-bold text-[#051B38] transition-colors duration-200 group-hover:text-[#1266F1]">
                  {item.title}
                </h3>

                <p className="mt-2.5 flex-1 text-[13px] leading-[1.6] text-slate-600">
                  {item.description}
                </p>

                <div className="mt-5 pt-1">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-3 text-[13.5px] font-bold text-[#051B38] transition-colors duration-200 hover:text-[#1266F1]"
                  >
                    <span className="border-b-2 border-[#051B38]/80 pb-0.5 transition-colors duration-200 group-hover:border-[#1266F1]">
                      {item.buttonText}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#FFD44D] to-[#F5B014] text-[#051B38] shadow-[0_4px_12px_-2px_rgba(245,176,20,0.45)] transition-transform duration-300 group-hover:translate-x-1">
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
