import { ArrowRight, ChevronDown } from 'lucide-react';
import type { RoutePath } from '../data/marvelTechData';

interface HeroSectionProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

const HERO_SERVICES = [
  'Web Design & Development',
  'Shopify & Ecommerce',
  'SEO & Digital Growth',
  'AI Video & Creative',
  'Speed Optimisation',
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#0B0B0B] border-b border-[#F5F1E8]/[0.08]"
    >
      {/* Full-bleed luxury hero image */}
      <img
        src="/src/assets/images/luxury_hero_studio_1796863761834.jpg"
        alt=""
        aria-hidden="true"
        width={1376}
        height={768}
        fetchPriority="high"
        loading="eager"
        decoding="sync"
        referrerPolicy="no-referrer"
        className="hero-zoom absolute inset-0 h-full w-full object-cover"
      />
      {/* Cinematic overlays for legibility and depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/92 via-[#0B0B0B]/68 to-[#0B0B0B]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[560px] w-[720px] rounded-full bg-radial from-[#C6A15B]/[0.14] via-[#C6A15B]/[0.04] to-transparent blur-3xl"
      />
      {/* Fine gold frame inset */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#C6A15B]/[0.18] sm:inset-6 lg:inset-8"
      />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-16 pt-36 sm:pt-40 lg:px-10">
        <div className="hero-rise max-w-4xl">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-12 bg-[#C6A15B]" />
            <p className="text-[11px] uppercase tracking-[0.32em] font-semibold text-[#D8BC83]">
              Marvel Tech — Digital Experience Studio
            </p>
          </div>

          <h1 className="mt-8 font-serif text-[clamp(3.4rem,9vw,7.5rem)] font-medium leading-[0.98] tracking-tight text-[#F5F1E8]">
            Digital Excellence,
            <span className="block italic text-[#D8BC83]">Crafted for Growth.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#E8E2D4] sm:text-xl">
            We create exceptional digital experiences through intelligent web development,
            ecommerce solutions, strategic SEO, and creative technology — built to turn
            visibility into enquiries.
          </p>

          <div className="mt-12 flex flex-wrap items-center gap-5">
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', '#contact');
              }}
              className="inline-flex min-h-[54px] items-center justify-center bg-[#C6A15B] px-9 py-4 text-xs uppercase tracking-[0.18em] font-semibold text-[#0B0B0B] shadow-[0_18px_50px_-12px_rgba(198,161,91,0.55)] transition-colors duration-200 hover:bg-[#D8BC83] whitespace-nowrap"
            >
              Request Your Free Breakdown
            </a>

            <a
              href="/#services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', '#services');
              }}
              className="group inline-flex min-h-[54px] items-center gap-3 border border-[#F5F1E8]/35 bg-[#0B0B0B]/35 px-8 py-4 text-xs uppercase tracking-[0.18em] font-semibold text-[#F5F1E8] backdrop-blur-sm transition-colors duration-200 hover:border-[#C6A15B] hover:text-[#D8BC83] whitespace-nowrap"
            >
              <span>Explore Services</span>
              <ArrowRight
                className="h-4 w-4 text-[#C6A15B] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Bottom service strip */}
        <div className="hero-rise-late mt-20 border-t border-[#F5F1E8]/15 pt-7 lg:mt-24">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {HERO_SERVICES.map((service) => (
              <li
                key={service}
                className="flex items-center gap-8 text-[11px] uppercase tracking-[0.22em] font-medium text-[#E8E2D4]/85"
              >
                {service}
                <span aria-hidden="true" className="hidden h-1 w-1 rotate-45 bg-[#C6A15B] sm:block" />
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="/#work"
        onClick={(e) => {
          e.preventDefault();
          onNavigate('/', '#work');
        }}
        aria-label="Scroll to selected work"
        className="hero-scroll-cue absolute bottom-6 right-6 hidden flex-col items-center gap-2 text-[#D8BC83] transition-colors hover:text-[#F5F1E8] lg:right-10 lg:flex"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] [writing-mode:vertical-rl]">
          Scroll
        </span>
        <ChevronDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
}
