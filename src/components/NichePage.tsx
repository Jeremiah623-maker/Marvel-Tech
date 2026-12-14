import { ArrowRight, Check } from 'lucide-react';
import type { RoutePath } from '../data/marvelTechData';
import { NICHE_PAGES } from '../data/nichePagesData';
import { FaqSection } from './FaqSection';

interface NichePageProps {
  path: RoutePath;
  onNavigate: (path: RoutePath, hash?: string) => void;
  onSelectServiceForInquiry: (serviceName: string) => void;
}

export function NichePage({ path, onNavigate, onSelectServiceForInquiry }: NichePageProps) {
  const page = NICHE_PAGES[path];
  if (!page) {
    return null;
  }

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: page.kicker
      .toLowerCase()
      .replace(/\b\w/g, (c) => c.toUpperCase())
      .replace('Seo', 'SEO')
      .replace('Ai', 'AI'),
    url: `https://marvel-tech-uk.vercel.app${page.slug}`,
    description: page.intro,
    provider: {
      '@type': 'ProfessionalService',
      name: 'Marvel Tech',
      url: 'https://marvel-tech-uk.vercel.app/',
      areaServed: ['United Kingdom', 'United States'],
    },
  };

  return (
    <main className="bg-[#0B0B0B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">{page.kicker}</p>
        <h1 className="mt-5 max-w-4xl font-serif text-4xl font-medium leading-tight tracking-tight text-[#F5F1E8] sm:text-5xl">
          {page.title}
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#A7A198]">{page.intro}</p>
        <div className="mt-9 flex flex-wrap gap-4">
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/', '#contact');
            }}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#C6A15B] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0B] transition-colors hover:bg-[#D8BC83]"
          >
            Request Your Free Breakdown <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <a
            href="/pricing"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/pricing');
            }}
            className="inline-flex min-h-[46px] items-center justify-center border border-[#F5F1E8]/20 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F1E8] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B]"
          >
            See Pricing
          </a>
        </div>

        <section className="mt-20">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">The Problem</p>
          <h2 className="mt-4 font-serif text-3xl font-medium text-[#F5F1E8] sm:text-4xl">
            Why good businesses stay invisible
          </h2>
          <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3 lg:gap-8">
            {page.problems.map((problem) => (
              <article
                key={problem.title}
                className="premium-card border border-[#F5F1E8]/10 bg-[#111111] p-8"
              >
                <h3 className="font-serif text-xl font-medium text-[#F5F1E8]">{problem.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-[#A7A198]">{problem.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">The Fix</p>
          <h2 className="mt-4 font-serif text-3xl font-medium text-[#F5F1E8] sm:text-4xl">
            What we build for you
          </h2>
          <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3 lg:gap-8">
            {page.solutions.map((solution) => (
              <article
                key={solution.title}
                className="border border-[#C6A15B]/25 bg-[#14110B] p-8"
              >
                <h3 className="font-serif text-xl font-medium text-[#F5F1E8]">{solution.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-[#A7A198]">{solution.detail}</p>
              </article>
            ))}
          </div>
          <ul className="mt-10 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {page.included.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-[#CFC9BC]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-20 border border-[#F5F1E8]/10 bg-[#111111] p-8 lg:p-12">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">Pricing</p>
          <h2 className="mt-4 font-serif text-2xl font-medium text-[#F5F1E8] sm:text-3xl">
            Honest starting prices
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#A7A198]">
            {page.pricingTeaser}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="/pricing"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/pricing');
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#C6A15B]/60 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A15B] transition-colors hover:bg-[#C6A15B] hover:text-[#0B0B0B]"
            >
              View All Packages <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onSelectServiceForInquiry(page.inquiryService)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#C6A15B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0B0B] transition-colors hover:bg-[#D8BC83]"
            >
              Start With a Free Breakdown
            </button>
          </div>
        </section>

        <section className="mt-16 border-t border-[#F5F1E8]/10 pt-12">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#C6A15B]">Keep Exploring</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={page.serviceLink.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(page.serviceLink.path);
              }}
              className="border border-[#F5F1E8]/15 bg-[#171717] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#A7A198] transition-colors hover:border-[#C6A15B] hover:text-[#F5F1E8]"
            >
              {page.serviceLink.label}
            </a>
            {page.relatedLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.path);
                }}
                className="border border-[#F5F1E8]/15 bg-[#171717] px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#A7A198] transition-colors hover:border-[#C6A15B] hover:text-[#F5F1E8]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </section>
      </div>
      <FaqSection items={page.faqs} heading="Questions, Answered Honestly." onNavigate={onNavigate} showBreakdownCta />
    </main>
  );
}

const NICHE_CARDS: { path: RoutePath; kicker: string; title: string; detail: string }[] = [
  {
    path: '/seo-for-construction-companies',
    kicker: 'Construction',
    title: 'SEO for Construction Companies',
    detail:
      'Service and location pages, a Google profile that matches your real business, and proof that shows up where homeowners search.',
  },
  {
    path: '/seo-for-authors-and-coaches',
    kicker: 'Authors & Coaches',
    title: 'SEO for Authors and Coaches',
    detail:
      'Dedicated pages for your books, programs and expertise, so readers and clients searching their problem can actually find you.',
  },
  {
    path: '/ai-video-ads-for-shopify-stores',
    kicker: 'Shopify Stores',
    title: 'AI Video Ads for Shopify Stores',
    detail:
      'Product video creative with hooks and variations built for testing — motion that stops the scroll, ready for every placement.',
  },
];

export function NicheSection({
  onNavigate,
}: {
  onNavigate: (path: RoutePath, hash?: string) => void;
}) {
  return (
    <section className="border-b border-[#F5F1E8]/[0.08] bg-[#0B0B0B] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="text-[11px] uppercase tracking-[0.24em] font-medium text-[#C6A15B]">
          WHO WE HELP
        </p>
        <h2 className="mt-4 font-serif text-4xl font-medium tracking-tight text-[#F5F1E8] sm:text-5xl">
          Built for the businesses we know best.
        </h2>
        <div className="mt-14 grid items-stretch gap-6 md:grid-cols-3 lg:gap-8">
          {NICHE_CARDS.map((card) => (
            <a
              key={card.path}
              href={card.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(card.path);
              }}
              className="premium-card group border border-[#F5F1E8]/10 bg-[#111111] p-8 transition-colors hover:border-[#C6A15B]/50"
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#C6A15B]">{card.kicker}</p>
              <h3 className="mt-4 font-serif text-2xl font-medium text-[#F5F1E8]">{card.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-[#A7A198]">{card.detail}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#C6A15B]">
                Explore <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
