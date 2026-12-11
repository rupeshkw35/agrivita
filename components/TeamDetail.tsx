"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type {
  ExpertiseIconName,
  SocialIconName,
  TeamMemberItem,
} from "@/data/type";

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
    </svg>
  );
}

function LinkedInBadgeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

function SocialIcon({ name }: { name: SocialIconName }) {
  switch (name) {
    case "linkedin":
      return <LinkedInBadgeIcon />;
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M21.582 7.186a2.506 2.506 0 0 0-1.768-1.768C18.254 5 12 5 12 5s-6.254 0-7.814.418A2.506 2.506 0 0 0 2.418 7.186C2 8.746 2 12 2 12s0 3.254.418 4.814a2.506 2.506 0 0 0 1.768 1.768C5.746 19 12 19 12 19s6.254 0 7.814-.418a2.506 2.506 0 0 0 1.768-1.768C22 15.254 22 12 22 12s0-3.254-.418-4.814ZM10 15V9l5.2 3-5.2 3Z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M13.5 9H16l-.5 3h-2v9h-3v-9H9V9h1.5V7.5C10.5 5.5 11.7 4 14 4h2v3h-1.5c-.6 0-1 .4-1 1V9Z" />
        </svg>
      );
  }
}

function ExpertiseIcon({ name }: { name: ExpertiseIconName }) {
  switch (name) {
    case "chart":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 17l5-5 4 3 7-7M16 8h4v4M5 20v-2m5 2v-4m5 4v-3m5 3v-6" />
        </svg>
      );
    case "pie":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9 9 0 1 0 20.945 13H11V3.055Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0 1 20.488 9Z" />
        </svg>
      );
    case "coins":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="h-5 w-5" aria-hidden="true">
          <ellipse cx="9" cy="7" rx="5" ry="2.2" />
          <path d="M4 7v4c0 1.21 2.24 2.2 5 2.2s5-.99 5-2.2V7" />
          <path d="M4 11v4c0 1.21 2.24 2.2 5 2.2s5-.99 5-2.2v-4" />
          <ellipse cx="16.5" cy="14.5" rx="3.5" ry="1.6" />
          <path d="M13 14.5v3c0 .88 1.57 1.6 3.5 1.6s3.5-.72 3.5-1.6v-3" />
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

export default function TeamDetail({ member }: { member: TeamMemberItem }) {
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

  const { details } = member;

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
          <div
            className={`lg:col-span-4 lg:sticky lg:top-24 lg:self-start transition-all duration-700 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="group relative pl-3 pt-3">
              <div
                className="absolute top-0 left-0 h-[72%] w-[70%] rounded-[26px] bg-gradient-to-br from-[#0A4A9E] via-[#05316E] to-[#011D47] shadow-[0_18px_40px_-12px_rgba(1,29,71,0.35)] transition-transform duration-500 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[22px] border-[5px] border-white bg-slate-100 shadow-[0_22px_50px_-14px_rgba(1,31,75,0.22)]">
                <div className="relative aspect-[4/4.3] w-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 380px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div
            className={`lg:col-span-8 flex flex-col gap-7 transition-all delay-150 duration-700 ease-out ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            }`}
          >
            <div className="rounded-[22px] border border-slate-100 bg-white p-6 shadow-[0_14px_38px_-14px_rgba(1,31,75,0.1)] sm:p-8">
              <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
                <div className="xl:col-span-7">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="h-[3px] w-7 rounded-full bg-[#F5B014]" />
                    <span className="text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#0A2540]">
                      {details.designation}
                    </span>
                  </div>

                  <h2 className="text-[32px] leading-[1.12] font-extrabold tracking-tight sm:text-[40px]">
                    <span className="text-[#051B38]">{details.firstName} </span>
                    <span className="text-[#F5B014]">{details.lastName}</span>
                  </h2>

                  <div className="mt-5 space-y-4 text-[14.5px] leading-[1.75] text-slate-600">
                    {details.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="xl:col-span-5 xl:border-l xl:border-slate-100 xl:pl-7">
                  <div className="space-y-4">
                    <a
                      href={details.contact.emailHref}
                      className="group flex items-center gap-3 text-[13.5px] text-slate-600 transition-colors hover:text-[#1266F1]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EDF4FF] text-[#051B38] transition-colors group-hover:bg-[#1266F1] group-hover:text-white">
                        <MailIcon />
                      </span>
                      <span className="truncate">{details.contact.email}</span>
                    </a>

                    <a
                      href={details.contact.phoneHref}
                      className="group flex items-center gap-3 text-[13.5px] text-slate-600 transition-colors hover:text-[#1266F1]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EDF4FF] text-[#051B38] transition-colors group-hover:bg-[#1266F1] group-hover:text-white">
                        <PhoneIcon />
                      </span>
                      <span>{details.contact.phone}</span>
                    </a>

                    <div className="flex items-center gap-3 text-[13.5px] text-slate-600">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EDF4FF] text-[#051B38]">
                        <LocationIcon />
                      </span>
                      <span>{details.contact.location}</span>
                    </div>

                    <a
                      href={details.contact.linkedinHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 text-[13.5px] text-slate-600 transition-colors hover:text-[#1266F1]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EDF4FF] text-[#051B38] transition-colors group-hover:bg-[#1266F1] group-hover:text-white">
                        <LinkedInBadgeIcon />
                      </span>
                      <span className="truncate">{details.contact.linkedin}</span>
                    </a>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <h3 className="text-[13.5px] font-bold text-[#051B38]">
                      {details.followTitle}
                    </h3>
                    <div className="mt-3 flex items-center gap-2.5">
                      {details.social.map((item) => (
                        <a
                          key={item.name}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={item.name}
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#051B38] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1266F1]"
                        >
                          <SocialIcon name={item.icon} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
              <div className="rounded-[22px] border border-slate-100 bg-white p-6 shadow-[0_14px_38px_-14px_rgba(1,31,75,0.1)] md:col-span-7">
                <h3 className="text-[18px] font-bold text-[#051B38]">
                  {details.expertiseTitle}
                </h3>
                <span className="mt-2 block h-[2.5px] w-10 rounded-full bg-[#F5B014]" />

                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {details.expertise.map((item) => (
                    <div key={item.title} className="group flex items-start gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFF6DF] text-[#F5B014] transition-transform duration-300 group-hover:scale-105">
                        <ExpertiseIcon name={item.icon} />
                      </span>
                      <div>
                        <h4 className="text-[14px] font-bold text-[#051B38]">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-slate-500">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[22px] border border-slate-100 bg-white p-6 shadow-[0_14px_38px_-14px_rgba(1,31,75,0.1)] md:col-span-5">
                <h3 className="text-[18px] font-bold text-[#051B38]">
                  {details.educationTitle}
                </h3>
                <span className="mt-2 block h-[2.5px] w-10 rounded-full bg-[#F5B014]" />

                <ul className="mt-5 space-y-4">
                  {details.education.map((edu) => (
                    <li key={edu.title} className="flex items-start gap-3">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F5B014]" />
                      <div>
                        <h4 className="text-[13.5px] font-bold text-[#051B38]">
                          {edu.title}
                        </h4>
                        <p className="mt-0.5 text-[12px] text-slate-500">
                          {edu.institution}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
