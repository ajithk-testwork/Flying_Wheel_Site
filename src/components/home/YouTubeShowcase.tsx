"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
  Flying Wheel video IDs supplied by the user.
  Replace YOUTUBE_CHANNEL_URL with the channel's direct URL once available.
*/
const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/results?search_query=Flying+Wheels+Org";

const featuredVideo = {
  title: "BEST BICYCLE SHOP IN CHENNAI",
  category: "FEATURED VIDEO",
  videoId: "L1Ve4yqIoCA",
};

const videos = [
  {
    number: "01",
    title: "RIDE & DISCOVER",
    category: "FLYING WHEEL SHORTS",
    videoId: "1yWBxGZZeyg",
  },
  {
    number: "02",
    title: "BICYCLE TIPS",
    category: "CYCLING SHORTS",
    videoId: "Kzg0WZlMQbs",
  },
  {
    number: "03",
    title: "TWO-WHEEL STORIES",
    category: "FLYING WHEEL SHORTS",
    videoId: "0MXUZM4oZR4",
  },
];

function getVideoUrl(videoId: string) {
  return videoId
    ? `https://www.youtube.com/watch?v=${videoId}`
    : YOUTUBE_CHANNEL_URL;
}

function getThumbnail(videoId: string, quality: "maxresdefault" | "hqdefault" = "hqdefault") {
  return videoId
    ? `https://img.youtube.com/vi/${videoId}/${quality}.jpg`
    : "";
}

function PlayIcon({ large = false }: { large?: boolean }) {
  return (
    <span
      className={`youtube-play-icon relative flex shrink-0 items-center justify-center rounded-full bg-[#F6BD12] text-[#171717] shadow-[0_8px_30px_rgba(0,0,0,.25)] ${
        large ? "h-[76px] w-[76px]" : "h-[52px] w-[52px]"
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        className={large ? "ml-1 h-8 w-8" : "ml-0.5 h-5 w-5"}
        fill="currentColor"
      >
        <path d="M8 5.8c0-.78.85-1.26 1.52-.86l10.05 6.02a1.2 1.2 0 0 1 0 2.08L9.52 19.06A1 1 0 0 1 8 18.2V5.8Z" />
      </svg>
    </span>
  );
}

export default function YouTubeShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: section,
            start: "top 76%",
            once: true,
          },
        });

        timeline
          .from(".yt-eyebrow", {
            autoAlpha: 0,
            y: 18,
            duration: 0.65,
          })
          .from(
            ".yt-heading-line",
            {
              autoAlpha: 0,
              yPercent: 110,
              duration: 0.9,
              stagger: 0.12,
              ease: "expo.out",
            },
            "-=0.25",
          )
          .from(
            ".yt-intro",
            {
              autoAlpha: 0,
              y: 22,
              duration: 0.7,
            },
            "-=0.45",
          )
          .from(
            ".yt-featured",
            {
              autoAlpha: 0,
              y: 55,
              scale: 0.97,
              duration: 1,
            },
            "-=0.3",
          )
          .from(
            ".yt-video-card",
            {
              autoAlpha: 0,
              y: 42,
              duration: 0.8,
              stagger: 0.14,
            },
            "-=0.45",
          )
          .from(
            ".yt-subscribe",
            {
              autoAlpha: 0,
              y: 18,
              duration: 0.65,
            },
            "-=0.25",
          );

        gsap.fromTo(
          ".yt-featured-art",
          { yPercent: -2 },
          {
            yPercent: 2,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          },
        );
      });

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="youtube-showcase-title"
      className="relative isolate overflow-hidden bg-[#101010] py-20 text-white sm:py-24 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.055]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[440px] w-[440px] rounded-full bg-[#F6BD12]/[0.07] blur-[130px]"
      />

      <div
        className="relative mx-auto w-[min(1240px,calc(100%-40px))]"
      >
        {/* SECTION INTRO */}
        <div className="mb-10 flex flex-col justify-between gap-8 md:mb-14 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <p className="yt-eyebrow flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.32em] text-[#F6BD12] sm:text-xs">
              <span className="h-px w-9 bg-[#F6BD12]" />
              FLYING WHEEL ON YOUTUBE
            </p>

            <h2
              id="youtube-showcase-title"
              className="mt-5 font-[var(--font-bebas)] text-[clamp(52px,8vw,104px)] uppercase leading-[0.88] tracking-wide"
            >
              <span className="block overflow-hidden">
                <span className="yt-heading-line block">WATCH THE RIDE.</span>
              </span>
              <span className="block overflow-hidden text-[#F6BD12]">
                <span className="yt-heading-line block">FEEL THE FREEDOM.</span>
              </span>
            </h2>

            <p className="yt-intro mt-6 max-w-xl text-sm leading-7 text-white/55 sm:text-base">
              Get closer to the world of Flying Wheel. Explore bicycle
              features, riding moments and stories made for every kind of
              cyclist.
            </p>
          </div>

          <Link
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="yt-subscribe group inline-flex h-12 w-fit shrink-0 items-center gap-3 rounded-full border border-white/20 px-6 text-[10px] font-extrabold uppercase tracking-[0.16em] transition-all duration-300 hover:border-[#F6BD12] hover:bg-[#F6BD12] hover:text-[#171717]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
            </svg>
            Subscribe on YouTube
            <span className="transition-transform duration-300 group-hover:translate-x-1">↗</span>
          </Link>
        </div>

        {/* FEATURED VIDEO */}
        <a
          href={getVideoUrl(featuredVideo.videoId)}
          target="_blank"
          rel="noreferrer"
          aria-label={`Watch ${featuredVideo.title} on YouTube`}
          className="yt-featured group relative block overflow-hidden rounded-[22px] border border-white/10 bg-[#191919] outline-none focus-visible:ring-2 focus-visible:ring-[#F6BD12] focus-visible:ring-offset-4 focus-visible:ring-offset-[#101010]"
        >
          <div className="yt-featured-art relative aspect-[16/9] min-h-[260px] w-full overflow-hidden">
            {featuredVideo.videoId ? (
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                style={{
                  backgroundImage: `url("${getThumbnail(featuredVideo.videoId, "maxresdefault")}")`,
                }}
              />
            ) : (
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_48%,rgba(246,189,18,.19),transparent_32%),linear-gradient(115deg,#242424_0%,#111_52%,#252016_100%)] transition-transform duration-700 ease-out group-hover:scale-[1.035]">
                <div className="absolute -right-10 top-1/2 h-[340px] w-[340px] -translate-y-1/2 rounded-full border border-[#F6BD12]/20 sm:right-[12%]">
                  <div className="absolute inset-5 rounded-full border border-dashed border-white/10" />
                  <div className="absolute left-1/2 top-1/2 h-px w-full -translate-x-1/2 bg-white/10" />
                  <div className="absolute left-1/2 top-1/2 h-full w-px -translate-y-1/2 bg-white/10" />
                </div>
                <span className="absolute bottom-[-.24em] right-[4%] select-none font-[var(--font-bebas)] text-[clamp(150px,27vw,360px)] leading-none text-white/[0.035]">
                  FW
                </span>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

            <div className="absolute left-6 top-6 flex items-center gap-2 sm:left-10 sm:top-9">
              <span className="h-2 w-2 rounded-full bg-[#F6BD12] shadow-[0_0_14px_rgba(246,189,18,.8)]" />
              <span className="text-[9px] font-extrabold uppercase tracking-[0.25em] text-white/75">
                {featuredVideo.category}
              </span>
            </div>

            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 lg:p-14">
              <div className="mb-5 w-fit transition-transform duration-500 group-hover:scale-110">
                <PlayIcon large />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#F6BD12]">
                FLYING WHEEL ORIGINALS
              </p>
              <h3 className="mt-2 max-w-2xl font-[var(--font-bebas)] text-[clamp(34px,5.5vw,68px)] uppercase leading-[0.95]">
                {featuredVideo.title}
              </h3>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/55">
                Watch on YouTube <span className="ml-2 text-[#F6BD12]">↗</span>
              </p>
            </div>

            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.08] to-transparent transition-transform duration-1000 ease-in-out group-hover:translate-x-full" />
          </div>
        </a>

        {/* VIDEO CARDS */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <a
              key={video.number}
              href={getVideoUrl(video.videoId)}
              target="_blank"
              rel="noreferrer"
              className="yt-video-card group relative overflow-hidden rounded-2xl border border-white/10 bg-[#191919] transition-[border-color,transform,box-shadow] duration-500 hover:-translate-y-2 hover:border-[#F6BD12]/50 hover:shadow-[0_22px_55px_rgba(0,0,0,.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6BD12]"
              aria-label={`Watch ${video.title} on YouTube`}
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[radial-gradient(circle_at_70%_40%,rgba(246,189,18,.14),transparent_35%),linear-gradient(135deg,#292929,#111)]">
                {video.videoId ? (
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                    style={{
                      backgroundImage: `url("${getThumbnail(video.videoId)}")`,
                    }}
                  />
                ) : (
                  <>
                    <span className="absolute -right-5 -top-12 font-[var(--font-bebas)] text-[190px] leading-none text-white/[0.045]">
                      {video.number}
                    </span>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="h-36 w-36 rounded-full border border-[#F6BD12]/20 transition-all duration-700 group-hover:scale-110 group-hover:border-[#F6BD12]/50">
                        <div className="m-3 flex h-[calc(100%-24px)] items-center justify-center rounded-full border border-dashed border-white/10">
                          <PlayIcon />
                        </div>
                      </div>
                    </div>
                  </>
                )}
                <div className="absolute inset-0 bg-black/15 transition-colors duration-500 group-hover:bg-black/5" />
                <span className="absolute left-4 top-4 text-[9px] font-bold tracking-[0.2em] text-white/55">
                  {video.number} / 03
                </span>
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.09] to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
              </div>

              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#F6BD12]">
                    {video.category}
                  </p>
                  <h3 className="mt-2 font-[var(--font-bebas)] text-2xl uppercase tracking-wide text-white">
                    {video.title}
                  </h3>
                </div>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-lg text-white/75 transition-all duration-300 group-hover:border-[#F6BD12] group-hover:bg-[#F6BD12] group-hover:text-[#171717]">
                  ↗
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-white/35">
            EVERY RIDE HAS A STORY
          </p>
          <Link
            href={YOUTUBE_CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#F6BD12] transition-colors hover:text-white"
          >
            Explore our channel
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
    