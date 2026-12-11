"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { BlogCardItem } from "@/data/type";

function CalendarIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.7} className="h-4 w-4 text-[#F5B014]" aria-hidden="true">
      <rect x="3" y="4" width="14" height="13" rx="2" />
      <path strokeLinecap="round" d="M6.5 2.5v3m7-3v3M3 8h14" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.7} className="h-4 w-4 text-[#F5B014]" aria-hidden="true">
      <circle cx="10" cy="6.5" r="3" />
      <path strokeLinecap="round" d="M4.5 16.5a5.5 5.5 0 0 1 11 0" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.7} className="h-4 w-4 text-[#F5B014]" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5.5A1.5 1.5 0 0 1 4.5 4h3.3l1.5 1.75H15.5A1.5 1.5 0 0 1 17 7.25v7.25A1.5 1.5 0 0 1 15.5 16h-11A1.5 1.5 0 0 1 3 14.5v-9Z" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={1.7} className="h-4 w-4 text-[#F5B014]" aria-hidden="true">
      <circle cx="10" cy="10" r="7" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6.5V10l2.5 1.5" />
    </svg>
  );
}

export default function BlogDetail({
  blog,
  recentBlogs,
}: {
  blog: BlogCardItem;
  recentBlogs: BlogCardItem[];
}) {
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
      { threshold: 0.06 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const details = blog.details;
  if (!details) return null;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-x-clip bg-gradient-to-br from-[#F4F8FF] via-[#F9FBFF] to-[#ECF3FF] py-14"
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
          <article
            className={`lg:col-span-8 space-y-7 transition-all duration-700 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="group relative overflow-hidden rounded-[24px] border-[5px] border-white bg-slate-100 shadow-[0_22px_50px_-14px_rgba(1,31,75,0.2)]">
              <div className="relative aspect-[16/8.6] w-full overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 820px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="rounded-[22px] border border-slate-100 bg-white p-6 shadow-[0_14px_38px_-14px_rgba(1,31,75,0.1)] sm:p-8">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 border-b border-slate-100 pb-4 text-[13px] font-medium text-slate-600">
                <span className="inline-flex items-center gap-2">
                  <CalendarIcon />
                  <span>{details.fullDate}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <UserIcon />
                  <span>{details.author}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <FolderIcon />
                  <span>{details.categoryLabel}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <ClockIcon />
                  <span>{details.readTime}</span>
                </span>
              </div>

              <h2 className="mt-6 text-[28px] leading-[1.15] font-extrabold tracking-tight text-[#051B38] sm:text-[36px] lg:text-[40px]">
                <span className="block">{details.titleLine1}</span>
                <span className="block text-[#F5B014]">
                  {details.titleHighlight}
                </span>
              </h2>

              <p className="mt-5 text-[15px] leading-[1.8] text-slate-600">
                {details.intro}
              </p>

              <div className="mt-8 space-y-5">
                {details.points.map((point) => (
                  <div
                    key={point.number}
                    className="group flex items-start gap-4 rounded-[18px] border border-slate-100 bg-[#F9FBFF] p-5 transition-all duration-300 hover:border-[#BFD7FF] hover:bg-white hover:shadow-[0_12px_30px_-12px_rgba(1,31,75,0.12)]"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFF4D6] text-[14px] font-extrabold text-[#B77900] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#F5B014] group-hover:text-[#051B38]">
                      {point.number}
                    </span>
                    <div>
                      <h3 className="text-[16.5px] font-bold text-[#051B38] transition-colors group-hover:text-[#1266F1]">
                        {point.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-[1.7] text-slate-600">
                        {point.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[18px] border-l-4 border-[#F5B014] bg-[#F3F8FF] p-6">
                <h3 className="text-[19px] font-bold text-[#051B38]">
                  {details.conclusionTitle}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.75] text-slate-600">
                  {details.conclusionText}
                </p>
              </div>
            </div>
          </article>

          <aside
            className={`lg:col-span-4 lg:sticky lg:top-24 lg:self-start space-y-6 transition-all delay-150 duration-700 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="rounded-[22px] border border-slate-100 bg-white p-6 shadow-[0_14px_38px_-14px_rgba(1,31,75,0.1)]">
              <h3 className="text-[18px] font-bold text-[#051B38]">
                {blog.category}
              </h3>
              <span className="mt-2 block h-[2.5px] w-10 rounded-full bg-[#F5B014]" />

              <div className="mt-5 space-y-4">
                {recentBlogs.map((item) => (
                  <Link
                    key={item.slug}
                    href={item.href}
                    className="group flex items-center gap-3.5 rounded-xl p-2 transition-colors hover:bg-[#F3F8FF]"
                  >
                    <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="80px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-semibold text-[#F5B014]">
                        {item.day} {item.monthYear}
                      </div>
                      <h4 className="mt-0.5 line-clamp-2 text-[13.5px] font-bold leading-snug text-[#051B38] transition-colors group-hover:text-[#1266F1]">
                        {item.title}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
