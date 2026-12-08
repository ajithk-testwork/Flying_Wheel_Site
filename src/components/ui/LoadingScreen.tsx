"use client";

import Image from "next/image";

interface LoadingScreenProps {
  totalFrames: number;
  loadedFrames: number;
  leaving?: boolean;
}

export default function LoadingScreen({
  totalFrames,
  loadedFrames,
  leaving = false,
}: LoadingScreenProps) {
  const safeTotal = Math.max(1, totalFrames);
  const progress = Math.min(100, Math.round((loadedFrames / safeTotal) * 100));
  const isComplete = loadedFrames >= totalFrames;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={`Loading Flying Wheel experience: ${progress}%`}
      className={`fixed inset-0 z-[9999] flex min-h-[100svh] flex-col overflow-hidden bg-[#080808] text-white transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        leaving
          ? "pointer-events-none -translate-y-full opacity-0"
          : "translate-y-0 opacity-100"
      }`}
    >
      <style jsx>{`
        @keyframes loaderSweep {
          0% { transform: translateX(-110%); }
          100% { transform: translateX(310%); }
        }
        @keyframes orbit {
          to { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0%, 100% { opacity: .35; }
          50% { opacity: 1; }
        }
        @keyframes roadFlow {
          from { background-position-x: 0; }
          to { background-position-x: 120px; }
        }
        .loader-sweep {
          animation: loaderSweep 1.7s cubic-bezier(.65,0,.35,1) infinite;
        }
        .loader-orbit {
          animation: orbit 18s linear infinite;
        }
        .loader-pulse {
          animation: pulse 1.8s ease-in-out infinite;
        }
        .road-flow {
          background-image: linear-gradient(
            90deg,
            transparent 0 42px,
            rgba(246,189,18,.8) 42px 72px,
            transparent 72px 120px
          );
          background-size: 120px 1px;
          animation: roadFlow 1.4s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .loader-sweep, .loader-orbit, .loader-pulse, .road-flow {
            animation: none !important;
          }
        }
      `}</style>

      {/* Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[42%] h-[min(75vw,700px)] w-[min(75vw,700px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F6BD12]/[0.055] blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F6BD12]/70 to-transparent" />
      </div>

      {/* Header */}
      <header className="relative z-10 flex w-full items-center justify-between px-6 py-5 sm:px-10 sm:py-7">
        <span className="text-[9px] font-bold tracking-[0.28em] text-white/35">
          FW <span className="text-[#F6BD12]">/</span> EXPERIENCE
        </span>
        <span className="text-[9px] font-bold tracking-[0.24em] text-white/35">
          EST. FOR EVERY RIDE
        </span>
      </header>

      {/* Main */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 pb-16 text-center">
        <div className="relative mb-9 flex w-full items-center justify-center sm:mb-12">
          <div className="loader-orbit absolute h-[210px] w-[210px] rounded-full border border-dashed border-[#F6BD12]/20 sm:h-[260px] sm:w-[260px]" />
          <div className="absolute h-[180px] w-[180px] rounded-full border border-[#F6BD12]/10 sm:h-[230px] sm:w-[230px]" />
          <Image
            src="/logo/logo.png"
            alt="Flying Wheel"
            width={460}
            height={307}
            priority
            className="relative z-10 block h-auto w-[min(68vw,300px)] object-contain"
          />
        </div>

        <p className="mb-5 text-[9px] font-bold uppercase tracking-[0.42em] text-[#F6BD12] sm:text-[10px]">
          The showroom experience
        </p>

        <h1 className="font-[var(--font-bebas)] text-[clamp(46px,8vw,92px)] uppercase leading-[0.9] tracking-[0.015em]">
          GET READY TO
          <span className="mt-2 block text-[#F6BD12]">RIDE.</span>
        </h1>

        <p className="mt-5 max-w-md text-xs leading-6 tracking-[0.08em] text-white/45 sm:text-sm">
          Preparing every frame for your Flying Wheel journey.
        </p>

        {/* Progress */}
        <section className="mt-12 w-full max-w-[430px] sm:mt-14" aria-label="Frame loading progress">
          <div className="mb-3 flex items-end justify-between">
            <div className="text-left">
              <p className="text-[9px] font-bold tracking-[0.24em] text-white/45">
                {isComplete ? "EXPERIENCE READY" : "LOADING SHOWROOM FRAMES"}
              </p>
              <p className="mt-1 text-[10px] tracking-[0.12em] text-white/25">
                {loadedFrames.toLocaleString()} / {totalFrames.toLocaleString()} frames
              </p>
            </div>
            <span className="font-[var(--font-bebas)] text-3xl leading-none text-[#F6BD12] tabular-nums sm:text-4xl">
              {progress}%
            </span>
          </div>

          <div className="relative h-[3px] w-full overflow-hidden bg-white/10">
            <div
              className="absolute inset-y-0 left-0 bg-[#F6BD12] transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
            {!isComplete && (
              <div className="loader-sweep absolute inset-y-0 w-[24%] bg-gradient-to-r from-transparent via-white/80 to-transparent" />
            )}
          </div>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-[8px] font-semibold tracking-[0.28em] text-white/30">
              PLEASE WAIT
            </span>
            <span className="flex items-center gap-2 text-[8px] font-bold tracking-[0.22em] text-[#F6BD12]/80">
              <span className="loader-pulse h-1.5 w-1.5 rounded-full bg-[#F6BD12]" />
              {isComplete ? "READY TO EXPLORE" : "PREPARING"}
            </span>
          </div>
        </section>
      </main>

      {/* Bottom road line */}
      <footer className="relative z-10 flex items-center justify-between border-t border-white/[0.07] px-6 py-5 sm:px-10">
        <span className="text-[8px] font-bold tracking-[0.3em] text-white/25">
          FLYING WHEEL
        </span>
        <div className="road-flow h-px w-[38%] opacity-70" />
        <span className="text-[8px] font-bold tracking-[0.3em] text-white/25">
          BUILT FOR EVERY RIDE
        </span>
      </footer>
    </div>
  );
}
