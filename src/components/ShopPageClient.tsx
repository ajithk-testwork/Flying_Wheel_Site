"use client";

/**
 * Needs: npm i framer-motion gsap
 *
 * SAME animation system as before (Framer: 4-side hero landing, entrances,
 * tilt cards, filter pill | GSAP: progress bar, velocity marquee, scrubbed intro
 * lines, character reveals, pinned scene, benefit rows flying in, CTA converge).
 *
 * NEW layout (matches the new About page):
 *  - Split hero (text left, arch/rounded photo lands from the right)
 *  - Dark marquee band
 *  - Centered intro
 *  - Categories: sticky sidebar (heading, search, vertical filters) + 2-col light cards
 *  - Centered pinned scene
 *  - Benefits as full-width rows
 *  - Centered yellow CTA
 */

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* ------------------------------------------------------------------ */
/* DATA                                                                */
/* ------------------------------------------------------------------ */

const bicycleCategories = [
  {
    id: "mountain",
    number: "01",
    name: "MOUNTAIN BIKES",
    description:
      "Take on challenging trails, rough terrain and unforgettable adventures.",
    tagline: "BUILT FOR THE WILD",
    image:
      "https://c02.purpledshub.com/uploads/sites/39/2024/11/Whyte-T-140-S-trail-MTB-action-6.jpg?w=1200",
    count: "TRAIL / OFF-ROAD",
  },
  {
    id: "road",
    number: "02",
    name: "ROAD BIKES",
    description:
      "Experience speed, smooth performance and the freedom of open roads.",
    tagline: "MADE FOR SPEED",
    image:
      "https://images.unsplash.com/photo-1718642890210-9622f2af52cf?auto=format&fit=crop&w=1600&q=85",
    count: "SPEED / PERFORMANCE",
  },
 {
  id: "hybrid",
  number: "03",
  name: "HYBRID BIKES",
  description:
    "The perfect balance of comfort and performance for everyday riding.",
  tagline: "BEST OF BOTH WORLDS",
  image:
    "https://images.unsplash.com/photo-1466200822534-36ddce4a978e?auto=format&fit=crop&w=1600&q=85",
  count: "COMFORT / VERSATILITY",
},
  {
    id: "city",
    number: "04",
    name: "CITY BIKES",
    description:
      "Move through your everyday world with effortless style and comfort.",
    tagline: "OWN THE STREETS",
    image:
      "https://cdn.prod.website-files.com/64645cf394c30a87fd8267bf/6835c2c863b6af8420c6dd26_Jobrad_TM_GettyImages_1744232550.jpg",
    count: "URBAN / COMMUTING",
  },
  {
    id: "electric",
    number: "05",
    name: "ELECTRIC BIKES",
    description: "Discover a new level of freedom with power-assisted cycling.",
    tagline: "POWER YOUR RIDE",
    image:
      "https://transportation.ucla.edu/sites/default/files/styles/sf_landscape_16x9/public/media/images/GettyImages-1182862987.jpg?h=119335f7&itok=IQytSxQk",
    count: "E-POWER / ADVENTURE",
  },
  {
    id: "kids",
    number: "06",
    name: "KIDS BIKES",
    description:
      "Make their first cycling memories exciting, confident and fun.",
    tagline: "LITTLE RIDERS. BIG DREAMS.",
    image:
      "https://cdn.shopify.com/s/files/1/0281/4545/1148/products/Freestyle-US-B-18-4_1800x1800.jpg?v=1593325232",
    count: "BEGINNERS / FAMILY",
  },
];

const filters = [
  { id: "all", name: "ALL BIKES" },
  ...bicycleCategories.map((c) => ({
    id: c.id,
    name: c.name.replace(" BIKES", ""),
  })),
];

const benefits = [
  {
    title: "QUALITY FIRST",
    description: "Bicycles selected with quality and performance in mind.",
    x: -160,
    y: 0,
  },
  {
    title: "FIND YOUR FIT",
    description: "Discover a bicycle that suits your riding style.",
    x: 0,
    y: 140,
  },
  {
    title: "RIDE WITH CONFIDENCE",
    description: "Enjoy every journey with the right bicycle.",
    x: 160,
    y: 0,
  },
];

const marqueeWords = ["MOUNTAIN", "ROAD", "HYBRID", "CITY", "ELECTRIC", "KIDS"];

function useHydratedReducedMotion() {
  const [hydrated, setHydrated] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  useEffect(() => {
    setHydrated(true);
  }, []);
  return hydrated && prefersReducedMotion;
}

/* ------------------------------------------------------------------ */
/* SHARED PIECES                                                       */
/* ------------------------------------------------------------------ */

type Dir = "left" | "right" | "top" | "bottom";
const EASE = [0.22, 1, 0.36, 1] as const;

const offset = (d: Dir, n = 140) =>
  ({
    left: { x: -n, y: 0 },
    right: { x: n, y: 0 },
    top: { x: 0, y: -n },
    bottom: { x: 0, y: n },
  })[d];

function Enter({
  from,
  delay = 0,
  distance = 140,
  className = "",
  children,
}: {
  from: Dir;
  delay?: number;
  distance?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const reduce = useHydratedReducedMotion();
  const o = reduce ? { x: 0, y: 0 } : offset(from, distance);
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...o }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({
  children,
  light = false,
  center = false,
}: {
  children: React.ReactNode;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <p
      className={`mb-4 text-[10px] font-bold uppercase tracking-[0.28em] sm:text-[11px] ${
        light ? "text-[#F6BD12]" : "text-[#C58C00]"
      } ${center ? "text-center" : ""}`}
    >
      {children}
    </p>
  );
}

/** Masked characters that GSAP animates (class "gchar"). */
function Chars({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, wi) => (
        <span
          key={wi}
          className="inline-block overflow-hidden pb-[0.08em] align-bottom"
        >
          {word.split("").map((c, ci) => (
            <span key={ci} className="gchar inline-block">
              {c}
            </span>
          ))}
          {"\u00A0"}
        </span>
      ))}
    </>
  );
}

function Wheel({
  className = "",
  duration = 16,
}: {
  className?: string;
  duration?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      stroke="currentColor"
      aria-hidden="true"
      animate={reduce ? undefined : { rotate: 360 }}
      transition={{ duration, ease: "linear", repeat: Infinity }}
    >
      <circle cx="100" cy="100" r="95" strokeWidth="7" />
      <circle cx="100" cy="100" r="84" strokeWidth="1.5" />
      <circle cx="100" cy="100" r="9" strokeWidth="4" />
      {Array.from({ length: 24 }).map((_, i) => (
        <line
          key={i}
          x1="100"
          y1="109"
          x2="100"
          y2="16"
          strokeWidth="0.9"
          transform={`rotate(${i * 15} 100 100)`}
        />
      ))}
    </motion.svg>
  );
}

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* CARD: tilt, light card, photo on top                                */
/* ------------------------------------------------------------------ */

function BikeCard({
  category,
  index,
}: {
  category: (typeof bicycleCategories)[number];
  index: number;
}) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), {
    stiffness: 150,
    damping: 18,
  });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), {
    stiffness: 150,
    damping: 18,
  });
  const imgX = useTransform(mx, [-0.5, 0.5], [14, -14]);

  const from: Dir = (["left", "bottom", "right"] as Dir[])[index % 3];
  const o = reduce ? { x: 0, y: 0 } : offset(from, 120);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, ...o }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, ease: EASE, delay: (index % 2) * 0.08 }}
      className="min-w-0 [perspective:1100px]"
    >
      <motion.div
        onMouseMove={(e) => {
          if (reduce) return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onMouseLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        style={{
          rotateX: reduce ? 0 : rotateX,
          rotateY: reduce ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group"
      >
        <Link
          href={`/contact?interest=${category.id}`}
          aria-label={`Explore ${category.name}`}
          className="relative block overflow-hidden rounded-2xl border border-[#E8E6DF] bg-white outline-none transition-colors duration-500 hover:border-[#D7A600] focus-visible:ring-2 focus-visible:ring-[#F6BD12]"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-[#e9e8e2]">
            <motion.div
              style={{ x: reduce ? 0 : imgX }}
              className="absolute -inset-x-5 inset-y-0"
            >
              <Image
                src={category.image}
                alt={category.name}
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 40vw"
                className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            <span className="absolute left-5 top-5 bg-[#F6BD12] px-3 py-2 text-[9px] font-extrabold tracking-widest text-black">
              {category.count}
            </span>
            <span
              className="absolute bottom-3 right-5 text-[64px] font-extrabold leading-none tracking-[-0.06em] text-transparent sm:text-[80px]"
              style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.85)" }}
            >
              {category.number}
            </span>
          </div>

          <div
            className="relative px-6 pb-6 pt-6 sm:px-7"
            style={{ transform: "translateZ(30px)" }}
          >
            <Wheel
              duration={9}
              className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 text-[#E8E6DF] transition-colors duration-500 group-hover:text-[#F6BD12]"
            />
            <p className="mb-2 text-[9px] font-extrabold tracking-[0.22em] text-[#C58C00]">
              {category.tagline}
            </p>
            <h3 className="text-2xl font-extrabold uppercase leading-none tracking-[-0.05em] text-[#171717] sm:text-[30px]">
              {category.name}
            </h3>
            <p className="mt-4 min-h-[56px] max-w-[340px] text-[13px] leading-7 text-[#777]">
              {category.description}
            </p>

            <div className="mt-5 flex items-center justify-between border-t border-black/15 pt-5">
              <span className="text-[10px] font-extrabold tracking-[0.15em] text-[#171717]">
                EXPLORE THIS TYPE
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#171717] text-white transition-all duration-500 group-hover:rotate-[-45deg] group-hover:bg-[#F6BD12] group-hover:text-black">
                <ArrowIcon />
              </span>
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/* PAGE                                                                */
/* ------------------------------------------------------------------ */

export default function ShopPageClient() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const reduce = useReducedMotion();

  const rootRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroP } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImgY = useTransform(heroP, [0, 1], ["0%", "14%"]);
  const heroTextY = useTransform(heroP, [0, 1], ["0%", "-14%"]);

  /* ---------------------------- GSAP ---------------------------- */
  useEffect(() => {
    if (!rootRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 0px)",
      () => {
        // 1. scroll progress bar
        gsap.to("[data-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.3,
          },
        });

        // 2. marquee that speeds up with scroll velocity
        const track = gsap.to("[data-marquee]", {
          xPercent: -50,
          duration: 30,
          ease: "none",
          repeat: -1,
        });
        ScrollTrigger.create({
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 7);
            gsap.to(track, { timeScale: boost, duration: 0.2, overwrite: true });
            gsap.to(track, {
              timeScale: 1,
              duration: 1.2,
              delay: 0.2,
              overwrite: "auto",
            });
          },
        });

        // 3. intro lines slide in opposite directions while scrolling
        const introTrigger = {
          trigger: "[data-intro]",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        };
        gsap.fromTo(
          "[data-intro-a]",
          { xPercent: 14 },
          { xPercent: -14, ease: "none", scrollTrigger: introTrigger },
        );
        gsap.fromTo(
          "[data-intro-b]",
          { xPercent: -14 },
          { xPercent: 14, ease: "none", scrollTrigger: introTrigger },
        );

        // 4. character reveals on section headings
        gsap.utils.toArray<HTMLElement>("[data-chars]").forEach((el) => {
          gsap.from(el.querySelectorAll(".gchar"), {
            yPercent: 120,
            rotate: 8,
            duration: 1.1,
            ease: "power4.out",
            stagger: 0.03,
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          });
        });

        // 5. pinned editorial scene
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: "[data-editorial]",
            start: "top top",
            end: "+=130%",
            pin: true,
            scrub: 0.6,
          },
        });
        tl.fromTo("[data-ed-img]", { scale: 1.3 }, { scale: 1, ease: "none" }, 0)
          .fromTo(
            "[data-ed-wheel]",
            { rotate: 0 },
            { rotate: 540, ease: "none" },
            0,
          )
          .fromTo(
            ".ed-word",
            { opacity: 0.12, yPercent: 40 },
            { opacity: 1, yPercent: 0, stagger: 0.3, ease: "none" },
            0.1,
          )
          .fromTo(
            "[data-ed-copy]",
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, ease: "none" },
            0.9,
          );

        // 6. benefit rows fly in from different sides
        gsap.utils.toArray<HTMLElement>(".benefit").forEach((el, i) => {
          gsap.from(el, {
            x: Number(el.dataset.x),
            y: Number(el.dataset.y),
            opacity: 0,
            duration: 1.2,
            delay: i * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        // 7. closing CTA lines converge from both sides
        const ctaTrigger = {
          trigger: "[data-cta]",
          start: "top bottom",
          end: "top 35%",
          scrub: true,
        };
        gsap.fromTo(
          "[data-cta-a]",
          { xPercent: -35 },
          { xPercent: 0, ease: "none", scrollTrigger: ctaTrigger },
        );
        gsap.fromTo(
          "[data-cta-b]",
          { xPercent: 35 },
          { xPercent: 0, ease: "none", scrollTrigger: ctaTrigger },
        );
      },
      rootRef.current,
    );

    const refreshFrame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      mm.revert();
    };
  }, []);

  const filteredCategories = useMemo(
    () =>
      bicycleCategories.filter((c) => {
        const q = search.toLowerCase();
        return (
          (activeCategory === "all" || c.id === activeCategory) &&
          (c.name.toLowerCase().includes(q) ||
            c.description.toLowerCase().includes(q))
        );
      }),
    [activeCategory, search],
  );

  const T = 1;

  return (
    <main
      ref={rootRef}
      className="overflow-x-clip bg-[#F4F3EE] font-[var(--font-inter)] text-[#171717]"
    >
      {/* scroll progress (GSAP) */}
      <div
        data-progress
        className="fixed left-0 top-0 z-50 h-[3px] w-full origin-left scale-x-0 bg-[#F6BD12]"
      />

      {/* ============================ HERO — split layout, Framer landing ============================ */}
      <section
        ref={heroRef}
        className="relative overflow-hidden px-5 pb-10 pt-28 sm:px-10 sm:pt-36 lg:px-[5%]"
      >
        {/* ghost word from the BOTTOM */}
        <motion.div
          className="pointer-events-none absolute -bottom-4 left-[2%] hidden select-none text-[22vw] font-extrabold leading-[0.8] tracking-[-0.08em] text-[#171717]/[0.045] lg:block"
          initial={{ y: reduce ? 0 : "100%" }}
          animate={{ y: "8%" }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.5 * T }}
        >
          RIDE
        </motion.div>

        <div className="relative z-10 mx-auto grid max-w-[1450px] items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          {/* text column */}
          <motion.div style={{ y: reduce ? 0 : heroTextY }}>
            {/* TOP */}
            <motion.p
              initial={{ opacity: 0, y: reduce ? 0 : -60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.3 * T }}
              className="mb-5 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#C58C00] sm:text-[11px]"
            >
              <span className="h-[2px] w-10 bg-[#F6BD12]" />
              FLYING WHEEL / BICYCLE COLLECTION
            </motion.p>

            {/* LEFT and RIGHT */}
            <h1 className="text-[clamp(46px,7.5vw,112px)] font-extrabold uppercase leading-[0.92] tracking-[-0.075em]">
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ x: reduce ? 0 : "-110%" }}
                  animate={{ x: 0 }}
                  transition={{ duration: 1.2, ease: EASE, delay: 0.4 * T }}
                >
                  FIND YOUR
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  style={{
                    WebkitTextStroke: "2px #171717",
                    color: "transparent",
                  }}
                  initial={{ x: reduce ? 0 : "110%" }}
                  animate={{ x: 0 }}
                  transition={{ duration: 1.2, ease: EASE, delay: 0.55 * T }}
                >
                  PERFECT RIDE.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, x: reduce ? 0 : -80 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 0.9 * T }}
              className="mt-8 max-w-[500px] text-sm leading-8 text-[#777] sm:text-base"
            >
              From mountain adventures to everyday city rides. Discover bicycles
              that match your lifestyle, passion and the road ahead.
            </motion.p>

            {/* BOTTOM */}
            <motion.div
              initial={{ opacity: 0, y: reduce ? 0 : 80 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 1.1 * T }}
              className="mt-9 flex flex-wrap items-center gap-6"
            >
              <a
                href="#bicycle-categories"
                className="inline-flex h-[52px] items-center gap-5 rounded-full bg-[#F6BD12] px-9 text-[10px] font-extrabold tracking-[0.15em] text-black transition-colors duration-300 hover:bg-white"
              >
                EXPLORE BICYCLES
                <span className="text-base">↗</span>
              </a>
              <Link
                href="/contact"
                className="text-[10px] font-extrabold tracking-[0.15em] transition-opacity hover:opacity-70"
              >
                NEED HELP? ↗
              </Link>
            </motion.div>
          </motion.div>

          {/* image column — lands from the RIGHT, opens from the centre */}
          <motion.div
            className="relative"
            initial={{ x: reduce ? 0 : 400, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.6, ease: EASE, delay: 0.6 * T }}
          >
            <Wheel
              className="pointer-events-none absolute -right-14 -top-14 z-0 h-44 w-44 text-[#D9D6CB] sm:h-56 sm:w-56"
              duration={30}
            />
            <motion.div
              className="relative z-10 h-[400px] overflow-hidden rounded-[28px] bg-[#e9e8e2] sm:h-[540px] lg:h-[660px]"
              initial={{ clipPath: "inset(42% 42% 42% 42%)" }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
              transition={{ duration: 1.5 * T, ease: EASE, delay: 0.7 * T }}
            >
              <motion.div
                className="absolute inset-x-0 -inset-y-[8%]"
                style={{ y: reduce ? 0 : heroImgY }}
              >
                <motion.div
                  className="absolute inset-0"
                  initial={{ scale: 1.35 }}
                  animate={{ scale: 1 }}
                  transition={{
                    duration: reduce ? 0 : 2.4,
                    ease: "easeOut",
                    delay: 0.7 * T,
                  }}
                >
                  <Image
                    src="https://www.mountain-forecast.com/mtb_images_mountain_forecast_bike_parks/Grossglockner-Resort.jpg"
                    alt="Cyclist exploring an outdoor mountain trail"
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover object-center"
                  />
                </motion.div>
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            </motion.div>
            <div className="absolute -bottom-5 left-4 z-20 rounded-2xl bg-[#F6BD12] px-6 py-4 shadow-xl sm:-left-8">
              <p className="text-[10px] font-extrabold tracking-[0.2em] text-black">
                6 WAYS TO RIDE
              </p>
            </div>
          </motion.div>
        </div>

        {/* bottom bar */}
        <div className="relative z-10 mx-auto mt-14 max-w-[1450px]">
          <motion.div
            className="h-px origin-left bg-black/15"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, ease: EASE, delay: 1.3 * T }}
          />
          <div className="flex items-center justify-between pt-5">
            <motion.span
              initial={{ opacity: 0, x: reduce ? 0 : -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 1.5 * T }}
              className="text-[9px] font-bold tracking-[0.25em] text-[#777]"
            >
              DESIGNED FOR EVERY JOURNEY
            </motion.span>
            <motion.span
              initial={{ opacity: 0, x: reduce ? 0 : 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: EASE, delay: 1.5 * T }}
              className="text-[9px] font-bold tracking-[0.25em] text-[#777]"
            >
              SCROLL TO EXPLORE ↓
            </motion.span>
          </div>
        </div>
      </section>

      {/* ============================ MARQUEE (GSAP velocity) ============================ */}
      <div className="overflow-hidden bg-[#171717] py-5" aria-hidden="true">
        <div data-marquee className="flex w-max gap-12 whitespace-nowrap">
          {Array.from({ length: 8 }).flatMap((_, r) =>
            marqueeWords.map((w) => (
              <span
                key={`${r}-${w}`}
                className="flex items-center gap-12 text-3xl font-extrabold leading-none tracking-[-0.06em] text-white sm:text-4xl"
              >
                {w}
                <Wheel
                  className="h-7 w-7 text-[#F6BD12] sm:h-8 sm:w-8"
                  duration={6}
                />
              </span>
            )),
          )}
        </div>
      </div>

      {/* ============================ INTRO — centered (GSAP scrub) ============================ */}
      <section
        data-intro
        className="overflow-hidden px-5 py-20 text-center sm:px-10 lg:px-[5%] lg:py-28"
      >
        <div className="mx-auto max-w-[1450px]">
          <Enter from="top" distance={60}>
            <SectionLabel center>THE RIGHT BIKE CHANGES EVERYTHING</SectionLabel>
          </Enter>

          <div className="text-[clamp(52px,11vw,170px)] font-extrabold uppercase leading-[0.92] tracking-[-0.075em]">
            <div data-intro-a className="whitespace-nowrap">
              EVERY RIDER.
            </div>
            <div
              data-intro-b
              className="whitespace-nowrap text-transparent"
              style={{ WebkitTextStroke: "2px #171717" }}
            >
              EVERY JOURNEY.
            </div>
          </div>

          <Enter from="bottom" distance={60} className="mx-auto mt-10 max-w-[640px]">
            <p className="text-sm leading-8 text-[#777] sm:text-base">
              Whether you love the thrill of off-road trails, the speed of open
              roads or the comfort of everyday cycling, there is a bicycle for
              your next adventure. Explore our bicycle categories and find your
              ride.
            </p>
            <a
              href="#bicycle-categories"
              className="mt-8 inline-flex h-[48px] w-fit shrink-0 items-center justify-center gap-5 rounded-full border border-[#D7A600] px-7 text-[10px] font-extrabold tracking-[0.13em] transition-all duration-300 hover:bg-[#F6BD12]"
            >
              BROWSE CATEGORIES
              <span className="text-base">↓</span>
            </a>
          </Enter>
        </div>
      </section>

      {/* ============================ CATEGORIES — sticky sidebar + 2-col cards ============================ */}
      <section
        id="bicycle-categories"
        className="scroll-mt-10 bg-white px-5 py-20 sm:px-10 lg:px-[5%] lg:py-28"
      >
        <div className="mx-auto grid max-w-[1450px] gap-12 lg:grid-cols-[320px_1fr] lg:gap-14">
          {/* sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Enter from="left">
              <SectionLabel>EXPLORE OUR COLLECTION</SectionLabel>
            </Enter>
            <h2
              data-chars
              className="text-[clamp(44px,5vw,68px)] font-extrabold uppercase leading-[0.92] tracking-[-0.075em]"
            >
              <Chars text="CHOOSE" />
              <br />
              <Chars text="YOUR" />
              <br />
              <Chars text="RIDE." />
            </h2>
            <Enter from="bottom" distance={40} delay={0.1}>
              <p className="mt-5 max-w-[300px] text-sm leading-7 text-[#777]">
                Six different ways to ride. Find the bicycle that fits your
                personality and your journey.
              </p>
            </Enter>

            <Enter from="left" distance={60} delay={0.15}>
              <div className="relative mt-8">
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search bicycle..."
                  aria-label="Search bicycle categories"
                  className="h-12 w-full rounded-full border border-[#E8E6DF] bg-[#FAFAF8] px-5 pr-12 text-sm text-[#171717] outline-none transition-colors placeholder:text-[#777]/70 focus:border-[#D7A600]"
                />
                <svg
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-[#777]"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m16 16 4 4" />
                </svg>
              </div>

              <div className="mt-5 flex flex-wrap gap-2 lg:flex-col lg:gap-2">
                {filters.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setActiveCategory(f.id)}
                    aria-pressed={activeCategory === f.id}
                    className={`relative rounded-full border px-5 py-3 text-left text-[10px] font-extrabold tracking-[0.13em] transition-colors duration-300 ${
                      activeCategory === f.id
                        ? "border-[#F6BD12] text-black"
                        : "border-[#E8E6DF] text-[#777] hover:border-[#D7A600] hover:text-black"
                    }`}
                  >
                    {activeCategory === f.id && (
                      <motion.span
                        layoutId="filter-pill"
                        className="absolute -inset-px rounded-full bg-[#F6BD12]"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                      />
                    )}
                    <span className="relative z-10">{f.name}</span>
                  </button>
                ))}
              </div>
            </Enter>
          </aside>

          {/* cards */}
          <div>
            <motion.div layout className="grid gap-6 sm:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {filteredCategories.map((category, i) => (
                  <BikeCard key={category.id} category={category} index={i} />
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredCategories.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-2xl font-extrabold uppercase tracking-[-0.05em]">
                  No bicycles found.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("all");
                  }}
                  className="mt-5 rounded-full bg-[#F6BD12] px-7 py-3 text-[10px] font-extrabold tracking-[0.13em] text-black"
                >
                  CLEAR FILTERS
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================ PINNED SCENE — centered (GSAP) ============================ */}
      <section
        data-editorial
        className="relative flex h-screen min-h-[620px] items-center justify-center overflow-hidden bg-[#171717]"
      >
        <div data-ed-img className="absolute inset-0">
          <Image
            src="https://images.squarespace-cdn.com/content/v1/614e19ee8ef23f1f6c21cf2c/2274107c-4a3a-4c7c-b061-32f9feb3b27b/AdobeStock_277106537.jpeg"
            alt="Cycling adventure and mountain riding"
            fill
            unoptimized
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-black/65" />

        <div
          data-ed-wheel
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white/15"
        >
          <svg
            viewBox="0 0 200 200"
            className="h-[560px] w-[560px] max-w-[110vw] sm:h-[760px] sm:w-[760px]"
            fill="none"
            stroke="currentColor"
            aria-hidden="true"
          >
            <circle cx="100" cy="100" r="95" strokeWidth="4" />
            <circle cx="100" cy="100" r="9" strokeWidth="3" />
            {Array.from({ length: 24 }).map((_, i) => (
              <line
                key={i}
                x1="100"
                y1="109"
                x2="100"
                y2="16"
                strokeWidth="0.7"
                transform={`rotate(${i * 15} 100 100)`}
              />
            ))}
          </svg>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1450px] px-5 text-center sm:px-10 lg:px-[5%]">
          <SectionLabel light center>
            THE WORLD IS YOUR PLAYGROUND
          </SectionLabel>
          <h2 className="text-[clamp(52px,10vw,148px)] font-extrabold uppercase leading-[0.92] tracking-[-0.075em] text-white">
            <span className="ed-word inline-block">RIDE</span>{" "}
            <span className="ed-word inline-block">BEYOND</span>
            <br />
            <span className="ed-word inline-block">
              LIMITS<span className="text-[#F6BD12]">.</span>
            </span>
          </h2>
          <div data-ed-copy>
            <p className="mx-auto mt-8 max-w-[480px] text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
              The road ends. The adventure doesn&apos;t. Find the freedom to
              explore more, go further and make every ride count.
            </p>
            <Link
              href="/contact"
              className="mt-9 inline-flex h-[52px] items-center gap-5 rounded-full bg-[#F6BD12] px-9 text-[10px] font-extrabold tracking-[0.15em] text-black transition-colors duration-300 hover:bg-white"
            >
              TALK TO OUR TEAM
              <span className="text-base">↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================ BENEFITS — full-width rows (GSAP fly-in) ============================ */}
      <section className="px-5 py-20 sm:px-10 lg:px-[5%] lg:py-28">
        <div className="mx-auto max-w-[1450px]">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Enter from="left">
                <SectionLabel>THE FLYING WHEEL DIFFERENCE</SectionLabel>
              </Enter>
              <h2
                data-chars
                className="max-w-[900px] text-[clamp(40px,6vw,84px)] font-extrabold uppercase leading-[0.92] tracking-[-0.075em]"
              >
                <Chars text="MORE THAN JUST BICYCLES." />
              </h2>
            </div>
            <Enter from="right">
              <p className="max-w-[340px] text-sm leading-7 text-[#777]">
                It is about finding the right ride, enjoying the journey and
                making every moment count.
              </p>
            </Enter>
          </div>

          <div className="border-t border-black/15">
            {benefits.map((b, i) => (
              <div key={b.title} data-x={b.x} data-y={b.y} className="benefit">
                <div className="group relative grid items-center gap-3 overflow-hidden border-b border-black/15 px-2 py-8 transition-colors duration-500 hover:bg-[#F6BD12]/15 md:grid-cols-[80px_1.2fr_1fr_auto] md:gap-8 md:px-6 md:py-10">
                  <span className="text-[10px] font-bold tracking-widest text-[#C58C00]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-[clamp(26px,3.6vw,52px)] font-extrabold uppercase leading-none tracking-[-0.05em] transition-transform duration-500 group-hover:translate-x-2">
                    {b.title}
                  </h3>
                  <p className="max-w-[380px] text-[13px] leading-7 text-[#777] sm:text-sm">
                    {b.description}
                  </p>
                  <Wheel
                    duration={10}
                    className="hidden h-12 w-12 text-[#C58C00] md:block"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ FINAL CTA — centered, converge (GSAP) ============================ */}
      <section
        data-cta
        className="relative overflow-hidden bg-[#171717] px-5 py-20 text-center text-white sm:px-10 lg:px-[5%] lg:py-28"
      >
        <Wheel
          duration={40}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 text-white/[0.05]"
        />
        <div className="relative mx-auto max-w-[1450px]">
          <Enter from="top" distance={50}>
            <SectionLabel light center>
              YOUR NEXT ADVENTURE STARTS HERE
            </SectionLabel>
          </Enter>
          <h2 className="text-[clamp(52px,10vw,150px)] font-extrabold uppercase leading-[0.92] tracking-[-0.075em]">
            <div data-cta-a>LET&apos;S FIND</div>
            <div data-cta-b>
              YOUR RIDE<span className="text-[#F6BD12]">.</span>
            </div>
          </h2>

          <Enter from="bottom" delay={0.2} className="mx-auto mt-8 max-w-[440px]">
            <p className="mb-8 text-sm leading-7 text-white/70">
              Not sure which bicycle is right for you? Talk to our team and
              discover the right ride for your next journey.
            </p>
            <Link
              href="/contact"
              className="inline-flex h-[52px] items-center gap-5 rounded-full bg-[#F6BD12] px-9 text-[10px] font-extrabold tracking-[0.15em] text-black transition-colors duration-300 hover:bg-white"
            >
              CONTACT US
              <span className="text-base">↗</span>
            </Link>
          </Enter>
        </div>
      </section>
    </main>
  );
}