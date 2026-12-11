"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const contact = content.Agrivita.sections.Contact.variants.AgrivitaContact1;

function InfoIcon({ name }: { name: "phone" | "email" | "location" }) {
  switch (name) {
    case "phone":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
          <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
        </svg>
      );
    case "email":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
          <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
        </svg>
      );
    case "location":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
        </svg>
      );
  }
}

function ClockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 10.41 3.29 1.9-.75 1.3-4.04-2.33V7h1.5v5.41Z" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5 text-[#051B38]" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M10 2a4 4 0 0 0-4 4v2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-1V6a4 4 0 0 0-4-4Zm2 6V6a2 2 0 1 0-4 0v2h4Z"
        clipRule="evenodd"
      />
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

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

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
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          <div
            className={`lg:col-span-6 transition-all duration-700 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="mb-3.5 flex items-center gap-3">
              <span className="h-[3px] w-7 rounded-full bg-[#F5B014]" />
              <span className="text-[12px] font-bold uppercase tracking-[0.22em] text-[#0A2540]">
                {contact.eyebrow}
              </span>
            </div>

            <h2 className="text-[32px] leading-[1.14] font-extrabold tracking-tight text-[#051B38] sm:text-[40px] lg:text-[44px]">
              <span className="block">{contact.titleLine1}</span>
              <span className="block text-[#F5B014]">
                {contact.titleHighlight}
              </span>
            </h2>

            <p className="mt-4 max-w-[520px] text-[14.5px] leading-[1.75] text-slate-600 sm:text-[15px]">
              {contact.description}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {contact.infoCards.map((card) => {
                const body = (
                  <div className="group flex h-full flex-col rounded-[20px] border border-slate-100 bg-white p-5 shadow-[0_12px_34px_-14px_rgba(1,31,75,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-[#BFD7FF] hover:shadow-[0_18px_40px_-14px_rgba(1,31,75,0.16)]">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FFF4D6] text-[#F5B014] transition-transform duration-300 group-hover:scale-105">
                      <InfoIcon name={card.icon} />
                    </span>
                    <h3 className="mt-4 text-[14px] font-bold text-[#051B38]">
                      {card.title}
                    </h3>
                    <div className="mt-1 break-words text-[13px] font-semibold text-[#1266F1]">
                      {card.value}
                    </div>
                    <p className="mt-1 text-[11.5px] text-slate-500">
                      {card.subtitle}
                    </p>
                  </div>
                );

                return card.href ? (
                  <a key={card.title} href={card.href} className="block h-full">
                    {body}
                  </a>
                ) : (
                  <div key={card.title} className="h-full">
                    {body}
                  </div>
                );
              })}
            </div>
          </div>

          <div
            className={`lg:col-span-6 transition-all delay-150 duration-700 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_18px_46px_-14px_rgba(1,31,75,0.14)] sm:p-8">
              <h3 className="text-[22px] font-extrabold text-[#051B38]">
                {contact.form.title}
              </h3>
              <p className="mt-1 text-[13.5px] text-slate-500">
                {contact.form.subtitle}
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    placeholder={contact.form.namePlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-[14px] text-[#051B38] placeholder:text-slate-400 focus:border-[#1266F1] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    placeholder={contact.form.emailPlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-[14px] text-[#051B38] placeholder:text-slate-400 focus:border-[#1266F1] focus:bg-white focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    placeholder={contact.form.phonePlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-[14px] text-[#051B38] placeholder:text-slate-400 focus:border-[#1266F1] focus:bg-white focus:outline-none"
                  />
                  <select
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-[14px] text-[#051B38] focus:border-[#1266F1] focus:bg-white focus:outline-none"
                  >
                    <option value="" disabled>
                      {contact.form.servicePlaceholder}
                    </option>
                    {contact.form.serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <textarea
                  rows={4}
                  required
                  placeholder={contact.form.messagePlaceholder}
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-[14px] text-[#051B38] placeholder:text-slate-400 focus:border-[#1266F1] focus:bg-white focus:outline-none"
                />

                <label className="flex items-center gap-2.5 text-[13px] text-slate-600">
                  <input
                    type="checkbox"
                    required
                    className="h-4 w-4 rounded border-slate-300 text-[#1266F1] focus:ring-[#1266F1]"
                  />
                  <span>{contact.form.consentLabel}</span>
                </label>

                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FFD043] to-[#F5B014] px-6 py-3.5 text-[14.5px] font-bold text-[#051B38] shadow-[0_8px_22px_-4px_rgba(245,176,20,0.48)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#FFC420] hover:to-[#E59E05]"
                >
                  <span>{contact.form.submitText}</span>
                  <ArrowRightIcon />
                </button>

                {submitted && (
                  <p className="rounded-xl bg-emerald-50 px-4 py-2.5 text-center text-[13px] font-semibold text-emerald-700">
                    {contact.form.successMessage}
                  </p>
                )}

                <div className="flex items-center justify-center gap-2 pt-1 text-[12px] text-slate-500">
                  <LockIcon />
                  <span>{contact.form.securityNote}</span>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 transition-all delay-200 duration-700 ease-out ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          <div className="overflow-hidden rounded-[22px] border-[5px] border-white bg-slate-100 shadow-[0_18px_44px_-12px_rgba(1,31,75,0.16)] lg:col-span-6">
            <iframe
              src={contact.office.mapEmbedUrl}
              title={contact.office.mapTitle}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[280px] w-full border-0 sm:h-[320px]"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 rounded-[22px] border border-slate-100 bg-white p-6 shadow-[0_14px_38px_-14px_rgba(1,31,75,0.1)] sm:grid-cols-12 lg:col-span-6">
            <div className="flex flex-col justify-center sm:col-span-7">
              <h3 className="text-[20px] font-bold text-[#051B38]">
                {contact.office.title}
              </h3>
              <span className="mt-2 block h-[2.5px] w-10 rounded-full bg-[#F5B014]" />

              <div className="mt-4 flex items-start gap-3">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FFF4D6] text-[#F5B014]">
                  <InfoIcon name="location" />
                </span>
                <div>
                  <div className="text-[14px] font-bold text-[#051B38]">
                    {contact.office.companyName}
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-slate-600">
                    {contact.office.address}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-3 border-t border-slate-100 pt-4 text-[13.5px] text-slate-600">
                <a
                  href={contact.office.phoneHref}
                  className="flex items-center gap-3 transition-colors hover:text-[#1266F1]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EDF4FF] text-[#051B38]">
                    <InfoIcon name="phone" />
                  </span>
                  <span>{contact.office.phone}</span>
                </a>

                <a
                  href={contact.office.emailHref}
                  className="flex items-center gap-3 transition-colors hover:text-[#1266F1]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EDF4FF] text-[#051B38]">
                    <InfoIcon name="email" />
                  </span>
                  <span>{contact.office.email}</span>
                </a>

                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EDF4FF] text-[#051B38]">
                    <ClockIcon />
                  </span>
                  <span>{contact.office.hours}</span>
                </div>
              </div>
            </div>

            <div className="group relative min-h-[200px] overflow-hidden rounded-[18px] bg-slate-100 sm:col-span-5">
              <Image
                src={contact.office.image}
                alt={contact.office.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, 260px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
