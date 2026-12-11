"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import rawContent from "@/data/content.json";
import type {
  AgrivitaSiteContent,
  NavLinkItem,
  SocialIconName,
} from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const topbar = content.Agrivita.sections.Topbar.variants.AgrivitaTopbar1;
const header = content.Agrivita.sections.Header.variants.AgrivitaHeader1;

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-3.5 w-3.5 shrink-0"
      aria-hidden="true"
    >
      <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-3.5 w-3.5 shrink-0"
      aria-hidden="true"
    >
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
    </svg>
  );
}

function ChevronDownIcon({ rotated = false }: { rotated?: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      className={`h-3.5 w-3.5 transition-transform duration-200 ${
        rotated ? "rotate-180" : ""
      }`}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5.5 7.5 10 12l4.5-4.5" />
    </svg>
  );
}

function SocialIcon({ name }: { name: SocialIconName }) {
  switch (name) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10Z" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M21.582 7.186a2.506 2.506 0 0 0-1.768-1.768C18.254 5 12 5 12 5s-6.254 0-7.814.418A2.506 2.506 0 0 0 2.418 7.186C2 8.746 2 12 2 12s0 3.254.418 4.814a2.506 2.506 0 0 0 1.768 1.768C5.746 19 12 19 12 19s6.254 0 7.814-.418a2.506 2.506 0 0 0 1.768-1.768C22 15.254 22 12 22 12s0-3.254-.418-4.814ZM10 15V9l5.2 3-5.2 3Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
          <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
        </svg>
      );
  }
}

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isLinkActive = (item: NavLinkItem) => {
    if (pathname === item.href) return true;
    if (pathname === "/" && item.active) return true;
    if (item.children) {
      return item.children.some((child) => pathname === child.href);
    }
    return false;
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 w-full animate-navbar-enter transition-all duration-300 bg-transparent ${
        isScrolled ? "py-2.5" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div
          className={`relative rounded-[22px] bg-gradient-to-r from-[#011F4B] via-[#032D6B] to-[#084594] transition-all duration-300 ${
            isScrolled
              ? "shadow-[0_14px_38px_-10px_rgba(1,31,75,0.28)]"
              : "shadow-[0_10px_30px_-10px_rgba(1,31,75,0.18)]"
          }`}
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[22px]">
            <svg
              viewBox="0 0 420 120"
              fill="none"
              className="absolute right-0 top-0 h-full w-auto opacity-30"
              aria-hidden="true"
            >
              <path
                d="M110 0C185 38 250 18 330 62C375 86 402 72 420 55V0H110Z"
                fill="url(#topbarWave)"
              />
              <defs>
                <linearGradient id="topbarWave" x1="110" y1="0" x2="420" y2="80" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#3B82F6" stopOpacity="0.15" />
                  <stop offset="1" stopColor="#60A5FA" stopOpacity="0.55" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div
            className={`relative z-10 grid transition-all duration-300 ease-out ${
              isScrolled
                ? "pointer-events-none grid-rows-[0fr] opacity-0"
                : "grid-rows-[1fr] opacity-100"
            }`}
          >
            <div className="overflow-hidden">
              <div className="flex items-center justify-between gap-2 px-4 py-2 text-white sm:px-7 sm:py-2.5">
                <div className="flex items-center gap-2.5 sm:gap-4 text-[11px] sm:text-[13px] font-medium tracking-wide">
                  <a
                    href={topbar.phoneHref}
                    className="flex items-center gap-1.5 whitespace-nowrap text-white/95 transition-colors duration-200 hover:text-sky-200"
                  >
                    <PhoneIcon />
                    <span>{topbar.phone}</span>
                  </a>
                  <span className="hidden sm:inline-block h-3.5 w-px bg-white/30" />
                  <a
                    href={topbar.emailHref}
                    className="hidden sm:flex items-center gap-1.5 whitespace-nowrap text-white/95 transition-colors duration-200 hover:text-sky-200"
                  >
                    <MailIcon />
                    <span>{topbar.email}</span>
                  </a>
                </div>

                <div className="flex items-center gap-2 sm:gap-3.5">
                  {topbar.social.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.name}
                      className="flex h-6 w-6 items-center justify-center rounded-full text-white/90 transition-all duration-200 hover:scale-110 hover:text-sky-200"
                    >
                      <SocialIcon name={item.icon} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="relative rounded-[20px] bg-white">
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[20px]">
              <svg
                viewBox="0 0 180 80"
                fill="none"
                className="absolute bottom-0 left-0 h-full w-auto opacity-80"
                aria-hidden="true"
              >
                <path
                  d="M0 24C28 24 44 58 84 64C118 69 142 76 165 80H0V24Z"
                  fill="#DCEBFF"
                />
                <path
                  d="M0 44C24 44 36 66 68 72C94 77 115 79 135 80H0V44Z"
                  fill="#C4DFFF"
                />
              </svg>
              <svg
                viewBox="0 0 180 80"
                fill="none"
                className="absolute bottom-0 right-0 h-full w-auto opacity-80"
                aria-hidden="true"
              >
                <path
                  d="M180 24C152 24 136 58 96 64C62 69 38 76 15 80H180V24Z"
                  fill="#DCEBFF"
                />
                <path
                  d="M180 44C156 44 144 66 112 72C86 77 65 79 45 80H180V44Z"
                  fill="#C4DFFF"
                />
              </svg>
            </div>

            <div
              className={`relative z-10 flex items-center justify-between px-4 sm:px-7 transition-all duration-300 ${
                isScrolled ? "h-[58px] sm:h-[60px]" : "h-[64px] sm:h-[68px]"
              }`}
            >
              <div className="flex items-center gap-5">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex shrink-0 items-center transition-opacity duration-200 hover:opacity-90"
                >
                  <Image
                    src={header.logo}
                    alt={header.logoAlt}
                    width={148}
                    height={40}
                    priority
                    className="h-7 sm:h-9 w-auto object-contain"
                  />
                </Link>
                <span className="hidden lg:block h-7 w-px bg-slate-200" />
              </div>

              <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-7">
                {header.links.map((item) => {
                  const active = isLinkActive(item);
                  const isDropdownOpen = openDropdown === item.name;

                  if (item.hasDropdown && item.children && item.children.length > 0) {
                    return (
                      <div
                        key={item.name}
                        className="relative"
                        onMouseEnter={() => setOpenDropdown(item.name)}
                        onMouseLeave={() => setOpenDropdown(null)}
                      >
                        <button
                          type="button"
                          aria-expanded={isDropdownOpen}
                          onClick={() =>
                            setOpenDropdown(isDropdownOpen ? null : item.name)
                          }
                          className={`group relative flex items-center gap-1.5 py-2 text-[15px] transition-colors duration-200 ${
                            active
                              ? "font-semibold text-[#1266F1]"
                              : "font-medium text-[#1E293B] hover:text-[#1266F1]"
                          }`}
                        >
                          <span>{item.name}</span>
                          <ChevronDownIcon rotated={isDropdownOpen} />
                          <span
                            className={`absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full bg-[#1266F1] transition-transform duration-300 ${
                              active
                                ? "scale-x-100"
                                : "scale-x-0 group-hover:scale-x-100"
                            }`}
                          />
                        </button>

                        <div
                          className={`absolute left-0 top-full pt-2 transition-all duration-200 ${
                            isDropdownOpen
                              ? "pointer-events-auto translate-y-0 opacity-100"
                              : "pointer-events-none -translate-y-1.5 opacity-0"
                          }`}
                        >
                          <div className="min-w-[196px] rounded-xl border border-slate-100 bg-white p-1.5 shadow-[0_14px_34px_-8px_rgba(1,31,75,0.16)]">
                            {item.children.map((child) => (
                              <Link
                                key={child.name}
                                href={child.href}
                                onClick={() => setOpenDropdown(null)}
                                className={`block rounded-lg px-3.5 py-2 text-[14px] transition-colors duration-150 ${
                                  pathname === child.href
                                    ? "bg-blue-50 font-semibold text-[#1266F1]"
                                    : "font-medium text-slate-700 hover:bg-slate-50 hover:text-[#1266F1]"
                                }`}
                              >
                                {child.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`group relative py-2 text-[15px] transition-colors duration-200 ${
                        active
                          ? "font-semibold text-[#1266F1]"
                          : "font-medium text-[#1E293B] hover:text-[#1266F1]"
                      }`}
                    >
                      <span>{item.name}</span>
                      <span
                        className={`absolute bottom-0 left-0 h-[2px] w-full origin-left rounded-full bg-[#1266F1] transition-transform duration-300 ${
                          active
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center gap-3">
                <Link
                  href={header.buttonHref}
                  className="hidden sm:inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#1A73E8] to-[#0D5BD9] px-7 py-2.5 text-[14px] font-semibold text-white shadow-[0_6px_18px_-4px_rgba(26,115,232,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#1669D8] hover:to-[#0A4EC2] hover:shadow-[0_10px_24px_-4px_rgba(26,115,232,0.7)] active:translate-y-0"
                >
                  {header.button}
                </Link>

                <button
                  type="button"
                  aria-label="Toggle Menu"
                  aria-expanded={mobileOpen}
                  onClick={() => setMobileOpen((prev) => !prev)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 lg:hidden"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    {mobileOpen ? (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18 18 6M6 6l12 12"
                      />
                    ) : (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 7h16M4 12h16M4 17h16"
                      />
                    )}
                  </svg>
                </button>
              </div>
            </div>

            <div
              className={`relative z-10 grid transition-all duration-300 ease-out lg:hidden ${
                mobileOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "pointer-events-none grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-slate-100 px-4 pb-5 pt-3 sm:px-6">
                  <div className="flex flex-col gap-1">
                    {header.links.map((item) => {
                      const active = isLinkActive(item);
                      const expanded = mobileExpanded === item.name;

                      if (item.hasDropdown && item.children && item.children.length > 0) {
                        return (
                          <div key={item.name} className="flex flex-col">
                            <button
                              type="button"
                              aria-expanded={expanded}
                              onClick={() =>
                                setMobileExpanded(expanded ? null : item.name)
                              }
                              className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-[15px] transition-colors ${
                                active
                                  ? "bg-blue-50 font-semibold text-[#1266F1]"
                                  : "font-medium text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              <span>{item.name}</span>
                              <ChevronDownIcon rotated={expanded} />
                            </button>
                            <div
                              className={`grid transition-all duration-200 ease-out ${
                                expanded
                                  ? "grid-rows-[1fr] opacity-100"
                                  : "grid-rows-[0fr] opacity-0"
                              }`}
                            >
                              <div className="overflow-hidden">
                                <div className="ml-4 mt-1 flex flex-col gap-1 border-l-2 border-blue-100 pl-3">
                                  {item.children.map((child) => (
                                    <Link
                                      key={child.name}
                                      href={child.href}
                                      onClick={() => setMobileOpen(false)}
                                      className={`rounded-lg px-2.5 py-2 text-[14px] transition-colors ${
                                        pathname === child.href
                                          ? "font-semibold text-[#1266F1]"
                                          : "font-medium text-slate-600 hover:text-[#1266F1]"
                                      }`}
                                    >
                                      {child.name}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      }

                      return (
                        <Link
                          key={item.name}
                          href={item.href}
                          onClick={() => setMobileOpen(false)}
                          className={`rounded-xl px-3.5 py-2.5 text-[15px] transition-colors ${
                            active
                              ? "bg-blue-50 font-semibold text-[#1266F1]"
                              : "font-medium text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          {item.name}
                        </Link>
                      );
                    })}

                    <div className="mt-3 flex flex-col gap-3 border-t border-slate-100 pt-3 sm:hidden">
                      <a
                        href={topbar.emailHref}
                        className="flex items-center gap-2 px-3.5 text-[13px] font-medium text-slate-600 transition-colors hover:text-[#1266F1]"
                      >
                        <MailIcon />
                        <span>{topbar.email}</span>
                      </a>
                      <Link
                        href={header.buttonHref}
                        onClick={() => setMobileOpen(false)}
                        className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#1A73E8] to-[#0D5BD9] px-6 py-2.5 text-[14px] font-semibold text-white shadow-[0_6px_18px_-4px_rgba(26,115,232,0.55)] transition-all duration-300 hover:from-[#1669D8] hover:to-[#0A4EC2]"
                      >
                        {header.button}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
