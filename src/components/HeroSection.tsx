import { ArrowRight, ChevronDown, Clapperboard, Globe2, TrendingUp } from 'lucide-react';
import { useRef } from 'react';
import type { RoutePath } from '../data/marvelTechData';
import { Hero3DCanvas } from './Hero3DCanvas';

interface HeroSectionProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const rafRef = useRef(0);
  const onPointerMove = (e: React.PointerEvent) => {
    const el = ref.current; if (!el || e.pointerType !== 'mouse' || rafRef.current) return;
    const x = (e.clientX / window.innerWidth - .5) * 2;
    const y = (e.clientY / window.innerHeight - .5) * 2;
    rafRef.current = requestAnimationFrame(() => { rafRef.current = 0;
      el.style.setProperty('--mx', String(x)); el.style.setProperty('--my', String(y)); });
  };
  return (
    <section ref={ref} onPointerMove={onPointerMove}
      id="home"
      className="hero-3d relative flex min-h-[100svh] flex-col overflow-hidden bg-[#0B0B0B] border-b border-[#F5F1E8]/[0.08]"
    >
      {/* Full-bleed luxury hero image */}
      <img
        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=75&w=1280&auto=format&fit=crop"
        srcSet="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=75&w=640&auto=format&fit=crop 640w, https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=75&w=1024&auto=format&fit=crop 1024w, https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=75&w=1600&auto=format&fit=crop 1600w"
        sizes="100vw"
        alt=""
        aria-hidden="true"
        width={1376}
        height={768}
        fetchPriority="high"
        loading="eager"
        decoding="async"
        referrerPolicy="no-referrer"
        className="hero-zoom hero-depth absolute inset-0 h-[112%] w-full object-cover [--depth:-14px]"
      />
      {/* Cinematic overlays for legibility and depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0B0B0B]/92 via-[#0B0B0B]/68 to-[#0B0B0B]/28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-transparent to-[#0B0B0B]/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 hidden h-[560px] w-[720px] lg:block rounded-full bg-radial from-[#C6A15B]/[0.14] via-[#C6A15B]/[0.04] to-transparent blur-3xl"
      />
      <div aria-hidden="true" className="hero-mesh pointer-events-none absolute -inset-[12%]" />
      <div aria-hidden="true" className="hero-grid hero-depth pointer-events-none absolute inset-0 [--depth:8px]" />
      <div aria-hidden="true" className="hero-ring pointer-events-none absolute -right-40 top-24 hidden h-[560px] w-[560px] lg:block" />
      <div aria-hidden="true" className="hero-ring pointer-events-none absolute -right-16 top-48 hidden h-[380px] w-[380px] opacity-60 lg:block" />
      <Hero3DCanvas />
      {/* Fine gold frame inset */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-[#C6A15B]/[0.18] sm:inset-6 lg:inset-8"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-14 pt-28 sm:px-6 sm:pb-16 sm:pt-36 lg:px-10 lg:pb-20 lg:pt-24">
        <div className="hero-rise hero-copy max-w-4xl">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-12 bg-[#C6A15B]" />
            <p className="text-[11px] uppercase tracking-[0.32em] font-semibold text-[#D8BC83]">
              Marvel Tech — Digital Experience Studio
            </p>
          </div>

          <h1 className="hero-title mt-8 font-serif text-[clamp(2.85rem,11.5vw,7.5rem)] font-medium leading-[0.98] tracking-tight text-[#F5F1E8]">
            <span className="line-mask"><span className="line-reveal">Digital Excellence,</span></span>
            <span className="line-mask"><span className="line-reveal gold-shine italic">Crafted for Growth.</span></span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#E8E2D4] sm:text-xl">
            We create exceptional digital experiences through intelligent web development,
            ecommerce solutions, strategic SEO, and creative technology — built to turn
            visibility into enquiries.
          </p>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.22em] text-[#D8BC83]">
            Marvel First-Look — We don’t pitch first. We show first.
          </p>

          <div className="mt-10 flex flex-col items-stretch gap-4 sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', '#contact');
              }}
              className="inline-flex min-h-[54px] items-center justify-center bg-[#C6A15B] px-6 py-4 text-center text-xs uppercase tracking-[0.14em] font-semibold text-[#0B0B0B] sm:px-9 sm:tracking-[0.18em] shadow-[0_18px_50px_-12px_rgba(198,161,91,0.55)] transition-colors duration-200 hover:bg-[#D8BC83] whitespace-nowrap"
            >
              Request Your Free Breakdown
            </a>

            <a
              href="/#services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', '#services');
              }}
              className="group inline-flex min-h-[54px] items-center justify-center gap-3 border border-[#F5F1E8]/35 bg-[#0B0B0B]/55 px-6 py-4 text-xs uppercase tracking-[0.14em] font-semibold text-[#F5F1E8] sm:px-8 sm:tracking-[0.18em] lg:backdrop-blur-sm transition-colors duration-200 hover:border-[#C6A15B] hover:text-[#D8BC83] whitespace-nowrap"
            >
              <span>Explore Services</span>
              <ArrowRight
                className="h-4 w-4 text-[#C6A15B] transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>
          <div className="hero-stats mt-10 grid grid-cols-1 gap-x-4 gap-y-5 sm:mt-14 sm:grid-cols-3 sm:gap-x-10 border-t border-[#C6A15B]/25 pt-7">
            <div><p className="font-serif text-2xl text-[#F5F1E8]">Free breakdown first</p><p className="mt-1 text-[10px] uppercase tracking-[0.26em] text-[#D8BC83]">Proof before pitch</p></div>
            <div><p className="font-serif text-2xl text-[#F5F1E8]">Reply in 1 business day</p><p className="mt-1 text-[10px] uppercase tracking-[0.26em] text-[#D8BC83]">Reviewed personally</p></div>
            <div><p className="font-serif text-2xl text-[#F5F1E8]">No invented results</p><p className="mt-1 text-[10px] uppercase tracking-[0.26em] text-[#D8BC83]">No ranking guarantees</p></div>
          </div>
        </div>

      </div>

      <div aria-hidden="true" className="hero-cards pointer-events-none absolute right-[7%] top-[30%] z-10 hidden xl:block">
        <div className="glass-card hero-depth floaty w-60 p-5 [--depth:10px]">
          <Globe2 className="h-5 w-5 text-[#C6A15B]" /><p className="mt-3 text-[11px] uppercase tracking-[0.24em] text-[#D8BC83]">Websites & Shopify</p><p className="mt-2 text-sm text-[#E8E2D4]">Premium builds that turn visibility into enquiries.</p>
        </div>
        <div className="glass-card hero-depth floaty-slow ml-24 mt-6 w-60 p-5 [--depth:14px]">
          <TrendingUp className="h-5 w-5 text-[#C6A15B]" /><p className="mt-3 text-[11px] uppercase tracking-[0.24em] text-[#D8BC83]">SEO & Growth</p><p className="mt-2 text-sm text-[#E8E2D4]">Be found where your customers are searching.</p>
        </div>
        <div className="glass-card hero-depth floaty ml-6 mt-6 w-60 p-5 [--depth:8px]">
          <Clapperboard className="h-5 w-5 text-[#C6A15B]" /><p className="mt-3 text-[11px] uppercase tracking-[0.24em] text-[#D8BC83]">AI Video Ads</p><p className="mt-2 text-sm text-[#E8E2D4]">Creative content built to stop the scroll.</p>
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
