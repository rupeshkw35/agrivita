"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const team = content.Agrivita.sections.Team.variants.AgrivitaTeam1;

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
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

export default function Team() {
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
          <div className="max-w-[680px]">
            <div className="mb-3.5 flex items-center gap-3">
              <span className="h-[3px] w-7 rounded-full bg-[#F5B014]" />
              <span className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#0A2540]">
                {team.eyebrow}
              </span>
            </div>

            <h2 className="text-[28px] leading-[1.14] font-extrabold tracking-tight text-[#051B38] sm:text-[36px] lg:text-[42px]">
              <span className="block sm:whitespace-nowrap">{team.titleLine1}</span>
              <span className="block text-[#F5B014] sm:whitespace-nowrap">
                {team.titleHighlight}
              </span>
            </h2>
          </div>

          <p className="max-w-[460px] border-l-2 border-[#F5B014] pl-4 text-[14px] leading-[1.7] text-slate-600 sm:text-[15px]">
            {team.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.items.map((member, index) => (
            <Link
              key={`${member.name}-${index}`}
              href={member.href}
              style={{ transitionDelay: `${(index % 4) * 90}ms` }}
              className={`group flex flex-col rounded-[22px] border border-slate-100 bg-white p-3.5 shadow-[0_14px_38px_-14px_rgba(1,31,75,0.12)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#BFD7FF] hover:shadow-[0_22px_48px_-14px_rgba(1,31,75,0.2)] ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
            >
              <div className="relative aspect-[4/3.5] w-full overflow-hidden rounded-[16px] bg-slate-100">
                <Image
                  src={member.image}
                  alt={member.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#011F4B]/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </div>

              <div className="flex items-center justify-between gap-3 px-1.5 pt-4 pb-1">
                <div className="min-w-0">
                  <h3 className="truncate text-[16px] font-bold text-[#051B38] transition-colors duration-200 group-hover:text-[#1266F1]">
                    {member.name}
                  </h3>
                  <span className="my-1.5 block h-[2px] w-7 rounded-full bg-[#F5B014] transition-all duration-300 group-hover:w-11" />
                  <p className="truncate text-[12.5px] font-medium text-slate-500">
                    {member.role}
                  </p>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#D4E4FF] bg-[#EDF4FF] text-[#1266F1] transition-all duration-300 group-hover:border-transparent group-hover:bg-gradient-to-r group-hover:from-[#1A73E8] group-hover:to-[#0D5BD9] group-hover:text-white group-hover:shadow-[0_6px_16px_-4px_rgba(26,115,232,0.55)]">
                  <ArrowRightIcon />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
