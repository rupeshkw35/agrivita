"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import rawContent from "@/data/content.json";
import type {
  AgrivitaSiteContent,
  FooterContactIcon,
  SocialIconName,
} from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const footer = content.Agrivita.sections.Footer.variants.AgrivitaFooter1;

function SocialIcon({ name }: { name: SocialIconName }) {
  switch (name) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M13.5 9H16l-.5 3h-2v9h-3v-9H9V9h1.5V7.5C10.5 5.5 11.7 4 14 4h2v3h-1.5c-.6 0-1 .4-1 1V9Z" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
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
  }
}

function ContactIcon({ name }: { name: FooterContactIcon }) {
  switch (name) {
    case "location":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
        </svg>
      );
    case "email":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
        </svg>
      );
    case "phone":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
        </svg>
      );
    case "clock":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 10.41 3.29 1.9-.75 1.3-4.04-2.33V7h1.5v5.41Z" />
        </svg>
      );
  }
}

function ChevronRightIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="h-3.5 w-3.5 text-slate-400 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#F5B014]"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m7.5 5 5 5-5 5" />
    </svg>
  );
}

function ArrowUpIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M10 15.833V4.167m0 0L5 9.167m5-5 5 5"
      />
    </svg>
  );
}

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#021226] via-[#041B38] to-[#021022] text-white"
    >
      <svg
        viewBox="0 0 360 180"
        fill="none"
        className="pointer-events-none absolute top-0 left-0 w-[240px] opacity-35 sm:w-[340px]"
        aria-hidden="true"
      >
        <path
          d="M0 0H260C190 55 120 110 0 165V0Z"
          fill="url(#footerTopLeftWave)"
        />
        <defs>
          <linearGradient
            id="footerTopLeftWave"
            x1="0"
            y1="0"
            x2="260"
            y2="165"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#1677FF" stopOpacity="0.65" />
            <stop offset="1" stopColor="#041B38" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      <svg
        viewBox="0 0 280 180"
        fill="none"
        className="pointer-events-none absolute top-0 right-0 w-[200px] sm:w-[260px]"
        aria-hidden="true"
      >
        <path
          d="M90 0H280V145C205 110 140 60 90 0Z"
          fill="#062C61"
          opacity="0.65"
        />
        <path d="M210 0H280V75C245 55 225 30 210 0Z" fill="#F5B014" />
      </svg>

      <svg
        viewBox="0 0 120 40"
        fill="none"
        className="pointer-events-none absolute bottom-16 left-0 w-[80px] sm:w-[110px]"
        aria-hidden="true"
      >
        <path d="M0 10C45 14 80 26 110 40H0V10Z" fill="#F5B014" />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 py-14 sm:px-6">
        <div
          className={`grid grid-cols-2 gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-0 transition-all duration-700 ease-out ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <div className="col-span-2 lg:col-span-4 lg:border-r lg:border-white/10 lg:pr-10">
            <Link
              href="/"
              className="inline-flex items-center transition-transform duration-200 hover:scale-[1.02]"
            >
              <Image
                src={footer.logo}
                alt={footer.logoAlt}
                width={156}
                height={42}
                className="h-9 w-auto object-contain brightness-0 invert"
              />
            </Link>

            <span className="mt-5 block h-[2.5px] w-20 rounded-full bg-[#F5B014]" />

            <p className="mt-4 max-w-[290px] text-[13.5px] leading-[1.7] text-slate-300">
              {footer.description}
            </p>

            <div className="mt-6 flex items-center gap-3">
              {footer.social.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.name}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/90 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#F5B014] hover:bg-[#F5B014] hover:text-[#051B38]"
                >
                  <SocialIcon name={item.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="col-span-1 lg:col-span-2 lg:border-r lg:border-white/10 lg:px-8">
            <h3 className="text-[16px] font-bold tracking-tight text-white">
              {footer.quickLinksTitle}
            </h3>
            <span className="mt-2.5 block h-[2.5px] w-8 rounded-full bg-[#F5B014]" />

            <ul className="mt-5 space-y-3">
              {footer.quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between text-[13.5px] text-slate-300 transition-colors duration-200 hover:text-[#F5B014]"
                  >
                    <span>{link.name}</span>
                    <ChevronRightIcon />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-3 lg:border-r lg:border-white/10 lg:px-8">
            <h3 className="text-[16px] font-bold tracking-tight text-white">
              {footer.servicesTitle}
            </h3>
            <span className="mt-2.5 block h-[2.5px] w-8 rounded-full bg-[#F5B014]" />

            <ul className="mt-5 space-y-3">
              {footer.servicesLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between text-[13.5px] text-slate-300 transition-colors duration-200 hover:text-[#F5B014]"
                  >
                    <span>{link.name}</span>
                    <ChevronRightIcon />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-3 lg:pl-8">
            <h3 className="text-[16px] font-bold tracking-tight text-white">
              {footer.contactTitle}
            </h3>
            <span className="mt-2.5 block h-[2.5px] w-8 rounded-full bg-[#F5B014]" />

            <ul className="mt-5 space-y-3.5">
              {footer.contactItems.map((item) => {
                const inner = (
                  <div className="group flex items-center gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F5B014]/45 bg-[#082144] text-[#F5B014] transition-all duration-300 group-hover:border-[#F5B014] group-hover:bg-[#F5B014] group-hover:text-[#051B38]">
                      <ContactIcon name={item.icon} />
                    </span>
                    <span className="text-[13.5px] text-slate-300 transition-colors duration-200 group-hover:text-white">
                      {item.text}
                    </span>
                  </div>
                );

                return (
                  <li key={item.text}>
                    {item.href ? (
                      <a href={item.href} className="inline-block">
                        {inner}
                      </a>
                    ) : (
                      inner
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="h-[1px] w-full bg-gradient-to-r from-[#F5B014]/70 via-[#F5B014]/85 to-[#F5B014]/30" />

        <div className="flex flex-col items-center justify-between gap-4 py-5 sm:flex-row">
          <p className="text-center text-[13px] text-slate-300 sm:text-left">
            {footer.copyrightText}{" "}
            {footer.poweredByPrefix}{" "}
            <a
              href={footer.poweredByHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#F5B014] transition-colors duration-200 hover:text-amber-300 hover:underline"
            >
              {footer.poweredByName}
            </a>
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label={footer.backToTopLabel}
            className="group flex h-10 w-10 items-center justify-center rounded-full border border-[#F5B014]/60 bg-[#072040] text-[#F5B014] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F5B014] hover:text-[#051B38]"
          >
            <ArrowUpIcon />
          </button>
        </div>
      </div>
    </footer>
  );
}
