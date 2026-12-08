"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Flying Wheel Gallery
 * All gallery photos are served from public/gallery/.
 * Keep these filenames in sync with the public/gallery folder.
 */

type GalleryItem = {
  id: number;
  src: string;
  title: string;
  category: "BICYCLES" | "RIDES" | "FLYING WHEEL";
  caption: string;
  position?: string;
};

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    src: "/gallery/img1.png",
    title: "BUILT TO EXPLORE",
    category: "BICYCLES",
    caption: "Discover the details, design and character of every ride.",
  },
  {
    id: 2,
    src: "/gallery/img2.png",
    title: "THE OPEN ROAD",
    category: "RIDES",
    caption: "Every journey starts with the decision to ride.",
  },
  {
    id: 3,
    src: "/gallery/img3.png",
    title: "RIDE YOUR WAY",
    category: "BICYCLES",
    caption: "Find the bicycle that matches your everyday adventure.",
  },
  {
    id: 4,
    src: "/gallery/img4.webp",
    title: "MADE FOR MOVEMENT",
    category: "FLYING WHEEL",
    caption: "A closer look at the Flying Wheel collection.",
  },
  {
    id: 5,
    src: "/gallery/img5.webp",
    title: "POWER YOUR RIDE",
    category: "BICYCLES",
    caption: "Explore the details that make every ride memorable.",
  },
  {
    id: 6,
    src: "/gallery/img6.webp",
    title: "MOMENTS THAT MOVE",
    category: "RIDES",
    caption: "Good rides are made of moments worth remembering.",
  },
  {
    id: 7,
    src: "/gallery/img7.png",
    title: "DESIGNED TO DISCOVER",
    category: "BICYCLES",
    caption: "Take a closer look at the bicycles in our collection.",
  },
  {
    id: 8,
    src: "/gallery/img8.png",
    title: "DETAILS MATTER",
    category: "FLYING WHEEL",
    caption: "Thoughtful details for every kind of cyclist.",
  },
  {
    id: 9,
    src: "/gallery/img9.png",
    title: "READY FOR THE ROUTE",
    category: "RIDES",
    caption: "Choose your route and make every kilometre count.",
  },
  {
    id: 10,
    src: "/gallery/img10.png",
    title: "FIND YOUR FREEDOM",
    category: "BICYCLES",
    caption: "A bicycle for the way you want to move.",
  },
  {
    id: 11,
    src: "/gallery/img11.png",
    title: "THE CYCLING SPIRIT",
    category: "RIDES",
    caption: "Celebrate the energy and joy of being on two wheels.",
  },
  {
    id: 12,
    src: "/gallery/img12.png",
    title: "MADE FOR EVERY DAY",
    category: "FLYING WHEEL",
    caption: "From everyday rides to the next big adventure.",
  },
  {
    id: 13,
    src: "/gallery/img13.jpg",
    title: "A CLOSER LOOK",
    category: "BICYCLES",
    caption: "Explore more from the Flying Wheel gallery.",
  },
  {
    id: 14,
    src: "/gallery/img14.png",
    title: "KEEP MOVING",
    category: "RIDES",
    caption: "The next ride is always waiting.",
  },
];

const filters = ["ALL", "BICYCLES", "RIDES", "FLYING WHEEL"] as const;
type Filter = (typeof filters)[number];

const ease = [0.22, 1, 0.36, 1] as const;

function WheelMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
    >
      <circle cx="50" cy="50" r="45" strokeWidth="2" />
      <circle cx="50" cy="50" r="4" strokeWidth="2" />
      {Array.from({ length: 16 }, (_, i) => (
        <line
          key={i}
          x1="50"
          y1="50"
          x2="50"
          y2="7"
          strokeWidth="0.8"
          transform={`rotate(${i * 22.5} 50 50)`}
        />
      ))}
    </svg>
  );
}

function GalleryCard({
  item,
  index,
  onOpen,
}: {
  item: GalleryItem;
  index: number;
  onOpen: () => void;
}) {
  const reduceMotion = useReducedMotion();

  // Different editorial layouts keep the gallery from looking like
  // a repeated set of identical cards.
  const layouts = [
    {
      size: "col-span-12 md:col-span-7 min-h-[430px] md:min-h-[570px]",
      title: "text-3xl sm:text-5xl lg:text-6xl",
      content: "p-6 sm:p-9",
      label: "left-6 top-6 sm:left-9 sm:top-9",
      number: "right-6 top-6 sm:right-9 sm:top-9",
      align: "items-end",
      overlay: "from-black/90 via-black/15 to-transparent",
    },
    {
      size: "col-span-12 md:col-span-5 min-h-[300px] md:min-h-[350px]",
      title: "text-2xl sm:text-3xl",
      content: "p-5 sm:p-7",
      label: "left-5 top-5",
      number: "right-5 top-5",
      align: "items-end",
      overlay: "from-black/85 via-black/10 to-transparent",
    },
    {
      size: "col-span-12 md:col-span-5 min-h-[340px] md:min-h-[410px]",
      title: "text-2xl sm:text-4xl",
      content: "p-5 sm:p-7",
      label: "right-5 top-5",
      number: "left-5 top-5",
      align: "items-end",
      overlay: "from-black/85 via-black/10 to-transparent",
    },
    {
      size: "col-span-12 md:col-span-7 min-h-[340px] md:min-h-[410px]",
      title: "text-2xl sm:text-4xl lg:text-5xl",
      content: "p-6 sm:p-8",
      label: "left-6 bottom-6",
      number: "right-6 top-6",
      align: "items-start",
      overlay: "from-black/85 via-black/15 to-transparent",
    },
    {
      size: "col-span-12 sm:col-span-6 md:col-span-4 min-h-[360px] md:min-h-[440px]",
      title: "text-2xl sm:text-3xl",
      content: "p-5 sm:p-6",
      label: "left-5 top-5",
      number: "right-5 top-5",
      align: "items-end",
      overlay: "from-black/90 via-black/10 to-transparent",
    },
    {
      size: "col-span-12 sm:col-span-6 md:col-span-4 min-h-[360px] md:min-h-[440px]",
      title: "text-2xl sm:text-3xl",
      content: "p-5 sm:p-6",
      label: "left-5 bottom-5",
      number: "right-5 top-5",
      align: "items-end",
      overlay: "from-black/80 via-black/5 to-transparent",
    },
    {
      size: "col-span-12 sm:col-span-6 md:col-span-4 min-h-[360px] md:min-h-[440px]",
      title: "text-2xl sm:text-3xl",
      content: "p-5 sm:p-6",
      label: "right-5 top-5",
      number: "left-5 top-5",
      align: "items-end",
      overlay: "from-black/90 via-black/10 to-transparent",
    },
  ];

  const layout = layouts[index % layouts.length];
  const isFeature = index % layouts.length === 0;
  const isOffset = index % layouts.length === 3;

  return (
    <motion.button
      type="button"
      layout
      onClick={onOpen}
      aria-label={`Open ${item.title} photo`}
      initial={
        reduceMotion
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 48, clipPath: "inset(0 0 16% 0)" }
      }
      whileInView={{ opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.9,
        delay: (index % 3) * 0.07,
        ease,
      }}
      className={`group relative ${layout.size} overflow-hidden bg-[#171717] text-left outline-none focus-visible:ring-2 focus-visible:ring-[#F6BD12]`}
    >
      <Image
        src={item.src}
        alt={item.title}
        fill
        unoptimized
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 60vw"
        priority={index < 3}
        style={{ objectPosition: item.position ?? "center" }}
        className={`object-cover transition-transform duration-[1400ms] ease-out ${
          isFeature
            ? "group-hover:scale-[1.07]"
            : "group-hover:scale-[1.11]"
        }`}
      />

      <div
        className={`absolute inset-0 bg-gradient-to-t ${layout.overlay} opacity-90 transition-opacity duration-700 group-hover:opacity-100`}
      />
      <div className="absolute inset-0 bg-[#F6BD12]/0 transition-colors duration-700 group-hover:bg-[#F6BD12]/[0.06]" />

      {/* Number and category are deliberately placed differently per card */}
      <span
        className={`absolute z-10 bg-[#F6BD12] px-3 py-2 text-[9px] font-extrabold tracking-[0.16em] text-black ${layout.label}`}
      >
        {item.category}
      </span>
      <span
        className={`absolute z-10 text-[10px] font-bold tracking-[0.2em] text-white/85 ${layout.number}`}
      >
        {String(item.id).padStart(2, "0")} <span className="text-[#F6BD12]">/</span> 14
      </span>

      {isFeature && (
        <div className="absolute right-7 top-1/2 hidden -translate-y-1/2 text-right text-white/80 md:block">
          <p className="text-[9px] font-bold tracking-[0.3em]">FLYING WHEEL</p>
          <p className="mt-2 text-6xl font-black leading-none text-white/20">
            FW
          </p>
        </div>
      )}

      <div
        className={`absolute inset-x-0 bottom-0 z-10 flex flex-col ${layout.align} ${layout.content}`}
      >
        <p className="mb-2 text-[9px] font-bold tracking-[0.24em] text-[#F6BD12]">
          {isFeature ? "01 — FEATURED MOMENT" : "FLYING WHEEL / GALLERY"}
        </p>
        <h3
          className={`${layout.title} max-w-[95%] font-extrabold uppercase leading-[0.92] tracking-[-0.055em] text-white`}
        >
          {item.title}
        </h3>
        <p className="mt-3 max-w-[360px] translate-y-3 text-xs leading-6 text-white/75 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          {item.caption}
        </p>
      </div>

      <span className="absolute bottom-5 right-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/55 bg-black/15 text-xl text-white backdrop-blur-md transition-all duration-500 group-hover:rotate-45 group-hover:border-[#F6BD12] group-hover:bg-[#F6BD12] group-hover:text-black">
        +
      </span>

      {isOffset && (
        <span className="pointer-events-none absolute right-0 top-0 h-20 w-20 border-r-[3px] border-t-[3px] border-[#F6BD12]/80 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      )}
    </motion.button>
  );
}

export default function GalleryPageClient() {
  const reduceMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<Filter>("ALL");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems = useMemo(
    () =>
      galleryItems.filter(
        (item) => activeFilter === "ALL" || item.category === activeFilter,
      ),
    [activeFilter],
  );

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const changePhoto = useCallback(
    (direction: 1 | -1) => {
      setActiveIndex((current) => {
        if (current === null || visibleItems.length === 0) return current;
        return (current + direction + visibleItems.length) % visibleItems.length;
      });
    },
    [visibleItems.length],
  );

  const activeItem =
    activeIndex === null ? null : visibleItems[activeIndex] ?? null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") changePhoto(1);
      if (event.key === "ArrowLeft") changePhoto(-1);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, closeLightbox, changePhoto]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      if (reduceMotion) return;

      gsap.to("[data-gallery-progress]", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.25,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-gallery-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      const marquee = gsap.to("[data-gallery-marquee]", {
        xPercent: -50,
        duration: 28,
        ease: "none",
        repeat: -1,
      });

      ScrollTrigger.create({
        onUpdate: (self) => {
          const speed = 1 + Math.min(Math.abs(self.getVelocity()) / 300, 4);
          gsap.to(marquee, {
            timeScale: speed,
            duration: 0.2,
            overwrite: true,
          });
          gsap.to(marquee, {
            timeScale: 1,
            duration: 1,
            delay: 0.2,
            overwrite: "auto",
          });
        },
      });
    });

    const refresh = window.requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      window.cancelAnimationFrame(refresh);
      ctx.revert();
    };
  }, [reduceMotion]);

  useEffect(() => {
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => window.clearTimeout(refresh);
  }, [activeFilter]);

  return (
    <main className="min-h-screen overflow-x-clip bg-[#FAFAF8] font-[var(--font-inter)] text-[#171717]">
      <div
        data-gallery-progress
        className="fixed left-0 top-0 z-[120] h-[3px] w-full origin-left scale-x-0 bg-[#F6BD12]"
      />

      {/* HERO */}
      <section className="relative isolate overflow-hidden px-5 pb-16 pt-36 sm:px-10 sm:pb-24 sm:pt-44 lg:px-[7%]">
        <div className="pointer-events-none absolute -right-28 top-16 hidden opacity-[0.07] lg:block">
          <WheelMark className="h-[560px] w-[560px] animate-[spin_35s_linear_infinite]" />
        </div>
        <div className="relative z-10 mx-auto max-w-[1450px]">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.3em] text-[#B78A00] sm:text-xs"
          >
            FLYING WHEEL / OUR GALLERY
          </motion.p>

          <h1 className="max-w-[1100px] text-[clamp(54px,9vw,132px)] font-extrabold uppercase leading-[0.88] tracking-[-0.075em]">
            <motion.span
              className="block"
              initial={reduceMotion ? false : { x: -70, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, ease, delay: 0.1 }}
            >
              EVERY RIDE
            </motion.span>
            <motion.span
              className="block text-transparent"
              style={{ WebkitTextStroke: "2px #171717" }}
              initial={reduceMotion ? false : { x: 70, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 1, ease, delay: 0.22 }}
            >
              TELLS A STORY<span className="text-[#F6BD12]">.</span>
            </motion.span>
          </h1>

          <div className="mt-9 flex flex-col justify-between gap-7 border-t border-black/15 pt-6 md:flex-row md:items-end">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease }}
              className="max-w-[560px] text-sm leading-8 text-[#777] sm:text-base"
            >
              Explore the Flying Wheel collection through every photo. From
              bicycle details to cycling moments, discover all 14 images in one
              place.
            </motion.p>
            <motion.a
              href="#gallery-photos"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55, ease }}
              className="inline-flex h-[52px] w-fit items-center gap-5 rounded-full border border-[#D7A600] px-8 text-[10px] font-extrabold tracking-[0.15em] transition-colors duration-300 hover:bg-[#F6BD12]"
            >
              EXPLORE PHOTOS <span className="text-base">↓</span>
            </motion.a>
          </div>
        </div>
      </section>

      {/* MOVING WORD STRIP */}
      <div className="overflow-hidden border-y border-[#E8E6DF] bg-white py-5" aria-hidden="true">
        <div data-gallery-marquee className="flex w-max gap-10 whitespace-nowrap">
          {Array.from({ length: 4 }, (_, row) => (
            <div key={row} className="flex items-center gap-10">
              {["RIDE", "EXPLORE", "DISCOVER", "FLYING WHEEL", "ADVENTURE"].map(
                (word) => (
                  <span
                    key={`${row}-${word}`}
                    className="flex items-center gap-10 text-3xl font-extrabold tracking-[-0.06em] sm:text-4xl"
                  >
                    {word}
                    <WheelMark className="h-7 w-7 text-[#C58C00]" />
                  </span>
                ),
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ALL 14 PHOTOS */}
      <section
        id="gallery-photos"
        className="scroll-mt-8 bg-white px-5 py-16 sm:px-10 sm:py-24 lg:px-[7%]"
      >
        <div className="mx-auto max-w-[1450px]">
          <div
            data-gallery-reveal
            className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end"
          >
            <div>
              <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#B78A00]">
                THE FLYING WHEEL ARCHIVE
              </p>
              <h2 className="text-[clamp(44px,7vw,96px)] font-extrabold uppercase leading-[0.9] tracking-[-0.075em]">
                MOMENTS
                <br />
                ON TWO WHEELS<span className="text-[#F6BD12]">.</span>
              </h2>
            </div>
            <p className="max-w-[360px] text-sm leading-7 text-[#777]">
              Browse the complete gallery. Select any photo to view it in full
              screen, then move between images.
            </p>
          </div>

          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-y border-black/15 py-5">
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => {
                    setActiveFilter(filter);
                    setActiveIndex(null);
                  }}
                  aria-pressed={activeFilter === filter}
                  className={`rounded-full border px-5 py-3 text-[9px] font-extrabold tracking-[0.14em] transition-all duration-300 ${
                    activeFilter === filter
                      ? "border-[#F6BD12] bg-[#F6BD12] text-black"
                      : "border-[#E8E6DF] bg-white text-[#777] hover:border-[#D7A600] hover:text-black"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
            <p className="text-[10px] font-bold tracking-[0.16em] text-[#777]">
              SHOWING {String(visibleItems.length).padStart(2, "0")} / 14 PHOTOS
            </p>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-12 md:gap-4"
          >
            <AnimatePresence mode="popLayout">
              {visibleItems.map((item, index) => (
                <GalleryCard
                  key={item.id}
                  item={item}
                  index={index}
                  onOpen={() => setActiveIndex(index)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* EDITORIAL CTA */}
      <section className="relative flex min-h-[620px] items-center overflow-hidden bg-[#171717] px-5 py-24 sm:px-10 lg:px-[7%]">
        <div className="absolute inset-0 opacity-[0.12]">
          <Image
            src="/gallery/img14.png"
            alt=""
            fill
            unoptimized
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/40" />
        <WheelMark className="pointer-events-none absolute -bottom-40 -left-24 h-[430px] w-[430px] text-white/10" />

        <div className="relative z-10 mx-auto w-full max-w-[1450px]">
          <p className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#F6BD12]">
            THE ROAD IS WAITING
          </p>
          <h2 className="max-w-[1000px] text-[clamp(52px,10vw,142px)] font-extrabold uppercase leading-[0.88] tracking-[-0.075em] text-white">
            RIDE.
            <br />
            SHARE.
            <br />
            REPEAT<span className="text-[#F6BD12]">.</span>
          </h2>
          <p className="mt-8 max-w-[480px] text-sm leading-8 text-white/70 sm:text-base">
            Your next favourite ride is waiting. Explore the collection and
            find the bicycle that gets you moving.
          </p>
          <Link
            href="/shop"
            className="mt-9 inline-flex h-[52px] items-center gap-5 rounded-full bg-[#F6BD12] px-9 text-[10px] font-extrabold tracking-[0.15em] text-black transition-colors duration-300 hover:bg-white"
          >
            EXPLORE BICYCLES <span className="text-base">↗</span>
          </Link>
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            key="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/95 p-4 sm:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={closeLightbox}
          >
            <motion.div
              key={activeItem.id}
              className="relative h-[68vh] w-full max-w-[1250px]"
              initial={{ opacity: 0, scale: 0.96, x: 35 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.45, ease }}
              onClick={(event) => event.stopPropagation()}
            >
              <Image
                src={activeItem.src}
                alt={activeItem.title}
                fill
                unoptimized
                sizes="95vw"
                className="object-contain"
              />
            </motion.div>

            <div className="pointer-events-none absolute bottom-6 left-5 right-5 text-white sm:bottom-10 sm:left-10">
              <p className="mb-2 text-[10px] font-bold tracking-[0.25em] text-[#F6BD12]">
                {String(activeItem.id).padStart(2, "0")} / 14 · {activeItem.category}
              </p>
              <h3 className="text-2xl font-extrabold uppercase tracking-[-0.05em] sm:text-4xl">
                {activeItem.title}
              </h3>
              <p className="mt-2 max-w-[460px] text-sm leading-7 text-white/70">
                {activeItem.caption}
              </p>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery"
              className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-xl text-white transition-colors hover:bg-[#F6BD12] hover:text-black sm:right-10 sm:top-8"
            >
              ×
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                changePhoto(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-xl text-white transition-colors hover:bg-[#F6BD12] hover:text-black sm:left-8"
            >
              ←
            </button>
            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                changePhoto(1);
              }}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 text-xl text-white transition-colors hover:bg-[#F6BD12] hover:text-black sm:right-8"
            >
              →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
