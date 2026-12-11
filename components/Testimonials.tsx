"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import rawContent from "@/data/content.json";
import type { AgrivitaSiteContent } from "@/data/type";

const content = rawContent as AgrivitaSiteContent;
const testimonials =
  content.Agrivita.sections.Testimonials.variants.AgrivitaTestimonials1;

function ArrowLeftIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.833 10H4.167m0 0L9.167 5m-5 5 5 5"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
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

function QuoteIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-6 w-6 text-[#93C5FD]"
      aria-hidden="true"
    >
      <path d="M9.5 6C6.462 6 4 8.462 4 11.5v5.25C4 17.44 4.56 18 5.25 18h3.5c.69 0 1.25-.56 1.25-1.25v-3.5c0-.69-.56-1.25-1.25-1.25H6.5v-.5a3 3 0 0 1 3-3V6Zm9 0c-3.038 0-5.5 2.462-5.5 5.5v5.25c0 .69.56 1.25 1.25 1.25h3.5c.69 0 1.25-.56 1.25-1.25v-3.5c0-.69-.56-1.25-1.25-1.25H15.5v-.5a3 3 0 0 1 3-3V6Z" />
    </svg>
  );
}

function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      className={`h-4 w-4 ${filled ? "text-[#F5B014]" : "text-slate-200"}`}
      aria-hidden="true"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.176 3.619a1 1 0 0 0 .95.69h3.805c.969 0 1.371 1.24.588 1.81l-3.078 2.236a1 1 0 0 0-.364 1.118l1.176 3.619c.3.921-.755 1.688-1.539 1.118l-3.078-2.236a1 1 0 0 0-1.176 0l-3.078 2.236c-.784.57-1.838-.197-1.539-1.118l1.176-3.619a1 1 0 0 0-.364-1.118L2.53 9.046c-.783-.57-.38-1.81.588-1.81h3.805a1 1 0 0 0 .95-.69l1.176-3.619Z" />
    </svg>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const totalItems = testimonials.items.length;
  const [trackIndex, setTrackIndex] = useState(totalItems);
  const [skipTransition, setSkipTransition] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const extendedItems = [
    ...testimonials.items,
    ...testimonials.items,
    ...testimonials.items,
  ];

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
    if (!skipTransition) return;
    const frame1 = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setSkipTransition(false);
      });
    });
    return () => cancelAnimationFrame(frame1);
  }, [skipTransition]);

  const handleNext = useCallback(() => {
    setSkipTransition(false);
    setTrackIndex((prev) => prev + 1);
  }, []);

  const handlePrev = useCallback(() => {
    setSkipTransition(false);
    setTrackIndex((prev) => prev - 1);
  }, []);

  useEffect(() => {
    if (!isVisible || isPaused || totalItems <= 1) return;
    const timer = setInterval(() => {
      handleNext();
    }, 3500);
    return () => clearInterval(timer);
  }, [isVisible, isPaused, totalItems, handleNext]);

  const handleTransitionEnd = () => {
    if (trackIndex >= totalItems * 2) {
      setSkipTransition(true);
      setTrackIndex((prev) => prev - totalItems);
    } else if (trackIndex < totalItems) {
      setSkipTransition(true);
      setTrackIndex((prev) => prev + totalItems);
    }
  };

  const activeDot = ((trackIndex % totalItems) + totalItems) % totalItems;
  const dotIndices = Array.from({ length: 20 }, (_, index) => index);
  const starIndices = [0, 1, 2, 3, 4];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-[#F3F8FF] via-[#F9FBFF] to-[#ECF3FF] py-14"
    >
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(191,219,254,0.5)_0%,rgba(255,255,255,0)_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 right-16 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(219,234,254,0.65)_0%,rgba(255,255,255,0)_70%)]"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 320 140"
        fill="none"
        className="pointer-events-none absolute bottom-0 left-0 w-[200px] sm:w-[280px]"
        aria-hidden="true"
      >
        <path
          d="M0 10C75 26 145 78 195 140H0V10Z"
          fill="url(#testimonialWave)"
        />
        <defs>
          <linearGradient
            id="testimonialWave"
            x1="0"
            y1="10"
            x2="195"
            y2="140"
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
                {testimonials.eyebrow}
              </span>
            </div>

            <h2 className="text-[32px] leading-[1.12] font-extrabold tracking-tight text-[#051B38] sm:text-[40px] lg:text-[44px]">
              <span className="block">{testimonials.titleLine1}</span>
              <span className="block text-[#1266F1]">
                {testimonials.titleHighlight}
              </span>
            </h2>
          </div>

          <div>
            <Link
              href={testimonials.buttonHref}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#0A4DA6] to-[#1677FF] px-7 py-3.5 text-[14px] font-semibold text-white shadow-[0_8px_24px_-4px_rgba(22,119,255,0.48)] transition-all duration-300 hover:-translate-y-0.5 hover:from-[#084291] hover:to-[#0F65E0] hover:shadow-[0_12px_28px_-4px_rgba(22,119,255,0.65)] active:translate-y-0"
            >
              <span>{testimonials.buttonText}</span>
              <ArrowRightIcon />
            </Link>
          </div>
        </div>

        <div
          className="mt-12 overflow-hidden py-2"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="-mx-3">
            <div
              onTransitionEnd={handleTransitionEnd}
              style={{
                transform: `translateX(calc(-${trackIndex} * var(--slide-step)))`,
              }}
              className={`flex [--slide-step:100%] md:[--slide-step:33.333333%] ${
                skipTransition
                  ? "transition-none"
                  : "transition-transform duration-500 ease-out"
              }`}
            >
              {extendedItems.map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="w-full shrink-0 px-3 md:w-1/3"
                >
                  <article
                    className={`group flex h-full flex-col justify-between rounded-[22px] border border-slate-100 bg-white p-6 shadow-[0_14px_40px_-14px_rgba(1,31,75,0.1)] transition-all duration-500 ease-out hover:-translate-y-1.5 hover:border-[#BFD7FF] hover:shadow-[0_20px_48px_-14px_rgba(1,31,75,0.16)] sm:p-7 ${
                      isVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-8 opacity-0"
                    }`}
                  >
                    <div>
                      <QuoteIcon />
                      <p className="mt-2.5 text-[13.5px] leading-[1.65] text-slate-600 sm:text-[14px]">
                        {item.quote}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-4 border-t border-slate-100 pt-4">
                      <div className="relative shrink-0">
                        <div
                          className="absolute -inset-0.5 rounded-full bg-gradient-to-b from-[#F5B014] via-[#F5B014]/60 to-transparent opacity-90"
                          aria-hidden="true"
                        />
                        <div className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-white bg-slate-100 sm:h-14 sm:w-14">
                          <Image
                            src={item.image}
                            alt={item.imageAlt}
                            fill
                            sizes="56px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="text-[15px] font-bold text-[#051B38]">
                          {item.name}
                        </h3>
                        <p className="text-[12.5px] font-medium text-slate-500">
                          {item.role}
                        </p>
                        <div className="mt-1.5 flex items-center gap-1">
                          {starIndices.map((star) => (
                            <StarIcon key={star} filled={star < item.rating} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={handlePrev}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4E4FF] bg-white text-[#051B38] shadow-sm transition-all duration-200 hover:border-[#1266F1] hover:bg-[#1266F1] hover:text-white active:scale-95"
          >
            <ArrowLeftIcon />
          </button>

          <div className="flex items-center gap-2.5">
            {testimonials.items.map((item, index) => {
              const isSelected = activeDot === index;
              return (
                <button
                  key={item.name}
                  type="button"
                  aria-label={item.name}
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSkipTransition(false);
                    setTrackIndex(totalItems + index);
                  }}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    isSelected
                      ? "w-6 bg-[#F5B014]"
                      : "w-2.5 bg-slate-300/80 hover:bg-slate-400"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Next testimonial"
            onClick={handleNext}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4E4FF] bg-white text-[#051B38] shadow-sm transition-all duration-200 hover:border-[#1266F1] hover:bg-[#1266F1] hover:text-white active:scale-95"
          >
            <ArrowRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
