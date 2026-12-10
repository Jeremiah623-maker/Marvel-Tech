import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ResilientImage } from './ResilientImage';
import type { RoutePath } from '../data/marvelTechData';

interface HeroSectionProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section id="home" className="relative overflow-hidden bg-[#0B0B0B] border-b border-[#F5F1E8]/[0.08]">
      {/* Subtle warm champagne-gold ambient illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 right-0 h-[520px] w-[620px] rounded-full bg-radial from-[#C6A15B]/[0.09] via-[#C6A15B]/[0.02] to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-28 lg:px-10 lg:py-32">
        <div className="grid grid-cols-1 items-stretch gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6"
          >
            <p className="text-[11px] uppercase tracking-[0.24em] font-medium text-[#C6A15B]">
              MARVEL TECH — DIGITAL EXPERIENCE STUDIO
            </p>

            <h1 className="mt-7 font-serif text-[clamp(2.65rem,4.8vw,4.5rem)] font-medium leading-[1.06] tracking-tight text-[#F5F1E8]">
              Digital Excellence,{' '}
              <span className="italic text-[#D8BC83]">Crafted for Growth.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base sm:text-lg leading-relaxed text-[#A7A198]">
              We create exceptional digital experiences through intelligent web development, ecommerce solutions, strategic SEO, and creative technology.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-7">
              <a
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', '#contact');
                }}
                className="inline-flex items-center justify-center bg-[#C6A15B] px-7 py-3.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#0B0B0B] hover:bg-[#D8BC83] transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[46px]"
              >
                Start a Project
              </a>

              <a
                href="/#work"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', '#work');
                }}
                className="group inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.16em] font-medium text-[#F5F1E8] hover:text-[#D8BC83] transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Explore Our Work</span>
                <ArrowRight
                  className="h-3.5 w-3.5 text-[#C6A15B] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Single Luxury Editorial Visual */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full overflow-hidden border border-[#F5F1E8]/10 bg-[#171717]">
              <ResilientImage
                src="/src/assets/images/luxury_hero_studio_1796863761834.jpg"
                alt="Marvel Tech digital design atelier bathed in warm champagne-gold lighting"
                priority
                className="h-full min-h-[320px] w-full object-cover lg:min-h-[490px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/55 via-transparent to-transparent"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
