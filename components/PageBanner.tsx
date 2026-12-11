"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { PageBannerVariant } from "@/data/type";

export default function PageBanner({ data }: { data: PageBannerVariant }) {
  return (
    <section className="relative overflow-hidden bg-[#011B42] pt-36 pb-16 sm:pt-44 sm:pb-20 lg:pt-48 lg:pb-24">
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={data.backgroundImage}
          alt={data.backgroundAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-25"
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#01193D]/95 via-[#032659]/88 to-[#063A82]/82"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(22,119,255,0.28)_0%,rgba(1,25,61,0)_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 -bottom-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(245,176,20,0.16)_0%,rgba(1,25,61,0)_70%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 text-center sm:px-6">
        <div className="animate-hero-fade-up animate-hero-delay-1 inline-flex flex-col items-center">
          <h1 className="text-[32px] leading-tight font-extrabold uppercase tracking-[0.06em] text-white sm:text-[44px] lg:text-[50px]">
            {data.title}
          </h1>

          <nav
            aria-label="Breadcrumb"
            className="mt-4 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-slate-200 backdrop-blur-md sm:text-[13px]"
          >
            <Link
              href={data.homeHref}
              className="transition-colors duration-200 hover:text-[#F5B014]"
            >
              {data.homeLabel}
            </Link>
            <span className="h-[2px] w-4 rounded-full bg-[#F5B014]" aria-hidden="true" />
            <span className="text-white">{data.currentLabel}</span>
          </nav>
        </div>
      </div>
    </section>
  );
}
