"use client";

import Image from "next/image";
import Link from "next/link";

const footerGroups = [
  {
    title: "EXPLORE",
    links: [
      { name: "Home", href: "/" },
      { name: "All Bicycles", href: "/shop" },
      { name: "Gallery", href: "/gallery" },
    ],
  },
  {
    title: "COMPANY",
    links: [
      { name: "About Us", href: "/about" },
      { name: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "SUPPORT",
    links: [
      { name: "Search Products", href: "/search" },
      { name: "Shopping Cart", href: "/cart" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Use", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden border-t border-[#F6BD12]/30 bg-[#F7F6F1] text-[#171717]">
      {/* BACKGROUND DECORATION */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-10 h-[420px] w-[420px] rounded-full border-[35px] border-[#171717]/[0.025]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 top-28 h-[300px] w-[300px] rounded-full border border-[#F6BD12]/15"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-10 pt-14 sm:px-8 md:px-12 lg:px-[6.5%] lg:pb-12 lg:pt-20">
        {/* TOP BRAND LINE */}
        <div className="mb-12 flex items-center gap-4 md:mb-16">
          <span className="h-[2px] w-12 bg-[#F6BD12]" />
          <span className="text-[9px] font-extrabold uppercase tracking-[0.35em] text-[#B78A00]">
            Flying Wheel / The Cyclist Den
          </span>
          <span className="h-px flex-1 bg-[#171717]/10" />
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-3 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1fr] lg:gap-14">
          {/* BRAND */}
          <div className="col-span-2 min-w-0 md:col-span-1">
            <Link
              href="/"
              aria-label="Flying Wheel Home"
              className="group inline-flex items-center"
            >
              <span className="relative block h-[68px] w-[108px] overflow-hidden rounded-xl border border-[#F6BD12]/30 bg-black shadow-[0_8px_25px_rgba(0,0,0,0.12)] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_12px_30px_rgba(246,189,18,0.22)]">
                <Image
                  src="/logo/logo.png"
                  alt="Flying Wheel Logo"
                  fill
                  sizes="108px"
                  className="object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </span>
            </Link>

            <h3 className="mt-6 font-[var(--font-oswald)] text-2xl font-semibold uppercase tracking-[1.5px]">
              FLYING WHEEL<span className="text-[#F6BD12]">.</span>
            </h3>

            <p className="mt-4 max-w-[340px] text-[13px] leading-[1.9] text-[#171717]/60">
              More than just bicycles, we create experiences. Discover premium
              bicycles designed for performance, comfort and adventure. Find the
              perfect ride and experience the freedom of cycling.
            </p>

            <p className="mt-5 font-[var(--font-oswald)] text-[11px] font-bold uppercase tracking-[3px] text-[#B78A00]">
              RIDE BEYOND LIMITS.
            </p>

            {/* SOCIAL LINKS */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href="https://www.youtube.com/results?search_query=flying+wheels+cycle"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#171717]/10 bg-white text-[12px] font-bold transition-all duration-300 hover:-translate-y-1 hover:border-[#F6BD12] hover:bg-[#171717] hover:text-[#F6BD12]"
              >
                YT
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#171717]/10 bg-white text-[12px] font-bold transition-all duration-300 hover:-translate-y-1 hover:border-[#F6BD12] hover:bg-[#171717] hover:text-[#F6BD12]"
              >
                IG
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#171717]/10 bg-white text-[12px] font-bold transition-all duration-300 hover:-translate-y-1 hover:border-[#F6BD12] hover:bg-[#171717] hover:text-[#F6BD12]"
              >
                FB
              </a>
            </div>
          </div>

          {/* FOOTER LINK GROUPS */}
          {footerGroups.map((group, groupIndex) => (
            <div key={group.title} className="min-w-0">
              <div className="mb-7">
                <p className="mb-2 text-[9px] font-bold tracking-[0.25em] text-[#B78A00]">
                  0{groupIndex + 1} / NAVIGATION
                </p>

                <h3 className="font-[var(--font-oswald)] text-[15px] font-bold uppercase tracking-[2px]">
                  {group.title}
                </h3>

                <span className="mt-3 block h-[2px] w-10 rounded-full bg-[#F6BD12]" />
              </div>

              <ul className="flex flex-col gap-[18px]">
                {group.links.map((link, index) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="group/link inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.8px] text-[#171717]/55 transition-all duration-300 hover:translate-x-1 hover:text-[#B78A00]"
                    >
                      <span className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#F6BD12] opacity-0 transition-all duration-300 group-hover/link:opacity-100" />

                      <span className="relative">
                        {link.name}
                        <span className="absolute -bottom-1 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#F6BD12] transition-transform duration-300 group-hover/link:scale-x-100" />
                      </span>

                      <span className="text-[10px] opacity-0 transition-all duration-300 group-hover/link:translate-x-1 group-hover/link:opacity-100">
                        ↗
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* BOTTOM CTA */}
        {/* <div className="mt-16 overflow-hidden rounded-2xl border border-[#F6BD12]/25 bg-white/75 shadow-[0_8px_30px_rgba(0,0,0,0.035)] backdrop-blur-xl md:mt-20">
          <div className="flex flex-col items-start justify-between gap-6 p-6 sm:p-8 md:flex-row md:items-center">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#B78A00]">
                YOUR NEXT ADVENTURE STARTS HERE
              </p>

              <h3 className="mt-3 font-[var(--font-oswald)] text-2xl font-semibold uppercase sm:text-3xl">
                FIND YOUR PERFECT RIDE<span className="text-[#F6BD12]">.</span>
              </h3>

              <p className="mt-2 text-[12px] leading-6 text-[#171717]/55">
                Explore our collection and discover your next bicycle.
              </p>
            </div>

            <Link
              href="/shop"
              className="group inline-flex h-[48px] shrink-0 items-center justify-center gap-3 rounded-full bg-[#F6BD12] px-7 text-[10px] font-extrabold uppercase tracking-[1.5px] text-[#171717] transition-all duration-300 hover:-translate-y-1 hover:bg-[#171717] hover:text-white hover:shadow-[0_10px_25px_rgba(0,0,0,0.15)]"
            >
              <span className="transition-colors duration-300 group-hover:text-white">
                EXPLORE BIKES
              </span>
              <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </Link>
          </div>
        </div> */}
      </div>

      {/* COPYRIGHT BAR */}
      <div className="relative z-10 border-t border-[#171717]/10 bg-white/85">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center justify-between gap-5 px-5 py-6 sm:px-8 md:px-12 lg:flex-row lg:px-[6.5%]">
          <p className="text-center text-[9px] font-semibold uppercase tracking-[1.2px] text-[#777] lg:text-left">
            © 2026 FLYING WHEEL. ALL RIGHTS RESERVED.
          </p>

          {/* LEGAL LINKS */}
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/privacy"
              className="text-[9px] font-bold uppercase tracking-[1px] text-[#777] transition-colors duration-300 hover:text-[#B78A00]"
            >
              Privacy Policy
            </Link>

            <span className="h-3 w-px bg-black/15" />

            <Link
              href="/terms"
              className="text-[9px] font-bold uppercase tracking-[1px] text-[#777] transition-colors duration-300 hover:text-[#B78A00]"
            >
              Terms of Use
            </Link>
          </div>

          {/* DEVELOPED BY ZOIDICS */}
          <div className="flex items-center gap-3">
            <span className="text-[11px] font-medium text-[#777]">
              Developed by
            </span>

            <a
              href="https://zoidics.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Zoidics Software Solutions"
              className="group flex items-center gap-2 transition-transform duration-300 hover:-translate-y-1"
            >
              <Image
                src="/logo/zoidics.png"
                alt="Zoidics Software Solutions"
                width={38}
                height={38}
                className="h-[36px] w-[36px] object-contain"
              />

              <span className="flex flex-col gap-[4px] leading-none">
                <strong className="text-[14px] font-extrabold tracking-[1px] text-[#171717] transition-colors duration-300 group-hover:text-[#B78A00]">
                  ZOIDICS
                </strong>

                <span className="whitespace-nowrap text-[7px] font-semibold tracking-[1.5px] text-[#777]">
                  SOFTWARE SOLUTIONS
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
