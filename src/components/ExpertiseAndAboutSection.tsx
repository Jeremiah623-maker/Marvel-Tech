import { ArrowRight } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import { SERVICE_PILLARS, type RoutePath } from '../data/marvelTechData';

interface ExpertiseAndAboutSectionProps {
  onNavigate: (path: RoutePath, hash?: string) => void;
}

export function ExpertiseAndAboutSection({ onNavigate }: ExpertiseAndAboutSectionProps) {
  return (
    <>
      {/* SIMPLIFIED EDITORIAL SERVICES */}
      <section id="services" className="bg-[#171717] border-b border-[#F5F1E8]/[0.08] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.24em] font-medium text-[#C6A15B]">
              EXPERTISE
            </p>
            <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#F5F1E8] sm:text-5xl">
              Expertise That Moves Brands Forward.
            </h2>
          </div>

          <div className="mt-16 divide-y divide-[#F5F1E8]/10 border-t border-b border-[#F5F1E8]/10">
            {SERVICE_PILLARS.map((service) => (
              <article
                key={service.slug}
                className="group grid grid-cols-1 items-center gap-8 py-12 lg:grid-cols-12 lg:gap-12 lg:py-14"
              >
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-4">
                    <span className="text-xs tracking-[0.2em] text-[#C6A15B] tabular-nums">
                      {service.number}
                    </span>
                    <span className="h-px w-8 bg-[#C6A15B]/50" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 font-serif text-3xl font-medium text-[#F5F1E8] sm:text-4xl">
                    {service.title}
                  </h3>

                  <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-[#A7A198]">
                    {service.summary}
                  </p>

                  <a
                    href={service.slug}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(service.slug);
                    }}
                    aria-label={`Explore ${service.title}`}
                    className="mt-7 inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] font-medium text-[#C6A15B] hover:text-[#D8BC83] transition-colors min-h-[40px]"
                  >
                    <span>Explore Service</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </div>

                <div className="lg:col-span-6">
                  <a
                    href={service.slug}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(service.slug);
                    }}
                    aria-label={`Explore ${service.title}`}
                    className="block aspect-[16/9] w-full overflow-hidden border border-[#F5F1E8]/10 bg-[#0B0B0B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A15B]"
                  >
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MINIMAL EDITORIAL ABOUT */}
      <section id="about" className="bg-[#0B0B0B] border-b border-[#F5F1E8]/[0.08] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full overflow-hidden border border-[#F5F1E8]/10 bg-[#171717]">
                <ResilientImage
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1600&auto=format&fit=crop"
                  alt="Modern premium office interior with glass walls and natural light"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.24em] font-medium text-[#C6A15B]">
                THE STUDIO
              </p>
              <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#F5F1E8] sm:text-5xl">
                Where Technology Meets Thoughtful Design.
              </h2>

              <div className="mt-7 h-px w-14 bg-[#C6A15B]/60" aria-hidden="true" />

              <p className="mt-7 text-base leading-relaxed text-[#A7A198]">
                Marvel Tech brings together thoughtful design, technical engineering, strategic SEO, and creative media to build digital platforms with lasting authority.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#A7A198]">
                We favor clarity over noise—creating purposeful websites, refined Shopify storefronts, and compelling brand content shaped around real business goals.
              </p>
              <a
                href="/jeremiah-marvel"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/jeremiah-marvel');
                }}
                className="mt-7 inline-flex min-h-[40px] items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#C6A15B] transition-colors hover:text-[#D8BC83]"
              >
                <span>Meet Jeremiah Marvel</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
