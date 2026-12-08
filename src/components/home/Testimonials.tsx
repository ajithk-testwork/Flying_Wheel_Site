"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    id: "01",
    name: "Arun Kumar",
    location: "Chennai",
    initials: "AK",
    bike: "Mountain Bike",
    quote:
      "The team helped me choose the right bicycle for my daily rides. The guidance was clear, and the overall buying experience was smooth.",
  },
  {
    id: "02",
    name: "Priya S",
    location: "Chennai",
    initials: "PS",
    bike: "City Bicycle",
    quote:
      "Good collection and friendly support. I got help understanding the features before choosing my cycle. A pleasant experience overall.",
  },
  {
    id: "03",
    name: "Vignesh R",
    location: "Chennai",
    initials: "VR",
    bike: "Hybrid Bicycle",
    quote:
      "I visited for a bicycle service and the team explained what needed attention. Helpful service and a welcoming place for cyclists.",
  },
];

function StarRating() {
  return (
    <div
      className="flex items-center gap-1 text-[#F6BD12]"
      aria-label="5 out of 5 stars"
    >
      {Array.from({ length: 5 }).map((_, index) => (
        <svg
          key={index}
          viewBox="0 0 20 20"
          className="h-3.5 w-3.5"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="m10 1.5 2.55 5.17 5.7.83-4.12 4.02.97 5.68L10 14.52l-5.1 2.68.97-5.68L1.75 7.5l5.7-.83L10 1.5Z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
}: {
  testimonial: (typeof testimonials)[number];
}) {
  return (
    <article className="testimonial-card group relative flex min-h-[330px] w-full flex-col overflow-hidden rounded-[20px] border border-black/[0.08] bg-white p-7 transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-2 hover:border-[#F6BD12]/70 hover:shadow-[0_24px_60px_rgba(23,23,23,.10)] sm:min-h-[350px] sm:p-8">
      <div className="flex items-start justify-between">
        <StarRating />

        <span className="font-[var(--font-bebas)] text-4xl leading-none text-black/[0.09] transition-colors duration-300 group-hover:text-[#F6BD12]/40">
          {testimonial.id}
        </span>
      </div>

      <div className="mt-8 flex-1">
        <span
          aria-hidden="true"
          className="font-serif text-6xl leading-[0.5] text-[#F6BD12]"
        >
          “
        </span>

        <p className="mt-4 text-[14px] leading-7 text-black/65 sm:text-[15px]">
          {testimonial.quote}
        </p>
      </div>

      <div className="mt-8 flex items-center gap-3 border-t border-black/[0.08] pt-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#171717] font-[var(--font-bebas)] text-xl tracking-wide text-[#F6BD12] transition-colors duration-300 group-hover:bg-[#F6BD12] group-hover:text-[#171717]">
          {testimonial.initials}
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-[13px] font-extrabold uppercase tracking-[0.08em]">
            {testimonial.name}
          </h3>

          <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.13em] text-black/40">
            {testimonial.location} · {testimonial.bike}
          </p>
        </div>

        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/10 text-sm transition-all duration-300 group-hover:border-[#F6BD12] group-hover:bg-[#F6BD12]"
        >
          ↗
        </span>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-[#F6BD12] transition-transform duration-500 group-hover:scale-x-100"
      />
    </article>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!section || !viewport || !track) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      // Landing animation
      const intro = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: section,
          start: "top 76%",
          once: true,
        },
      });

      intro
        .from(".testimonial-eyebrow", {
          autoAlpha: 0,
          y: 18,
          duration: 0.6,
        })
        .from(
          ".testimonial-heading-line",
          {
            autoAlpha: 0,
            yPercent: 110,
            duration: 0.9,
            stagger: 0.12,
            ease: "expo.out",
          },
          "-=0.2",
        )
        .from(
          ".testimonial-intro",
          {
            autoAlpha: 0,
            y: 20,
            duration: 0.7,
          },
          "-=0.4",
        )
        .from(
          ".testimonial-card",
          {
            autoAlpha: 0,
            y: 35,
            duration: 0.8,
            stagger: 0.12,
          },
          "-=0.3",
        )
        .from(
          ".testimonial-bottom",
          {
            autoAlpha: 0,
            y: 18,
            duration: 0.6,
          },
          "-=0.2",
        );

      if (reduceMotion) return;

      // IMPORTANT: Create the animation BEFORE ScrollTrigger.
      const slider = gsap.to(track, {
        xPercent: -50,
        duration: 38,
        ease: "none",
        repeat: -1,
        paused: true,
      });

      tweenRef.current = slider;

      // ScrollTrigger controls the already-created animation.
      ScrollTrigger.create({
        trigger: viewport,
        start: "top 95%",
        end: "bottom 5%",
        onEnter: () => slider.play(),
        onEnterBack: () => slider.play(),
        onLeave: () => slider.pause(),
        onLeaveBack: () => slider.pause(),
      });
    }, section);

    const pause = () => tweenRef.current?.pause();
    const resume = () => tweenRef.current?.play();

    viewport.addEventListener("mouseenter", pause);
    viewport.addEventListener("mouseleave", resume);
    viewport.addEventListener("focusin", pause);
    viewport.addEventListener("focusout", resume);

    return () => {
      viewport.removeEventListener("mouseenter", pause);
      viewport.removeEventListener("mouseleave", resume);
      viewport.removeEventListener("focusin", pause);
      viewport.removeEventListener("focusout", resume);

      tweenRef.current = null;
      ctx.revert();
    };
  }, []);
  useEffect;     

  return (
    <section
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
      className="relative isolate overflow-hidden bg-[#F7F6F1] py-20 text-[#171717] sm:py-24 lg:py-32"
    >
      <style jsx global>{`
        .testimonial-slider-viewport {
          overflow: hidden;
          width: 100%;
        }

        .testimonial-slider-track {
          display: flex;
          width: 200%;
          will-change: transform;
        }

        .testimonial-slider-group {
          display: flex;
          flex: 0 0 50%;
          gap: 20px;
          min-width: 0;
          padding: 10px 0 18px;
        }

        .testimonial-slider-group .testimonial-card {
          flex: 0 0 calc((100% - 40px) / 3);
          min-width: 0;
        }

        @media (max-width: 1023px) {
          .testimonial-slider-group .testimonial-card {
            flex-basis: calc((100% - 20px) / 2);
          }
        }

        @media (max-width: 639px) {
          .testimonial-slider-group {
            gap: 14px;
          }

          .testimonial-slider-group .testimonial-card {
            flex-basis: 100%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .testimonial-slider-track {
            transform: none !important;
          }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 h-[380px] w-[380px] rounded-full bg-[#F6BD12]/[0.10] blur-[120px]"
      />

      <div className="relative mx-auto w-[min(1240px,calc(100%-40px))]">
        {/* SECTION HEADING */}
        <div className="mb-10 flex flex-col justify-between gap-7 md:mb-14 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="testimonial-eyebrow flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#A77A00] sm:text-xs">
              <span className="h-px w-9 bg-[#F6BD12]" />
              WORDS FROM OUR RIDERS
            </p>

            <h2
              id="testimonials-heading"
              className="mt-5 font-[var(--font-bebas)] text-[clamp(52px,8vw,100px)] uppercase leading-[0.88] tracking-wide"
            >
              <span className="block overflow-hidden">
                <span className="testimonial-heading-line block">
                  TRUST BUILT
                </span>
              </span>

              <span className="block overflow-hidden text-[#C18D00]">
                <span className="testimonial-heading-line block">
                  ONE RIDE AT A TIME.
                </span>
              </span>
            </h2>

            <p className="testimonial-intro mt-6 max-w-xl text-sm leading-7 text-black/55 sm:text-base">
              Every rider has a story. Here are a few words from the people who
              have been part of the Flying Wheel journey.
            </p>
          </div>

          <div className="testimonial-intro flex items-center gap-4 border-l-2 border-[#F6BD12] pl-5">
            <div>
              <p className="font-[var(--font-bebas)] text-4xl leading-none">
                RIDER
              </p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.22em] text-black/45">
                EXPERIENCE FIRST
              </p>
            </div>
          </div>
        </div>

        {/* SLIDING TESTIMONIAL CARDS */}
        <div
          ref={viewportRef}
          className="testimonial-slider-viewport"
          aria-label="Customer testimonials"
        >
          <div ref={trackRef} className="testimonial-slider-track">
            {[0, 1].map((group) => (
              <div
                key={group}
                className="testimonial-slider-group"
                aria-hidden={group === 1}
              >
                {testimonials.map((testimonial) => (
                  <TestimonialCard
                    key={`${group}-${testimonial.id}`}
                    testimonial={testimonial}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* BOTTOM CTA */}
        <div className="testimonial-bottom mt-9 flex flex-col items-start justify-between gap-4 border-t border-black/10 pt-7 sm:flex-row sm:items-center">
          <p className="text-[9px] font-extrabold uppercase tracking-[0.25em] text-black/40">
            YOUR NEXT RIDE COULD BE THE NEXT STORY
          </p>

          <a
            href="/contact"
            className="group inline-flex items-center gap-3 rounded-full bg-[#F6BD12] px-6 py-3 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#171717] transition-all duration-300 hover:bg-[#171717] hover:text-white"
          >
            Share your experience
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
