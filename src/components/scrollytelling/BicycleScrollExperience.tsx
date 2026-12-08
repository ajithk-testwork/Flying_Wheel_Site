"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import LoadingScreen from "../ui/LoadingScreen";
import BicycleCanvas from "./BicycleCanvas";
import { preloadBicycleFrames } from "./preloadSequence";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 299;

// More scroll distance gives each showroom frame more room to animate.
const SCROLL_LENGTH_SVH = 850;

/**
 * Scene boundaries based on the supplied 299-frame sequence:
 * frames   1– 38: storefront
 * frames  39–108: showroom floor
 * frames 109–200: The Cyclists' Den / reception
 * frames 201–299: kids' bikes wall
 */
const CHAPTER_PROGRESS = [0, 0.13, 0.36, 0.67];

const chapters = [
  {
    short: "Storefront",
    label: "Welcome to Flying Wheels",
    headline: "Ride beyond limits.",
    description:
      "Premium yet affordable cycles, all kinds of cycles and e-bikes, under one roof.",
  },
  {
    short: "Showroom",
    label: "Step inside",
    headline: "More than just a cycle shop.",
    description:
      "Walk the floor, see every bike up close and find the one that feels right.",
  },
  {
    short: "The Cyclists' Den",
    label: "The cycle experts",
    headline: "Made for people who ride.",
    description:
      "Friendly advice, honest service and a team that loves bikes as much as you do.",
  },
  {
    short: "Every rider",
    label: "From first rides to long roads",
    headline: "A bike for everyone.",
    description:
      "Kids' cycles, city rides, mountain bikes and more. Your next ride starts here.",
  },
] as const;

const lastChapter = chapters.length - 1;

function getChapterIndex(progress: number) {
  let active = 0;

  CHAPTER_PROGRESS.forEach((start, index) => {
    if (progress >= start) active = index;
  });

  return active;
}

export default function BicycleScrollExperience() {
  const wrapperRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const targetProgressRef = useRef(0);
  const framesRef = useRef<(HTMLImageElement | undefined)[]>([]);

  const [loadedCount, setLoadedCount] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [activeChapter, setActiveChapter] = useState(0);

  const current = chapters[activeChapter];

  const goToChapter = useCallback((index: number) => {
    const wrapper = wrapperRef.current;
    const stage = stageRef.current;
    if (!wrapper || !stage) return;

    const safeIndex = Math.max(0, Math.min(lastChapter, index));
    const wrapperTop = wrapper.getBoundingClientRect().top + window.scrollY;
    const scrollDistance = Math.max(0, wrapper.offsetHeight - stage.offsetHeight);
    const progress = safeIndex === 0
      ? 0
      : Math.min(1, CHAPTER_PROGRESS[safeIndex] + 0.002);

    window.scrollTo({
      top: wrapperTop + scrollDistance * progress,
      behavior: "smooth",
    });
  }, []);

  // Load and decode the complete sequence before enabling scroll animation.
  useEffect(() => {
    let cancelled = false;

    const loadFrames = async () => {
      try {
        const sequence = await preloadBicycleFrames(
          TOTAL_FRAMES,
          (loaded) => {
            if (!cancelled) setLoadedCount(loaded);
          },
        );

        if (cancelled) return;

        framesRef.current = sequence.frames;
        targetProgressRef.current = 0;
        setIsReady(true);
      } catch (error) {
        console.error("Flying Wheels preload failed:", error);

        if (!cancelled) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Unable to load the showroom.",
          );
        }
      }
    };

    void loadFrames();

    return () => {
      cancelled = true;
    };
  }, []);

  // Prevent the page from scrolling behind the loading screen.
  useEffect(() => {
    if (!showLoader) return;

    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [showLoader]);

  // Keep the loader mounted while its exit transition completes.
  useEffect(() => {
    if (!isReady) return;

    const timeout = window.setTimeout(() => {
      setShowLoader(false);
    }, 750);

    return () => window.clearTimeout(timeout);
  }, [isReady]);

  // Convert scroll position into normalized frame progress.
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!isReady || !wrapper) return;

    const trigger = ScrollTrigger.create({
      trigger: wrapper,
      start: "top top",
      end: "bottom bottom",
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const progress = Math.max(0, Math.min(1, self.progress));
        targetProgressRef.current = progress;

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${progress})`;
        }

        const nextChapter = getChapterIndex(progress);
        setActiveChapter((previous) =>
          previous === nextChapter ? previous : nextChapter,
        );
      },
    });

    const refreshFrame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(refreshFrame);
      trigger.kill();
    };
  }, [isReady]);

  // Animate chapter copy whenever the active chapter changes.
  useEffect(() => {
    const story = storyRef.current;
    if (!story || !isReady) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const items = story.querySelectorAll<HTMLElement>("[data-reveal]");

    const tween = gsap.fromTo(
      items,
      { y: reduceMotion ? 0 : 22, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: reduceMotion ? 0.01 : 0.65,
        stagger: reduceMotion ? 0 : 0.07,
        ease: "power3.out",
        clearProps: "transform",
      },
    );

    return () => {
      tween.kill();
    };
  }, [activeChapter, isReady]);

  if (loadError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#0b0b0b] px-6 text-center text-white">
        <div className="max-w-xl">
          <p className="mb-4 text-[10px] font-bold tracking-[0.35em] text-[#F6BD12]">
            FLYING WHEEL
          </p>
          <h1 className="mb-3 font-[var(--font-bebas)] text-4xl tracking-wide">
            The showroom could not load
          </h1>
          <p className="text-sm leading-7 text-white/60">{loadError}</p>
          <p className="mt-2 text-sm text-white/50">
            Check your connection and the frame files, then try again.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full bg-[#F6BD12] px-7 py-3 text-xs font-bold tracking-wider text-[#171717] transition-colors hover:bg-white"
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  return (
    <>
      {showLoader && (
        <LoadingScreen
          totalFrames={TOTAL_FRAMES}
          loadedFrames={loadedCount}
          leaving={isReady}
        />
      )}

      <section
        ref={wrapperRef}
        aria-label="Flying Wheels showroom walkthrough"
        className="relative w-full bg-[#0b0b0b] text-white"
        style={{ height: `${SCROLL_LENGTH_SVH}svh` }}
      >
        <div
          ref={stageRef}
          className="sticky top-0 h-[100svh] min-h-[620px] w-full overflow-hidden bg-[#0b0b0b]"
        >
          {/* Canvas showing the preloaded showroom frame sequence */}
          <div className="absolute inset-0 z-0">
            {isReady && (
              <BicycleCanvas
                frames={framesRef.current}
                targetProgressRef={targetProgressRef}
              />
            )}
          </div>

          {/* Cinematic vignette keeps the white copy readable */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                "radial-gradient(ellipse 70% 55% at 50% 50%, rgba(0,0,0,.55) 0%, rgba(0,0,0,.25) 60%, rgba(0,0,0,0) 100%)," +
                "linear-gradient(to bottom, rgba(0,0,0,.55) 0%, rgba(0,0,0,0) 28%, rgba(0,0,0,0) 62%, rgba(0,0,0,.75) 100%)",
            }}
          />

          {/* Chapter story */}
          <div className="absolute inset-0 z-20 flex items-center justify-center px-6 pb-24 pt-32 sm:pt-36">
            <div
              ref={storyRef}
              className="mx-auto flex w-full max-w-4xl flex-col items-center text-center"
            >
              <p
                data-reveal
                className="mb-5 text-[11px] font-semibold tracking-[0.28em] text-[#F6BD12] sm:text-xs"
              >
                {current.label}
              </p>

              <h1
                data-reveal
                className="font-[var(--font-bebas)] text-[clamp(3rem,8vw,7.5rem)] leading-[0.92] tracking-[-0.01em] text-white [text-shadow:0_4px_30px_rgba(0,0,0,0.55)] [text-wrap:balance]"
              >
                {current.headline}
              </h1>

              <p
                data-reveal
                className="mt-6 max-w-[34rem] text-sm leading-7 text-white/85 sm:text-base sm:leading-8 [text-shadow:0_1px_12px_rgba(0,0,0,0.6)]"
              >
                {current.description}
              </p>

              {activeChapter === lastChapter && (
                <div
                  data-reveal
                  className="mt-9 flex flex-wrap items-center justify-center gap-3"
                >
                  <Link
                    href="/shop"
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#F6BD12] px-8 py-4 text-xs font-extrabold tracking-[0.14em] text-[#171717] transition-colors hover:bg-white"
                  >
                    Shop the collection
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/60 px-8 py-4 text-xs font-extrabold tracking-[0.14em] text-white transition-colors hover:border-[#F6BD12] hover:text-[#F6BD12]"
                  >
                    Visit the store
                  </Link>
                  <button
                    type="button"
                    onClick={() => goToChapter(0)}
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-full px-6 py-4 text-xs font-bold tracking-[0.14em] text-white/70 transition-colors hover:text-[#F6BD12]"
                  >
                    Watch again
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Scroll progress and clickable chapter navigation */}
          <div className="absolute bottom-5 left-1/2 z-30 w-[calc(100%-32px)] max-w-[820px] -translate-x-1/2 sm:bottom-8">
            <div className="mb-4 h-[2px] w-full overflow-hidden bg-white/25">
              <div
                ref={progressBarRef}
                className="h-full origin-left bg-[#F6BD12] will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>

            <nav
              aria-label="Showroom chapters"
              className="flex items-center justify-between gap-2 text-[10px] font-semibold tracking-[0.14em] sm:text-[11px]"
            >
              {chapters.map((chapter, index) => (
                <button
                  key={chapter.short}
                  type="button"
                  onClick={() => goToChapter(index)}
                  aria-current={index === activeChapter ? "step" : undefined}
                  className={`truncate py-1 transition-colors ${
                    index === activeChapter
                      ? "text-[#F6BD12]"
                      : "text-white/55 hover:text-white"
                  }`}
                >
                  {chapter.short}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </section>
    </>
  );
}
