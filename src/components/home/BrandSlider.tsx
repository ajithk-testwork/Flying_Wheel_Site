"use client";

import Image from "next/image";

const brands = [
  { name: "Cannondale", src: "/brands/cannondale.png" },
  { name: "E-Motorad", src: "/brands/e_motorad.png" },
  { name: "Felt", src: "/brands/felt.png" },
  { name: "Firefox", src: "/brands/firefox.png" },
  { name: "Giant", src: "/brands/Giant.png" },
  { name: "Hercules", src: "/brands/hercules.png" },
  { name: "Hero", src: "/brands/hero.png" },
  { name: "Mach City", src: "/brands/mach%20city.png" },
  { name: "Montra", src: "/brands/montra.png" },
  { name: "OYEKID", src: "/brands/OYEKID.png" },
  { name: "Schnell", src: "/brands/schnell.png" },
  { name: "TREK", src: "/brands/TREK.png" },
];

export default function BrandSlider() {
  const loop = [...brands, ...brands];

  return (
    <section
      aria-label="Bicycle brands available at Flying Wheel"
      className="overflow-hidden border-y border-black/[0.08] bg-[#F7F6F1] py-12 sm:py-14 lg:py-16"
    >
      <div className="mx-auto mb-9 flex max-w-[1500px] items-end justify-between px-5 sm:px-10 lg:px-[7%]">
        <div>
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#B38A00] sm:text-[11px]">
            Trusted names. Better rides.
          </p>
          <h2 className="font-[var(--font-bebas)] text-3xl uppercase leading-none tracking-[0.03em] text-[#171717] sm:text-4xl lg:text-5xl">
            Brands we ride with<span className="text-[#F6BD12]">.</span>
          </h2>
        </div>
        <span className="hidden pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#777] md:block">
          Explore our brand family
        </span>
      </div>

      <div className="brand-slider">
        <div className="brand-slider__track">
          {loop.map((brand, index) => (
            <div
              className="brand-slider__item"
              key={`${brand.name}-${index}`}
              aria-hidden={index >= brands.length}
            >
              <div className="brand-slider__logo">
                <Image
                  src={brand.src}
                  alt={index < brands.length ? brand.name : ""}
                  fill
                  sizes="220px"
                  className="object-contain"
                  priority={index < 4}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-9 flex max-w-[1500px] items-center gap-3 px-5 sm:px-10 lg:px-[7%]">
        <span className="h-[3px] w-9 bg-[#F6BD12]" />
        <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-[#777] sm:text-[10px]">
          Keep moving. Keep exploring.
        </p>
      </div>

      <style jsx>{`
        .brand-slider {
          width: 100%;
          overflow: hidden;
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            #000 5%,
            #000 95%,
            transparent 100%
          );
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            #000 5%,
            #000 95%,
            transparent 100%
          );
        }

        .brand-slider__track {
          display: flex;
          width: max-content;
          align-items: center;
          animation: brand-marquee 48s linear infinite;
          will-change: transform;
        }

        .brand-slider:hover .brand-slider__track {
          animation-play-state: paused;
        }

        .brand-slider__item {
          display: flex;
          width: 270px;
          height: 130px;
          flex: 0 0 270px;
          align-items: center;
          justify-content: center;
          padding: 10px 25px;
        }

        .brand-slider__logo {
          position: relative;
          width: 220px;
          height: 110px;
          transform: scale(1);
          opacity: 1;
          transition:
            transform 350ms ease,
            opacity 350ms ease;
        }

        .brand-slider__item:hover .brand-slider__logo {
          transform: scale(1.12);
          opacity: 0.82;
        }

        @keyframes brand-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 640px) {
          .brand-slider__track {
            animation-duration: 38s;
          }

          .brand-slider__item {
            width: 190px;
            height: 105px;
            flex-basis: 190px;
            padding: 8px 18px;
          }

          .brand-slider__logo {
            width: 155px;
            height: 85px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .brand-slider__track {
            animation: none;
            transform: none;
          }

          .brand-slider {
            overflow-x: auto;
            mask-image: none;
            -webkit-mask-image: none;
          }
        }
      `}</style>
    </section>
  );
}
