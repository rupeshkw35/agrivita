"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type {
  ServiceBenefitIconName,
  ServiceCardItem,
  ServiceDetailSidebar,
} from "@/data/type";

function BenefitIcon({ name }: { name: ServiceBenefitIconName }) {
  switch (name) {
    case "chart":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 17l5-5 4 3 7-7M16 8h4v4M5 20v-2m5 2v-4m5 4v-3m5 3v-6" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7 3v5.5c0 4.6-3 8.6-7 9.5-4-.9-7-4.9-7-9.5V6l7-3Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="m9.5 12 1.75 1.75L15 10" />
        </svg>
      );
    case "users":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 19v-1.5a4 4 0 0 0-8 0V19m8 0H8m8 0h3.5v-1a3 3 0 0 0-3-3h-.5M8 19H4.5v-1a3 3 0 0 1 3-3H8m4-5a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
        </svg>
      );
    case "document":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M14 3v5h5M9.5 13h5M9.5 16.5h5" />
        </svg>
      );
  }
}

function SidebarContactIcon({ name }: { name: "phone" | "email" | "location" }) {
  switch (name) {
    case "phone":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
        </svg>
      );
    case "email":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
        </svg>
      );
    case "location":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
        </svg>
      );
  }
}

function ChevronRightIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m7.5 5 5 5-5 5" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.167 10h11.666m0 0L10.833 5m5 5-5 5" />
    </svg>
  );
}

export default function ServiceDetail({
  service,
  allServices,
  sidebar,
}: {
  service: ServiceCardItem;
  allServices: ServiceCardItem[];
  sidebar: ServiceDetailSidebar;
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
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const details = service.details;
  if (!details) return null;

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
            className={`lg:col-span-8 space-y-8 transition-all duration-700 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="group relative overflow-hidden rounded-[24px] border-[5px] border-white bg-slate-100 shadow-[0_22px_50px_-14px_rgba(1,31,75,0.2)]">
              <div className="relative aspect-[16/8.8] w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 820px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </div>

            <div className="rounded-[22px] border border-slate-100 bg-white p-6 shadow-[0_14px_38px_-14px_rgba(1,31,75,0.1)] sm:p-8">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[3px] w-7 rounded-full bg-[#F5B014]" />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#0A2540]">
                  {details.overviewEyebrow}
                </span>
              </div>

              <h2 className="text-[28px] leading-[1.15] font-extrabold tracking-tight text-[#051B38] sm:text-[36px]">
                <span className="block">{details.overviewTitleLine1}</span>
                <span className="block text-[#F5B014]">
                  {details.overviewTitleHighlight}
                </span>
              </h2>

              <div className="mt-5 space-y-4 text-[14.5px] leading-[1.75] text-slate-600 sm:text-[15px]">
                {details.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[3px] w-7 rounded-full bg-[#F5B014]" />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#0A2540]">
                  {details.benefitsEyebrow}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {details.benefits.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="group flex items-start gap-4 rounded-[20px] border border-slate-100 bg-white p-5 shadow-[0_12px_34px_-14px_rgba(1,31,75,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-[#BFD7FF] hover:shadow-[0_18px_42px_-14px_rgba(1,31,75,0.16)]"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF6DF] text-[#F5B014] transition-transform duration-300 group-hover:scale-105">
                      <BenefitIcon name={benefit.icon} />
                    </span>
                    <div>
                      <h3 className="text-[15.5px] font-bold text-[#051B38] transition-colors group-hover:text-[#1266F1]">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-slate-500">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside
            className={`lg:col-span-4 space-y-6 transition-all delay-150 duration-700 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="rounded-[22px] border border-slate-100 bg-white p-6 shadow-[0_14px_38px_-14px_rgba(1,31,75,0.1)]">
              <h3 className="text-[18px] font-bold text-[#051B38]">
                {sidebar.servicesListTitle}
              </h3>
              <span className="mt-2 block h-[2.5px] w-10 rounded-full bg-[#F5B014]" />

              <ul className="mt-5 space-y-1.5">
                {allServices.map((item) => {
                  const isActive = item.slug === service.slug;
                  return (
                    <li key={item.slug}>
                      <Link
                        href={item.href}
                        className={`group flex items-center justify-between rounded-xl px-4 py-3 text-[14px] transition-all duration-200 ${
                          isActive
                            ? "border-l-4 border-[#F5B014] bg-[#FFF6DF] font-bold text-[#051B38]"
                            : "font-medium text-slate-600 hover:bg-[#F3F8FF] hover:text-[#1266F1]"
                        }`}
                      >
                        <span>{item.title}</span>
                        <ChevronRightIcon />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#02245B] via-[#04347A] to-[#011B42] p-6 text-white shadow-[0_18px_44px_-12px_rgba(2,36,91,0.4)] sm:p-7">
              <div
                className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(245,176,20,0.25)_0%,rgba(2,36,91,0)_70%)]"
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="h-[2.5px] w-6 rounded-full bg-[#F5B014]" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-200">
                    {sidebar.ctaEyebrow}
                  </span>
                </div>

                <h3 className="text-[22px] leading-snug font-extrabold text-white">
                  {sidebar.ctaTitle}
                </h3>

                <p className="mt-3 text-[13.5px] leading-relaxed text-slate-200/90">
                  {sidebar.ctaDescription}
                </p>

                <Link
                  href={sidebar.ctaButtonHref}
                  className="group mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FFD043] to-[#F5B014] px-6 py-3 text-[14px] font-bold text-[#051B38] shadow-[0_8px_22px_-4px_rgba(245,176,20,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#FFC420] hover:to-[#E59E05]"
                >
                  <span>{sidebar.ctaButtonText}</span>
                  <ArrowRightIcon />
                </Link>
              </div>
            </div>

            <div className="rounded-[22px] border border-slate-100 bg-white p-6 shadow-[0_14px_38px_-14px_rgba(1,31,75,0.1)]">
              <h3 className="text-[18px] font-bold text-[#051B38]">
                {sidebar.assistanceTitle}
              </h3>
              <span className="mt-2 block h-[2.5px] w-10 rounded-full bg-[#F5B014]" />

              <div className="mt-5 space-y-4">
                {sidebar.assistanceItems.map((item) => {
                  const contentBlock = (
                    <div className="group flex items-start gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EDF4FF] text-[#051B38] transition-colors duration-200 group-hover:bg-[#1266F1] group-hover:text-white">
                        <SidebarContactIcon name={item.icon} />
                      </span>
                      <div>
                        <div className="text-[14px] font-bold text-[#051B38] transition-colors group-hover:text-[#1266F1]">
                          {item.title}
                        </div>
                        <div className="mt-0.5 text-[12px] text-slate-500">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>
                  );

                  return item.href ? (
                    <a key={item.title} href={item.href} className="block">
                      {contentBlock}
                    </a>
                  ) : (
                    <div key={item.title}>{contentBlock}</div>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
